'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

type Direction = 'right' | 'left' | 'bottom' | 'top' | 'zoom';

interface UseMountRevealOptions {
	direction?: Direction;
	distance?: number;
	duration?: number;
	delay?: number;
}

export function useMountReveal<T extends HTMLElement>(options: UseMountRevealOptions = {}) {
	const ref = useRef<T>(null);

	const { direction = 'top', distance, duration = 0.8, delay = 0 } = options;

	useEffect(() => {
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
				duration,
				ease: 'power3.out',
				delay,
			});
		}, el);

		return () => ctx.revert();
	}, [direction, distance, duration, delay]);

	return ref;
}
