'use client';

import { useEffect, useRef } from 'react';
import { buildDots } from '@/lib/lines/buildDots';
import { buildLinePoints } from '@/lib/lines/buildLinePoints';
import { warpLine } from '@/lib/lines/warpLine';
import { drawLine } from '@/lib/lines/drawLine';
import { drawDots } from '@/lib/lines/drawDots';

const lineSeeds = [1.0, 2.3, 3.7] as const;

export function LineCanvas() {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		let raf = 0;
		let layout: ReturnType<typeof buildDots> = null;
		let lines: ReturnType<typeof buildLinePoints> | null = null;
		const startTime = performance.now();

		const measure = () => {
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			const w = window.innerWidth;
			const h = window.innerHeight;
			canvas.width = w * dpr;
			canvas.height = h * dpr;
			canvas.style.width = `${w}px`;
			canvas.style.height = `${h}px`;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

			layout = buildDots();
			lines = layout
				? buildLinePoints(
						layout.dots,
						layout.origin.x,
						layout.origin.y,
						w,
						window.scrollX,
						layout.origin.y,
						layout.scrollEnd,
					)
				: null;
		};

		const draw = () => {
			raf = requestAnimationFrame(draw);

			const currentLayout = layout;
			const currentLines = lines;
			if (!currentLayout || !currentLines) return;

			const now = performance.now();
			const W = window.innerWidth;
			const H = window.innerHeight;
			const scrollX = window.scrollX;
			const scrollY = window.scrollY;
			const totalDistance = Math.max(1, currentLayout.scrollEnd - currentLayout.origin.y);

			const scrollSinceRelease = Math.max(0, scrollY - currentLayout.scrollStart);
			const leadDistance = Math.max(1, H * 0.45);
			const leadProgress = Math.min(1, scrollSinceRelease / leadDistance);
			const easedLead = leadDistance * leadProgress * leadProgress * (3 - 2 * leadProgress);

			// At pin release (scrollSinceRelease = 0), revealY = origin.y → maxT = 0.
			// As scroll grows, revealY grows proportionally.
			const revealY = currentLayout.origin.y + scrollSinceRelease + easedLead;

			const maxT = Math.max(
				0,
				Math.min(1, (revealY - currentLayout.origin.y) / totalDistance),
			);
			const gates = currentLayout.dots.map(
				(dot) => (dot.dotY - currentLayout.origin.y) / totalDistance,
			);
			const waveTime = (now - startTime) / 1000;

			ctx.clearRect(0, 0, W, H);

			for (let i = 0; i < currentLines.length; i++) {
				const warped = warpLine(currentLines[i], W, lineSeeds[i], waveTime, gates);
				drawLine(ctx, warped, maxT, scrollX, scrollY, W, H);
			}

			const dotPoints = currentLayout.dots.map((dot) => {
				const dotT = (dot.dotY - currentLayout.origin.y) / totalDistance;
				return {
					x: dot.dotX,
					y: dot.dotY,
					opacity: dotT <= maxT ? 1 : 0,
				};
			});

			drawDots(ctx, dotPoints, scrollX, scrollY, W, H);
		};

		// Wait for the pin and card layout to settle before measuring paths.
		const init = () => {
			measure();
			raf = requestAnimationFrame(draw);
		};
		const timer = setTimeout(init, 600);
		const onResize = () => measure();
		window.addEventListener('resize', onResize);

		return () => {
			clearTimeout(timer);
			window.removeEventListener('resize', onResize);
			cancelAnimationFrame(raf);
		};
	}, []);

	return (
		<canvas
			ref={canvasRef}
			id="line-canvas"
			className="pointer-events-none fixed inset-0 z-12"
			aria-hidden
		/>
	);
}
