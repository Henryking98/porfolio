'use client';

import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';

export function useMagneticEffects(_ref: RefObject<HTMLElement | null>) {
	useEffect(() => {
		if (window.matchMedia('(pointer: coarse)').matches) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		const handleMove = (e: MouseEvent) => {
			const target = (e.target as HTMLElement).closest('.magnetic') as HTMLElement | null;
			if (!target) return;

			const rect = target.getBoundingClientRect();
			gsap.to(target, {
				x: ((e.clientX - rect.left) / target.offsetWidth - 0.5) * 30,
				y: ((e.clientY - rect.top) / target.offsetHeight - 0.5) * 30,
				duration: 0.4,
				ease: 'power2.out',
			});
		};

		const handleOut = (e: MouseEvent) => {
			const target = (e.target as HTMLElement).closest('.magnetic') as HTMLElement | null;
			if (!target) return;

			// Don't reset if the cursor is just moving between children of the same magnetic element
			const related = e.relatedTarget as HTMLElement | null;
			if (related && target.contains(related)) return;

			gsap.to(target, {
				x: 0,
				y: 0,
				duration: 0.6,
				ease: 'power3.out',
			});
		};

		document.addEventListener('mousemove', handleMove);
		document.addEventListener('mouseout', handleOut);

		return () => {
			document.removeEventListener('mousemove', handleMove);
			document.removeEventListener('mouseout', handleOut);
		};
	}, [_ref]);
}
