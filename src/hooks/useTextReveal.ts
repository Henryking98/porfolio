'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

type Trigger = 'mount' | 'scroll';

interface UseTextRevealOptions {
	trigger?: Trigger;
	splitBy?: 'lines' | 'words' | 'chars';
	delay?: number;
	stagger?: number;
	duration?: number;
	blur?: number;
	y?: number;
	start?: string;
}

export function useTextReveal<T extends HTMLElement>(options: UseTextRevealOptions = {}) {
	const ref = useRef<T>(null);

	const {
		trigger = 'scroll',
		splitBy = 'lines',
		delay = 0,
		stagger = 0.1,
		duration = 1,
		blur = 10,
		y = 20,
		start = 'top 86%',
	} = options;

	useEffect(() => {
		// Register on the client only
		gsap.registerPlugin(ScrollTrigger);

		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		const el = ref.current;
		if (!el) return;

		const ctx = gsap.context(() => {
			const split = new SplitType(el, { types: splitBy });
			const targets = split[splitBy];
			if (!targets || targets.length === 0) return;

			const fromVars: gsap.TweenVars = { opacity: 0, y };
			if (blur > 0) fromVars.filter = `blur(${blur}px)`;

			const toVars: gsap.TweenVars = {
				opacity: 1,
				y: 0,
				duration,
				stagger,
				ease: 'power3.out',
				delay,
			};
			if (blur > 0) toVars.filter = 'blur(0px)';

			if (trigger === 'scroll') {
				toVars.scrollTrigger = {
					trigger: el,
					start,
					toggleActions: 'play none none none',
				};
			}

			gsap.fromTo(targets, fromVars, toVars);

			return () => split.revert();
		}, el);

		return () => ctx.revert();
	}, [trigger, splitBy, delay, stagger, duration, blur, y, start]);

	return ref;
}
