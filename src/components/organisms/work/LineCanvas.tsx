'use client';

import { useEffect, useRef } from 'react';
import { buildDots } from '@/lib/lines/buildDots';
import { buildLinePoints } from '@/lib/lines/buildLinePoints';
import { warpLine } from '@/lib/lines/warpLine';
import { drawLine } from '@/lib/lines/drawLine';
import { drawDots } from '@/lib/lines/drawDots';

export function LineCanvas() {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		let raf = 0;
		let lastDraw = 0;

		const resize = () => {
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			const w = window.innerWidth;
			const h = window.innerHeight;
			canvas.width = w * dpr;
			canvas.height = h * dpr;
			canvas.style.width = `${w}px`;
			canvas.style.height = `${h}px`;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		};
		resize();

		// Wait for layout (pin, cards) to settle, then draw
		const init = () => {
			const layout = buildDots();
			if (!layout) return;

			const W = window.innerWidth;
			const H = window.innerHeight;

			const originX = W / 2;
			const originY = layout.pinBottomY;

			const [line1, line2, line3] = buildLinePoints(layout.dots, originX, originY, W);

			const gates = layout.dots.map(
				(d) => (d.dotY - originY) / (layout.dots[layout.dots.length - 1].dotY - originY),
			);

			const startTime = performance.now();

			const draw = () => {
				raf = requestAnimationFrame(draw);

				const now = performance.now();
				if (now - lastDraw < 30) return;
				lastDraw = now;

				const scrollY = window.scrollY;
				const maxT = Math.max(
					0,
					Math.min(
						1,
						(scrollY - layout.scrollStart) / (layout.scrollEnd - layout.scrollStart),
					),
				);

				if (Math.random() < 0.05)
					console.log('DEBUG', {
						scrollY,
						maxT: maxT.toFixed(3),
						scrollStart: layout.scrollStart,
						scrollEnd: layout.scrollEnd,
					});

				// Time for the "alive" shimmer — seconds since mount
				const waveTime = (now - startTime) / 1000;

				ctx.clearRect(0, 0, W, H);

				const warped1 = warpLine(line1, W, 1.0, waveTime, gates);
				const warped2 = warpLine(line2, W, 2.3, waveTime, gates);
				const warped3 = warpLine(line3, W, 3.7, waveTime, gates);

				drawLine(ctx, warped1, maxT, scrollY, W, H);
				drawLine(ctx, warped2, maxT, scrollY, W, H);
				drawLine(ctx, warped3, maxT, scrollY, W, H);

				// Dots fade in as their t value reaches maxT
				const lastDotY = layout.dots[layout.dots.length - 1].dotY;
				const dotPoints = layout.dots.map((d) => {
					const dotT = (d.dotY - originY) / (lastDotY - originY);
					return {
						x: d.dotX,
						y: d.dotY,
						opacity: dotT <= maxT ? 1 : 0,
					};
				});

				drawDots(ctx, dotPoints, scrollY, W, H);
			};

			raf = requestAnimationFrame(draw);
		};

		const timer = setTimeout(init, 600);
		const onResize = () => resize();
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
