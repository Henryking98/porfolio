'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type Direction = 'right' | 'left' | 'bottom' | 'top' | 'zoom';
type Mode = 'scrub' | 'toggle';

interface UseScrollRevealOptions {
	direction?: Direction;
	distance?: number;
	scrub?: number;
	delay?: number;
	start?: string;
	end?: string;
	mode?: Mode;
}

export function useScrollReveal<T extends HTMLElement>(options: UseScrollRevealOptions = {}) {
	const ref = useRef<T>(null);

	const {
		direction = 'bottom',
		distance,
		scrub = 3,
		delay = 0,
		start = 'top 95%',
		end = 'bottom bottom',
		mode = 'scrub',
	} = options;

	useEffect(() => {
		gsap.registerPlugin(ScrollTrigger);

		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		const el = ref.current;
		if (!el) return;

		const ctx = gsap.context(() => {
			const from: gsap.TweenVars = { opacity: 0 };

			switch (direction) {
				case 'right':
					from.x = distance ?? 80;
					break;
				case 'left':
					from.x = -(distance ?? 80);
					break;
				case 'bottom':
					from.y = distance ?? 100;
					break;
				case 'top':
					from.y = -(distance ?? 80);
					break;
				case 'zoom':
					from.scale = distance ? distance / 100 : 0.4;
					break;
			}

			const scrollTriggerConfig =
				mode === 'scrub'
					? {
							trigger: el,
							scrub,
							once: true,
							start,
							end,
						}
					: {
							trigger: el,
							start,
							toggleActions: 'play none none none',
						};

			gsap.from(el, {
				...from,
				duration: 0.8,
				ease: 'power3.out',
				delay,
				scrollTrigger: scrollTriggerConfig,
			});
		}, el);

		return () => ctx.revert();
	}, [direction, distance, scrub, delay, start, end, mode]);

	return ref;
}
