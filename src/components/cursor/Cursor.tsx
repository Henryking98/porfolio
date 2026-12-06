'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useMagneticEffects } from '@/hooks/useMagneticEffects';
import { CURSOR_MOVE_EVENT, type CursorPosition } from './cursor-events';

export function Cursor() {
	const cursorRef = useRef<HTMLDivElement>(null);

	// Attached magnetic behavior
	useMagneticEffects(cursorRef);

	useEffect(() => {
		if (window.matchMedia('(pointer: coarse)').matches) return;

		const cursor = cursorRef.current;
		if (!cursor) return;

		gsap.set(cursor, { xPercent: -50, yPercent: -50 });

		let positionFrame = 0;
		const publishPosition = () => {
			if (positionFrame) return;

			positionFrame = window.requestAnimationFrame(() => {
				positionFrame = 0;
				const rect = cursor.getBoundingClientRect();
				const detail: CursorPosition = {
					x: rect.left + rect.width / 2,
					y: rect.top + rect.height / 2,
				};
				window.dispatchEvent(new CustomEvent(CURSOR_MOVE_EVENT, { detail }));
			});
		};

		const xTo = gsap.quickTo(cursor, 'x', {
			duration: 0.8,
			ease: 'power3.out',
			onUpdate: publishPosition,
		});
		const yTo = gsap.quickTo(cursor, 'y', {
			duration: 0.8,
			ease: 'power3.out',
			onUpdate: publishPosition,
		});

		const move = (e: MouseEvent) => {
			xTo(e.clientX);
			yTo(e.clientY);
		};

		const over = (e: MouseEvent) => {
			const target = (e.target as HTMLElement).closest('.cursor__hoverable');
			if (!target) return;

			gsap.to(cursor, {
				width: 70,
				height: 70,
				backgroundColor: 'rgba(245, 245, 240, 0.2)',
				boxShadow: '0 0 48px 12px rgba(245, 245, 240, 0.3)', // ← stronger, matches smoke vibe

				// boxShadow: '0 0 32px 8px rgba(245, 245, 240, 0.15)',
				duration: 0.4,
				ease: 'power2.out',
			});
		};

		const out = (e: MouseEvent) => {
			const target = (e.target as HTMLElement).closest('.cursor__hoverable');
			if (!target) return;

			// Don't shrink if we're just moving between children of the same hoverable
			const related = e.relatedTarget as HTMLElement | null;
			if (related && target.contains(related)) return;

			gsap.to(cursor, {
				width: 26,
				height: 26,
				backgroundColor: 'rgba(245, 245, 240, 0.4)',
				boxShadow: '0 0 0px 0px rgba(245, 245, 240, 0)',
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
			window.cancelAnimationFrame(positionFrame);
			gsap.killTweensOf(cursor);
		};
	}, []);

	return (
		<div
			ref={cursorRef}
			className="cursor pointer-events-none fixed left-0 top-0 z-9999 size-6 rounded-full mix-blend-difference will-change-transform"
			style={{ backgroundColor: 'rgba(245, 245, 240, 0.4)' }}
			aria-hidden="true"
		/>
	);
}
