'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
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

		// Keep ScrollTrigger in sync with Lenis
		lenis.on('scroll', ScrollTrigger.update);

		// Drive Lenis from GSAP's ticker (single RAF loop for both)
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
			lenis.scrollTo(element as HTMLElement, { offset: -20 });
		}
		document.addEventListener('click', handleAnchorClick);

		// Re-measure once fonts/images have shifted layout
		const refreshId = setTimeout(() => ScrollTrigger.refresh(), 200);

		return () => {
			clearTimeout(refreshId);
			document.removeEventListener('click', handleAnchorClick);
			gsap.ticker.remove(tick);
			lenis.off('scroll', ScrollTrigger.update);
			lenis.destroy();
		};
	}, []);

	return <>{children}</>;
}
