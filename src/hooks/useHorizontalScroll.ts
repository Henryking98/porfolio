'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface UseHorizontalScrollOptions {
	/** How far past the pin point (in % of viewport height) to scroll before unpinning. */
	scrollLength?: number;
	/** Delay before triggering refresh after mount (ms). */
	refreshDelay?: number;
}

export function useHorizontalScroll<T extends HTMLElement>(
	options: UseHorizontalScrollOptions = {},
) {
	const sectionRef = useRef<T>(null);
	const trackRef = useRef<HTMLDivElement>(null);

	const { scrollLength = 150, refreshDelay = 100 } = options;

	useEffect(() => {
		gsap.registerPlugin(ScrollTrigger);

		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		// Only run on desktop (mobile uses CSS scroll snap)
		if (window.innerWidth < 768) return;

		const section = sectionRef.current;
		const track = trackRef.current;
		if (!section || !track) return;

		const ctx = gsap.context(() => {
			// Wait one frame for layout to settle
			const setup = () => {
				const totalScroll = track.scrollWidth - track.clientWidth;
				if (totalScroll <= 0) return;

				gsap.to(track, {
					x: -totalScroll,
					ease: 'none',
					scrollTrigger: {
						trigger: section,
						start: 'top top',
						end: `+=${scrollLength}%`,
						pin: true,
						pinSpacing: true,
						anticipatePin: 1,
						scrub: 1,
						invalidateOnRefresh: true,
					},
				});
			};

			requestAnimationFrame(setup);

			// Refresh on resize — recompute dimensions
			const onResize = () => ScrollTrigger.refresh();
			window.addEventListener('resize', onResize);

			return () => {
				window.removeEventListener('resize', onResize);
			};
		}, section);

		// Delay initial refresh to let fonts/images settle
		const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), refreshDelay);

		return () => {
			clearTimeout(refreshTimer);
			ctx.revert();
		};
	}, [scrollLength, refreshDelay]);

	return { sectionRef, trackRef };
}
