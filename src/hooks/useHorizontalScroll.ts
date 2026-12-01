'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface UseHorizontalScrollOptions {
	scrollLength?: number;
	refreshDelay?: number;
	debug?: boolean;
}

export function useHorizontalScroll<T extends HTMLElement>(
	options: UseHorizontalScrollOptions = {},
) {
	const sectionRef = useRef<T>(null);
	const trackRef = useRef<HTMLDivElement>(null);

	const { scrollLength = 200, refreshDelay = 100, debug = false } = options;

	useEffect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		if (window.innerWidth < 768) return;

		const section = sectionRef.current;
		const track = trackRef.current;
		if (!section || !track) return;

		let tween: gsap.core.Tween | null = null;
		let st: ScrollTrigger | null = null;

		const setup = () => {
			const totalScroll = track.scrollWidth - track.clientWidth;

			if (totalScroll <= 10) {
				console.warn(
					'[useHorizontalScroll] No overflow detected. ' +
						`clientWidth=${track.clientWidth}, scrollWidth=${track.scrollWidth}. ` +
						'Ensure track has width:100% and children have fixed widths.',
				);
				return;
			}

			tween = gsap.to(track, {
				x: -totalScroll,
				ease: 'none',
				scrollTrigger: {
					trigger: section,
					start: 'top top',
					end: `+=${scrollLength}%`,
					pin: section,
					pinSpacing: true,
					anticipatePin: 1,
					scrub: 1,
					invalidateOnRefresh: true,
					markers: debug,
				},
			});

			st = tween.scrollTrigger ?? null;
			ScrollTrigger.refresh();
		};

		const raf = requestAnimationFrame(() => setTimeout(setup, 50));

		const onResize = () => ScrollTrigger.refresh();
		window.addEventListener('resize', onResize);

		const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), refreshDelay);

		return () => {
			cancelAnimationFrame(raf);
			clearTimeout(refreshTimer);
			window.removeEventListener('resize', onResize);
			tween?.kill();
			st?.kill();
			gsap.set(track, { clearProps: 'transform' });
			ScrollTrigger.refresh();
		};
	}, [scrollLength, refreshDelay, debug]);

	return { sectionRef, trackRef };
}
// 'use client';

// import { useEffect, useRef } from 'react';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';

// interface UseHorizontalScrollOptions {
// 	/** How far past the pin point (in % of viewport height) to scroll before unpinning. */
// 	scrollLength?: number;
// 	/** Delay before triggering refresh after mount (ms). */
// 	refreshDelay?: number;
// }

// export function useHorizontalScroll<T extends HTMLElement>(
// 	options: UseHorizontalScrollOptions = {},
// ) {
// 	const sectionRef = useRef<T>(null);
// 	const trackRef = useRef<HTMLDivElement>(null);

// 	const { scrollLength = 150, refreshDelay = 100 } = options;

// 	useEffect(() => {
// 		gsap.registerPlugin(ScrollTrigger);

// 		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

// 		// Only run on desktop (mobile uses CSS scroll snap)
// 		if (window.innerWidth < 768) return;

// 		const section = sectionRef.current;
// 		const track = trackRef.current;
// 		if (!section || !track) return;

// 		const ctx = gsap.context(() => {
// 			// Wait one frame for layout to settle
// 			const setup = () => {
// 				const totalScroll = track.scrollWidth - track.clientWidth;
// 				if (totalScroll <= 0) return;

// 				gsap.to(track, {
// 					x: -totalScroll,
// 					ease: 'none',
// 					scrollTrigger: {
// 						trigger: section,
// 						start: 'top top',
// 						end: `+=${scrollLength}%`,
// 						pin: true,
// 						pinSpacing: true,
// 						anticipatePin: 1,
// 						scrub: 1,
// 						invalidateOnRefresh: true,
// 					},
// 				});
// 			};

// 			requestAnimationFrame(setup);

// 			// Refresh on resize — recompute dimensions
// 			const onResize = () => ScrollTrigger.refresh();
// 			window.addEventListener('resize', onResize);

// 			return () => {
// 				window.removeEventListener('resize', onResize);
// 			};
// 		}, section);

// 		// Delay initial refresh to let fonts/images settle
// 		const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), refreshDelay);

// 		return () => {
// 			clearTimeout(refreshTimer);
// 			ctx.revert();
// 		};
// 	}, [scrollLength, refreshDelay]);

// 	return { sectionRef, trackRef };
// }
