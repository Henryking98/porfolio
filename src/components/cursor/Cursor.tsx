'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { useMagneticEffects } from '@/hooks/useMagneticEffects';
import { CURSOR_MOVE_EVENT, type CursorPosition } from './cursor-events';

export function Cursor() {
	const cursorRef = useRef<HTMLDivElement>(null);
	const pathname = usePathname();

	useMagneticEffects(cursorRef);

	// Reset the cursor to its resting state on every route change.
	useEffect(() => {
		const cursor = cursorRef.current;
		if (!cursor) return;

		gsap.to(cursor, {
			width: 26,
			height: 26,
			backgroundColor: 'rgba(245, 245, 240, 0.4)',
			boxShadow: '0 0 0px 0px rgba(245, 245, 240, 0)',
			duration: 0.3,
			ease: 'power2.out',
		});
	}, [pathname]);

	useEffect(() => {
		if (window.matchMedia('(pointer: coarse)').matches) return;

		const cursor = cursorRef.current;
		if (!cursor) return;

		gsap.set(cursor, {
			xPercent: -50,
			yPercent: -50,
			transformOrigin: 'center center',
		});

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
				boxShadow: '0 0 32px 8px rgba(245, 245, 240, 0.15)',
				duration: 0.4,
				ease: 'power2.out',
			});
		};

		const out = (e: MouseEvent) => {
			const target = (e.target as HTMLElement).closest('.cursor__hoverable');
			if (!target) return;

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

		// Click feedback — also resets hover state so a swallowed mouseout
		const handleDown = () => {
			gsap.to(cursor, { scale: 0.85, duration: 0.15, ease: 'power2.out' });
			gsap.to(cursor, {
				width: 26,
				height: 26,
				backgroundColor: 'rgba(245, 245, 240, 0.4)',
				boxShadow: '0 0 0px 0px rgba(245, 245, 240, 0)',
				duration: 0.25,
				ease: 'power2.out',
			});
		};
		const handleUp = () => {
			gsap.to(cursor, { scale: 1, duration: 0.25, ease: 'power2.out' });
		};

		const handleLeave = () => {
			gsap.to(cursor, { opacity: 0, duration: 0.2 });
		};
		const handleEnter = () => {
			gsap.to(cursor, { opacity: 1, duration: 0.2 });
		};

		const handleInputHover = (e: MouseEvent) => {
			const target = (e.target as HTMLElement).closest(
				'input, textarea, select, [contenteditable="true"]',
			);
			if (!target) return;
			gsap.to(cursor, { opacity: 0, duration: 0.2 });
			document.body.style.cursor = 'text';
		};

		const handleInputOut = (e: MouseEvent) => {
			const target = (e.target as HTMLElement).closest(
				'input, textarea, select, [contenteditable="true"]',
			);
			if (!target) return;
			gsap.to(cursor, { opacity: 1, duration: 0.2 });
			document.body.style.cursor = '';
		};

		window.addEventListener('mousemove', move);
		document.addEventListener('mouseover', over);
		document.addEventListener('mouseout', out);
		window.addEventListener('mousedown', handleDown);
		window.addEventListener('mouseup', handleUp);
		document.addEventListener('mouseleave', handleLeave);
		document.addEventListener('mouseenter', handleEnter);
		document.addEventListener('mouseover', handleInputHover);
		document.addEventListener('mouseout', handleInputOut);

		return () => {
			window.removeEventListener('mousemove', move);
			document.removeEventListener('mouseover', over);
			document.removeEventListener('mouseout', out);
			window.removeEventListener('mousedown', handleDown);
			window.removeEventListener('mouseup', handleUp);
			document.removeEventListener('mouseleave', handleLeave);
			document.removeEventListener('mouseenter', handleEnter);
			document.removeEventListener('mouseover', handleInputHover);
			document.removeEventListener('mouseout', handleInputOut);
			window.cancelAnimationFrame(positionFrame);
			document.body.style.cursor = '';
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
// 'use client';

// import { useEffect, useRef } from 'react';
// import gsap from 'gsap';
// import { useMagneticEffects } from '@/hooks/useMagneticEffects';
// import { CURSOR_MOVE_EVENT, type CursorPosition } from './cursor-events';

// export function Cursor() {
// 	const cursorRef = useRef<HTMLDivElement>(null);

// 	useMagneticEffects(cursorRef);

// 	useEffect(() => {
// 		if (window.matchMedia('(pointer: coarse)').matches) return;

// 		const cursor = cursorRef.current;
// 		if (!cursor) return;

// 		// Center + scale from center for click feedback
// 		gsap.set(cursor, { xPercent: -50, yPercent: -50, transformOrigin: 'center center' });

// 		let positionFrame = 0;
// 		const publishPosition = () => {
// 			if (positionFrame) return;
// 			positionFrame = window.requestAnimationFrame(() => {
// 				positionFrame = 0;
// 				const rect = cursor.getBoundingClientRect();
// 				const detail: CursorPosition = {
// 					x: rect.left + rect.width / 2,
// 					y: rect.top + rect.height / 2,
// 				};
// 				window.dispatchEvent(new CustomEvent(CURSOR_MOVE_EVENT, { detail }));
// 			});
// 		};

// 		const xTo = gsap.quickTo(cursor, 'x', {
// 			duration: 0.8,
// 			ease: 'power3.out',
// 			onUpdate: publishPosition,
// 		});
// 		const yTo = gsap.quickTo(cursor, 'y', {
// 			duration: 0.8,
// 			ease: 'power3.out',
// 			onUpdate: publishPosition,
// 		});

// 		const move = (e: MouseEvent) => {
// 			xTo(e.clientX);
// 			yTo(e.clientY);
// 		};

// 		// Hover effects
// 		const over = (e: MouseEvent) => {
// 			const target = (e.target as HTMLElement).closest('.cursor__hoverable');
// 			if (!target) return;

// 			gsap.to(cursor, {
// 				width: 70,
// 				height: 70,
// 				backgroundColor: 'rgba(245, 245, 240, 0.2)',
// 				boxShadow: '0 0 32px 8px rgba(245, 245, 240, 0.15)',
// 				duration: 0.4,
// 				ease: 'power2.out',
// 			});
// 		};

// 		const out = (e: MouseEvent) => {
// 			const target = (e.target as HTMLElement).closest('.cursor__hoverable');
// 			if (!target) return;

// 			const related = e.relatedTarget as HTMLElement | null;
// 			if (related && target.contains(related)) return;

// 			gsap.to(cursor, {
// 				width: 26,
// 				height: 26,
// 				backgroundColor: 'rgba(245, 245, 240, 0.4)',
// 				boxShadow: '0 0 0px 0px rgba(245, 245, 240, 0)',
// 				duration: 0.4,
// 				ease: 'power2.out',
// 			});
// 		};

// 		// Click feedback
// 		const handleDown = () => {
// 			gsap.to(cursor, { scale: 0.85, duration: 0.15, ease: 'power2.out' });
// 		};
// 		const handleUp = () => {
// 			gsap.to(cursor, { scale: 1, duration: 0.25, ease: 'power2.out' });
// 		};

// 		// Hide when mouse leaves window
// 		const handleLeave = () => {
// 			gsap.to(cursor, { opacity: 0, duration: 0.2 });
// 		};
// 		const handleEnter = () => {
// 			gsap.to(cursor, { opacity: 1, duration: 0.2 });
// 		};

// 		// Hide on form inputs — native I-beam takes over
// 		const handleInputHover = (e: MouseEvent) => {
// 			const target = (e.target as HTMLElement).closest(
// 				'input, textarea, select, [contenteditable="true"]',
// 			);
// 			if (!target) return;
// 			gsap.to(cursor, { opacity: 0, duration: 0.2 });
// 			document.body.style.cursor = 'text';
// 		};

// 		const handleInputOut = (e: MouseEvent) => {
// 			const target = (e.target as HTMLElement).closest(
// 				'input, textarea, select, [contenteditable="true"]',
// 			);
// 			if (!target) return;
// 			gsap.to(cursor, { opacity: 1, duration: 0.2 });
// 			document.body.style.cursor = '';
// 		};

// 		window.addEventListener('mousemove', move);
// 		document.addEventListener('mouseover', over);
// 		document.addEventListener('mouseout', out);
// 		window.addEventListener('mousedown', handleDown);
// 		window.addEventListener('mouseup', handleUp);
// 		document.addEventListener('mouseleave', handleLeave);
// 		document.addEventListener('mouseenter', handleEnter);
// 		document.addEventListener('mouseover', handleInputHover);
// 		document.addEventListener('mouseout', handleInputOut);

// 		return () => {
// 			window.removeEventListener('mousemove', move);
// 			document.removeEventListener('mouseover', over);
// 			document.removeEventListener('mouseout', out);
// 			window.removeEventListener('mousedown', handleDown);
// 			window.removeEventListener('mouseup', handleUp);
// 			document.removeEventListener('mouseleave', handleLeave);
// 			document.removeEventListener('mouseenter', handleEnter);
// 			document.removeEventListener('mouseover', handleInputHover);
// 			document.removeEventListener('mouseout', handleInputOut);
// 			window.cancelAnimationFrame(positionFrame);
// 			document.body.style.cursor = '';
// 			gsap.killTweensOf(cursor);
// 		};
// 	}, []);

// 	return (
// 		<div
// 			ref={cursorRef}
// 			className="cursor pointer-events-none fixed left-0 top-0 z-9999 size-6 rounded-full mix-blend-difference will-change-transform"
// 			style={{ backgroundColor: 'rgba(245, 245, 240, 0.4)' }}
// 			aria-hidden="true"
// 		/>
// 	);
// }
