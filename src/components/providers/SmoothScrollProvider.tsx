'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger); 

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
	const pathname = usePathname();
	const lenisRef = useRef<Lenis | null>(null);
	const previousPathname = useRef(pathname);

	useEffect(() => {
		const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (prefersReduced) return;

		const lenis = new Lenis({
			duration: 1.2,
			easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
			smoothWheel: true,
			wheelMultiplier: 1,
			touchMultiplier: 1.5,
		});

		lenisRef.current = lenis;

		// Exposed Lenis globally so other components (e.g. LineCanvas on resize)
		// can call scrollTo without depending on the provider directly.
		(window as unknown as { lenis?: Lenis }).lenis = lenis;

		lenis.on('scroll', ScrollTrigger.update);

		const tick = (time: number) => lenis.raf(time * 1000);
		gsap.ticker.add(tick);
		gsap.ticker.lagSmoothing(0);

		// Anchor links
		function handleAnchorClick(e: MouseEvent) {
			const target = e.target as HTMLElement;
			const anchor = target.closest('a[href^="#"]');
			if (!anchor) return;

			const href = anchor.getAttribute('href');
			if (!href || href === '#') return;

			const element = document.querySelector(href);
			if (!element) return;

			e.preventDefault();

			// Compute distance and scale duration
			const targetY = (element as HTMLElement).getBoundingClientRect().top + window.scrollY;
			const currentY = window.scrollY;
			const distance = Math.abs(targetY - currentY);

			// 0.8s for short jumps, up to 2.5s for long jumps
			const duration = Math.min(2.5, Math.max(0.8, distance / 2000));

			lenis.scrollTo(element as HTMLElement, {
				offset: -20,
				duration,
				easing: (t) => 1 - Math.pow(1 - t, 3),
			});
		}
		document.addEventListener('click', handleAnchorClick);

		const refreshId = setTimeout(() => ScrollTrigger.refresh(), 200);

		return () => {
			clearTimeout(refreshId);
			document.removeEventListener('click', handleAnchorClick);
			gsap.ticker.remove(tick);
			lenis.off('scroll', ScrollTrigger.update);
			lenis.destroy();
			lenisRef.current = null;
			delete (window as unknown as { lenis?: Lenis }).lenis;
		};
	}, []);

	useEffect(() => {
		if (previousPathname.current === pathname) return;
		previousPathname.current = pathname;

		const frame = requestAnimationFrame(() => {
			ScrollTrigger.refresh();
			lenisRef.current?.resize();
		});

		return () => cancelAnimationFrame(frame);
	}, [pathname]);

	return <>{children}</>;
}
