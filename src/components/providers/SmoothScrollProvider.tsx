'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
	useEffect(() => {
		// Respect OS-level motion preferences
		const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (prefersReduced) return;

		const lenis = new Lenis({
			duration: 1.2,
			easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
			smoothWheel: true,
			wheelMultiplier: 1,
			touchMultiplier: 1.5,
		});

		// Handle anchor links (#work, #about) — Lenis needs to intercept these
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

		function raf(time: number) {
			lenis.raf(time);
			requestAnimationFrame(raf);
		}
		requestAnimationFrame(raf);

		return () => {
			document.removeEventListener('click', handleAnchorClick);
			lenis.destroy();
		};
	}, []);

	return <>{children}</>;
}
