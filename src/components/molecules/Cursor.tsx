'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function Cursor() {
	const cursorRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (window.matchMedia('(pointer: coarse)').matches) return;

		const cursor = cursorRef.current;
		if (!cursor) return;

		// Center the cursor on its own coordinates
		gsap.set(cursor, { xPercent: -50, yPercent: -50 });

		// Smooth, lagging follow — the key to the "glide" feel
		const xTo = gsap.quickTo(cursor, 'x', { duration: 0.7, ease: 'power3.out' });
		const yTo = gsap.quickTo(cursor, 'y', { duration: 0.7, ease: 'power3.out' });

		const move = (e: MouseEvent) => {
			xTo(e.clientX);
			yTo(e.clientY);
		};

		const over = (e: MouseEvent) => {
			const target = (e.target as HTMLElement).closest('.cursor__hoverable');
			if (!target) return;

			gsap.to(cursor, {
				width: 64,
				height: 64,
				backgroundColor: 'rgba(0, 222, 81, 0.15)',
				boxShadow: '0 0 32px 8px rgba(0, 222, 81, 0.15)',
				duration: 0.4,
				ease: 'power2.out',
			});
		};

		const out = (e: MouseEvent) => {
			const target = (e.target as HTMLElement).closest('.cursor__hoverable');
			if (!target) return;

			gsap.to(cursor, {
				width: 24,
				height: 24,
				backgroundColor: 'rgba(255, 255, 255, 0.4)',
				boxShadow: '0 0 0px 0px rgba(0, 222, 81, 0)',
				duration: 0.4,
				ease: 'power2.out',
			});
		};

		window.addEventListener('mousemove', move);
		document.addEventListener('mouseover', over);
		document.addEventListener('mouseout', out);

		return () => {
			window.removeEventListener('mousemove', move);
			document.removeEventListener('mouseover', over);
			document.removeEventListener('mouseout', out);
			gsap.killTweensOf(cursor);
		};
	}, []);

	return (
		<div
			ref={cursorRef}
			className="cursor pointer-events-none fixed left-0 top-0 z-9999 size-6 rounded-full backdrop-blur-sm will-change-transform"
			style={{ backgroundColor: 'rgba(255, 255, 255, 0.4)' }}
			aria-hidden="true"
		/>
	);
}
// 'use client';

// import { useEffect, useRef } from 'react';
// import gsap from 'gsap';

// export function Cursor() {
// 	const dotRef = useRef<HTMLDivElement>(null);
// 	const ringRef = useRef<HTMLDivElement>(null);

// 	useEffect(() => {
// 		if (window.matchMedia('(pointer: coarse)').matches) return;

// 		const dot = dotRef.current;
// 		const ring = ringRef.current;
// 		if (!dot || !ring) return;

// 		// Critical: center both elements on their coordinates
// 		gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });

// 		const xToDot = gsap.quickTo(dot, 'x', { duration: 0.15, ease: 'power3.out' });
// 		const yToDot = gsap.quickTo(dot, 'y', { duration: 0.15, ease: 'power3.out' });
// 		const xToRing = gsap.quickTo(ring, 'x', { duration: 0.5, ease: 'power3.out' });
// 		const yToRing = gsap.quickTo(ring, 'y', { duration: 0.5, ease: 'power3.out' });

// 		const move = (e: MouseEvent) => {
// 			xToDot(e.clientX);
// 			yToDot(e.clientY);
// 			xToRing(e.clientX);
// 			yToRing(e.clientY);
// 		};

// 		const over = (e: MouseEvent) => {
// 			const target = (e.target as HTMLElement).closest('.cursor__hoverable');
// 			if (!target) return;
// 			gsap.to(ring, {
// 				scale: 1.6,
// 				borderColor: 'rgba(0, 222, 81, 0.6)',
// 				duration: 0.3,
// 				ease: 'power2.out',
// 			});
// 		};

// 		const out = (e: MouseEvent) => {
// 			const target = (e.target as HTMLElement).closest('.cursor__hoverable');
// 			if (!target) return;
// 			gsap.to(ring, {
// 				scale: 1,
// 				borderColor: 'rgba(255, 255, 255, 0.3)',
// 				duration: 0.3,
// 				ease: 'power2.out',
// 			});
// 		};

// 		window.addEventListener('mousemove', move);
// 		document.addEventListener('mouseover', over);
// 		document.addEventListener('mouseout', out);

// 		return () => {
// 			window.removeEventListener('mousemove', move);
// 			document.removeEventListener('mouseover', over);
// 			document.removeEventListener('mouseout', out);
// 			gsap.killTweensOf([dot, ring]);
// 		};
// 	}, []);

// 	return (
// 		<>
// 			<div
// 				ref={ringRef}
// 				className="cursor-ring pointer-events-none fixed left-0 top-0 z-9998 size-10 rounded-full border border-white/30 will-change-transform"
// 				aria-hidden="true"
// 			/>
// 			<div
// 				ref={dotRef}
// 				className="cursor-dot pointer-events-none fixed left-0 top-0 z-9999 size-2 rounded-full bg-white mix-blend-difference will-change-transform"
// 				aria-hidden="true"
// 			/>
// 		</>
// 	);
// }
// 'use client';

// import { useRef } from 'react';
// import { useCursorMovement } from '@/hooks/useCursorMovement';
// import { useHoverEffects } from '@/hooks/useHoverEffects';
// import { useMagneticEffects } from '@/hooks/useMagneticEffects';

// export function Cursor() {
// 	const cursorRef = useRef<HTMLDivElement>(null);

// 	useCursorMovement(cursorRef);
// 	useHoverEffects(cursorRef);
// 	useMagneticEffects(cursorRef);

// 	return (
// 		<div
// 			ref={cursorRef}
// 			className="cursor pointer-events-none fixed left-0 top-0 z-9999 size-5 rounded-full bg-[#00de51] mix-blend-difference will-change-transform"
// 			aria-hidden="true"
// 		/>
// 	);
// }
