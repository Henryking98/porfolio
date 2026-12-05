import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';

export function useMagneticEffects(ref: RefObject<HTMLElement | null>) {
	useEffect(() => {
		if (window.matchMedia('(pointer: coarse)').matches) return;

		const handleMove = (e: MouseEvent) => {
			const target = (e.target as HTMLElement).closest('.magnetic') as HTMLElement | null;
			if (!target) return;

			const rect = target.getBoundingClientRect();
			gsap.to(target, {
				x: ((e.clientX - rect.left) / target.offsetWidth - 0.5) * 50,
				y: ((e.clientY - rect.top) / target.offsetHeight - 0.5) * 50,
				duration: 1,
				ease: 'power1.out',
			});

			if (ref.current) {
				// Optional: nudge the cursor toward the same point for a "snap" feel
				gsap.to(ref.current, { scale: 1.5, duration: 0.3 });
			}
		};

		const handleOut = (e: MouseEvent) => {
			const target = (e.target as HTMLElement).closest('.magnetic') as HTMLElement | null;
			if (!target) return;
			gsap.to(target, { x: 0, y: 0, duration: 1, ease: 'power1.out' });

			if (ref.current) {
				gsap.to(ref.current, { scale: 1, duration: 0.3 });
			}
		};

		document.addEventListener('mousemove', handleMove);
		document.addEventListener('mouseout', handleOut);

		return () => {
			document.removeEventListener('mousemove', handleMove);
			document.removeEventListener('mouseout', handleOut);
		};
	}, [ref]);
}
