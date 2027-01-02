'use client';

import { useCallback, useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import gsap from 'gsap';
import { Preloader } from '@/components/organisms/Preloader';
import { usePageTransitionStore } from '@/stores/usePageTransitionStore';

const NAVIGATION_READY_TIMEOUT_MS = 10_000;

function affectsPage(
	animation: gsap.core.Animation,
	pageRoots: readonly HTMLElement[],
): boolean {
	if (animation.paused() || (animation.scrollTrigger && !animation.scrollTrigger.isActive)) {
		return false;
	}

	const tweens =
		animation instanceof gsap.core.Timeline
			? animation.getChildren(true, true, false)
			: [animation];

	return tweens.some(
		(tween) =>
			tween instanceof gsap.core.Tween &&
			(!tween.scrollTrigger || tween.scrollTrigger.isActive) &&
			tween
				.targets()
				.some(
					(target) =>
						target instanceof Element &&
						pageRoots.some((pageRoot) => pageRoot.contains(target)),
				),
	);
}

export function PageTransitionProvider({ children }: { children: React.ReactNode }) {
	const router = useRouter();
	const pathname = usePathname();
	const previousPathnameRef = useRef(pathname);
	const destinationAnimationsRef = useRef<gsap.core.Animation[]>([]);
	const pausedGlobalTimelineRef = useRef(false);

	const phase = usePageTransitionStore((state) => state.phase);
	const routeReady = usePageTransitionStore((state) => state.routeReady);
	const navigationStarted = usePageTransitionStore((state) => state.navigationStarted);
	const pendingHref = usePageTransitionStore((state) => state.pendingHref);
	const setNavigationStarted = usePageTransitionStore((state) => state.setNavigationStarted);
	const setRouteReady = usePageTransitionStore((state) => state.setRouteReady);
	const setCurtainOpening = usePageTransitionStore((state) => state.setCurtainOpening);
	const setPhase = usePageTransitionStore((state) => state.setPhase);
	const resetTransition = usePageTransitionStore((state) => state.resetTransition);

	const resumeGlobalTimeline = useCallback(() => {
		if (!pausedGlobalTimelineRef.current) return;

		gsap.globalTimeline.resume();
		pausedGlobalTimelineRef.current = false;
	}, []);

	const resumeDestinationAnimations = useCallback(() => {
		destinationAnimationsRef.current.forEach((animation) => {
			if (animation.parent) animation.play(0);
		});
		destinationAnimationsRef.current = [];
	}, []);

	const holdDestinationAnimations = useCallback(() => {
		const pageRoots = Array.from(document.querySelectorAll<HTMLElement>('main'));
		const heldAnimations = new Set(destinationAnimationsRef.current);

		gsap.globalTimeline
			.getChildren(false, true, true)
			.filter(
				(animation) =>
					!heldAnimations.has(animation) && affectsPage(animation, pageRoots),
			)
			.forEach((animation) => {
				animation.pause(0, true);
				destinationAnimationsRef.current.push(animation);
			});
	}, []);

	const handleCovered = useCallback(() => {
		const { pendingHref: href, phase: currentPhase } = usePageTransitionStore.getState();

		if (!href || currentPhase !== 'cover') return;

		gsap.globalTimeline.pause();
		pausedGlobalTimelineRef.current = true;

		setNavigationStarted(true);

		try {
			router.push(href);
		} catch (error) {
			console.error(`Navigation to "${href}" failed; revealing the current route.`, error);
			resumeDestinationAnimations();
			resumeGlobalTimeline();
			setPhase('reveal');
		}
	}, [
		resumeDestinationAnimations,
		resumeGlobalTimeline,
		router,
		setNavigationStarted,
		setPhase,
	]);

	const handleRevealed = useCallback(() => {
		resumeDestinationAnimations();
		resumeGlobalTimeline();
		resetTransition();
	}, [resetTransition, resumeDestinationAnimations, resumeGlobalTimeline]);

	const handleCurtainOpening = useCallback(() => {
		holdDestinationAnimations();
		resumeDestinationAnimations();
		setCurtainOpening(true);
	}, [holdDestinationAnimations, resumeDestinationAnimations, setCurtainOpening]);

	useEffect(() => {
		if (previousPathnameRef.current === pathname) return;
		previousPathnameRef.current = pathname;

		const current = usePageTransitionStore.getState();

		if (current.phase !== 'cover') return;

		if (!current.navigationStarted) {
			resetTransition();
			return;
		}

		let nextFrame = 0;
		const frame = requestAnimationFrame(() => {
			nextFrame = requestAnimationFrame(() => {
				const latest = usePageTransitionStore.getState();

				if (
					latest.phase === 'cover' &&
					latest.navigationStarted &&
					!latest.routeReady
				) {
					holdDestinationAnimations();
					resumeGlobalTimeline();
					setRouteReady(true);
				}
			});
		});

		return () => {
			cancelAnimationFrame(frame);
			cancelAnimationFrame(nextFrame);
		};
	}, [
		holdDestinationAnimations,
		pathname,
		resetTransition,
		resumeGlobalTimeline,
		setRouteReady,
	]);

	useEffect(() => {
		if (phase === 'cover' && routeReady) {
			setPhase('reveal');
		}
	}, [phase, routeReady, setPhase]);

	useEffect(() => {
		if (phase !== 'cover' || !navigationStarted || routeReady) return;

		const timeoutId = window.setTimeout(() => {
			const current = usePageTransitionStore.getState();

			if (
				current.phase !== 'cover' ||
				!current.navigationStarted ||
				current.routeReady
			) {
				return;
			}

			console.error(
				`Navigation to "${current.pendingHref}" did not become ready within ${
					NAVIGATION_READY_TIMEOUT_MS / 1000
				} seconds; revealing to prevent a stuck preloader.`,
			);
			resumeDestinationAnimations();
			resumeGlobalTimeline();
			setPhase('reveal');
		}, NAVIGATION_READY_TIMEOUT_MS);

		return () => window.clearTimeout(timeoutId);
	}, [
		navigationStarted,
		pendingHref,
		phase,
		routeReady,
		resumeDestinationAnimations,
		resumeGlobalTimeline,
		setPhase,
	]);

	return (
		<>
			{children}

			<Preloader
				phase={phase}
				onCovered={handleCovered}
				onCurtainOpening={handleCurtainOpening}
				onRevealed={handleRevealed}
			/>
		</>
	);
}
