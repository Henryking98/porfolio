'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type Direction = 'right' | 'left' | 'bottom' | 'top' | 'zoom';

interface UseScrollRevealOptions {
	direction?: Direction;
	distance?: number;
	scrub?: number;
	delay?: number;
	start?: string;
	end?: string;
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

			gsap.from(el, {
				...from,
				duration: 0.8,
				ease: 'power3.out',
				delay,
				scrollTrigger: {
					trigger: el,
					scrub,
					once: true,
					toggleActions: 'play none none none',
					start,
					end,
				},
			});
		}, el);

		return () => ctx.revert();
	}, [direction, distance, scrub, delay, start, end]);

	return ref;
}
