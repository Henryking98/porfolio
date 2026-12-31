'use client';

import { useEffect, useRef } from 'react';
import { I, G } from '@/lib/flagwave/logoBands';

export function useLogoBands(progressRef: React.RefObject<number>) {
	const rafRef = useRef(0);
	const lastProgressRef = useRef(-1);

	useEffect(() => {
		const p1 = document.querySelector<SVGGElement>('#particles1');
		const p2 = document.querySelector<SVGGElement>('#particles2');
		const p3 = document.querySelector<SVGGElement>('#particles3');

		const l1 = document.querySelector<SVGGElement>('#lightning1');
		const l2 = document.querySelector<SVGGElement>('#lightning2');
		const l3 = document.querySelector<SVGGElement>('#lightning3');

		if (!p1 || !p2 || !p3 || !l1 || !l2 || !l3) {
			console.warn('[useLogoBands] missing logo animation refs');
			return;
		}

		const strips1 = I('bottom-up');
		const strips2 = I('left-right');
		const strips3 = I('top-down');

		const dot = document.querySelector<HTMLDivElement>('#header-dot');
		const logo = document.querySelector<HTMLElement>('#logo-circle');

		const loop = () => {
			rafRef.current = requestAnimationFrame(loop);

			const progress = progressRef.current ?? 0;

			if (Math.abs(progress - lastProgressRef.current) < 0.001) {
				return;
			}

			lastProgressRef.current = progress;

			G(l1, p1, strips1, progress, '#FFFFFF', '#FFFFFF');
			G(l2, p2, strips2, progress, '#00DE51', '#00DE51');
			G(l3, p3, strips3, progress, '#00DE51', '#00DE51');

			if (dot && logo) {
				const logoRect = logo.getBoundingClientRect();

				dot.style.left = `${logoRect.left + logoRect.width / 2}px`;
				dot.style.top = `${logoRect.top + logoRect.height / 2}px`;
				dot.style.visibility = 'visible';
				dot.style.transition = '';
				dot.style.opacity = progress >= 0.999 ? '0' : '1';
			}
		};

		rafRef.current = requestAnimationFrame(loop);

		return () => {
			cancelAnimationFrame(rafRef.current);
		};
	}, [progressRef]);
}
