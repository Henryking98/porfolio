import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';

export function useCursorMovement(ref: RefObject<HTMLElement | null>) {
	useEffect(() => {
		if (window.matchMedia('(pointer: coarse)').matches) return;

		const handleMove = (e: MouseEvent) => {
			if (!ref.current) return;
			gsap.to(ref.current, {
				x: e.clientX,
				y: e.clientY,
				duration: 0.8,
				ease: 'power2.out',
			});
		};

		window.addEventListener('mousemove', handleMove);
		return () => window.removeEventListener('mousemove', handleMove);
	}, [ref]);
}
