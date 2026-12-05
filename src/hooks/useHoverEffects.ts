import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';

export function useHoverEffects(ref: RefObject<HTMLElement | null>) {
	useEffect(() => {
		if (window.matchMedia('(pointer: coarse)').matches) return;

		const handleOver = (e: MouseEvent) => {
			if (!ref.current) return;
			const target = (e.target as HTMLElement).closest('.cursor__hoverable');
			if (!target) return;
			gsap.to(ref.current, {
				width: 80,
				height: 80,
				filter: 'blur(10px)',
				duration: 0.3,
				ease: 'power2.out',
			});
		};

		const handleOut = (e: MouseEvent) => {
			if (!ref.current) return;
			const target = (e.target as HTMLElement).closest('.cursor__hoverable');
			if (!target) return;
			gsap.to(ref.current, {
				width: 20,
				height: 20,
				filter: 'blur(0px)',
				duration: 0.3,
				ease: 'power2.out',
			});
		};

		document.addEventListener('mouseover', handleOver);
		document.addEventListener('mouseout', handleOut);

		return () => {
			document.removeEventListener('mouseover', handleOver);
			document.removeEventListener('mouseout', handleOut);
		};
	}, [ref]);
}
