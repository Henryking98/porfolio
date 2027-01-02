'use client';

import { useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Preloader } from '@/components/organisms/Preloader';
import { usePageTransitionStore } from '@/stores/usePageTransitionStore';

const NAVIGATION_READY_TIMEOUT_MS = 10_000;

export function PageTransitionProvider({ children }: { children: React.ReactNode }) {
	const router = useRouter();

	const phase = usePageTransitionStore((state) => state.phase);
	const routeReady = usePageTransitionStore((state) => state.routeReady);
	const navigationStarted = usePageTransitionStore((state) => state.navigationStarted);
	const pendingHref = usePageTransitionStore((state) => state.pendingHref);
	const setNavigationStarted = usePageTransitionStore((state) => state.setNavigationStarted);
	const setCurtainOpening = usePageTransitionStore((state) => state.setCurtainOpening);
	const setPhase = usePageTransitionStore((state) => state.setPhase);
	const resetTransition = usePageTransitionStore((state) => state.resetTransition);

	const handleCovered = useCallback(() => {
		const href = usePageTransitionStore.getState().pendingHref;

		if (!href) return;

		setNavigationStarted(true);

		try {
			router.push(href);
		} catch (error) {
			console.error(`Navigation to "${href}" failed; revealing the current route.`, error);
			setPhase('reveal');
		}
	}, [router, setNavigationStarted, setPhase]);

	const handleRevealed = useCallback(() => {
		resetTransition();
	}, [resetTransition]);

	const handleCurtainOpening = useCallback(() => {
		setCurtainOpening(true);
	}, [setCurtainOpening]);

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
			setPhase('reveal');
		}, NAVIGATION_READY_TIMEOUT_MS);

		return () => window.clearTimeout(timeoutId);
	}, [navigationStarted, pendingHref, phase, routeReady, setPhase]);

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
