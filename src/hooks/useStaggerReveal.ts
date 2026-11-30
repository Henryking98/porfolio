'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface UseStaggerRevealOptions {
	distance?: number;
	scale?: number;
	stagger?: number;
	duration?: number;
	delay?: number;
	start?: string;
}

export function useStaggerReveal<T extends HTMLElement>(options: UseStaggerRevealOptions = {}) {
	const ref = useRef<T>(null);

	const {
		distance = 60,
		scale = 0.95,
		stagger = 0.1,
		duration = 0.7,
		delay = 0,
		start = 'top 90%',
	} = options;

	useEffect(() => {
		gsap.registerPlugin(ScrollTrigger);

		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		const el = ref.current;
		if (!el) return;

		const ctx = gsap.context(() => {
			// Animate the direct children of the wrapper
			const children = el.children;
			if (!children || children.length === 0) return;

			gsap.from(children, {
				opacity: 0,
				y: distance,
				scale,
				duration,
				stagger,
				ease: 'power3.out',
				delay,
				scrollTrigger: {
					trigger: el,
					start,
					toggleActions: 'play none none none',
				},
			});
		}, el);

		return () => ctx.revert();
	}, [distance, scale, stagger, duration, delay, start]);

	return ref;
}
