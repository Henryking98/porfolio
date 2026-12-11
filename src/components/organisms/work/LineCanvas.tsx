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

			const originX = layout.origin.x;
			const originY = layout.origin.y;

			const [line1, line2, line3] = buildLinePoints(
				layout.dots,
				originX,
				originY,
				W,
				window.scrollX,
			);
			const lines = [line1, line2, line3];
			const lastDotY = layout.dots[layout.dots.length - 1].dotY;

			const startTime = performance.now();

			const draw = () => {
				raf = requestAnimationFrame(draw);

				const now = performance.now();
				if (now - lastDraw < 30) return;
				lastDraw = now;

				const scrollY = window.scrollY;
				const scrollX = window.scrollX;
				const logoRect = layout.origin.el.getBoundingClientRect();
				const sharedOrigin = {
					x: logoRect.left + logoRect.width / 2 + scrollX,
					y: logoRect.top + 180 + scrollY,
				};
				const totalDistance = Math.max(1, lastDotY - sharedOrigin.y);
				const gates = layout.dots.map((d) => (d.dotY - sharedOrigin.y) / totalDistance);

				for (const line of lines) {
					let previousY = sharedOrigin.y;
					for (let i = 0; i < line.length; i++) {
						const point = line[i];
						if (i === 0) {
							point.x = sharedOrigin.x;
							point.y = sharedOrigin.y;
						} else if (i % 2 === 1) {
							point.y = previousY + (line[i + 1].y - previousY) * 0.5;
						} else {
							previousY = point.y;
						}
						point.t = (point.y - sharedOrigin.y) / totalDistance;
					}

					for (let i = 0; i < line.length; i++) {
						const previous = line[i - 1] ?? line[i];
						const next = line[i + 1] ?? line[i];
						const dx = next.x - previous.x;
						const dy = next.y - previous.y;
						const length = Math.hypot(dx, dy) || 1;
						line[i].nx = dx / length;
						line[i].ny = dy / length;
					}
				}

				const maxT = Math.max(
					0,
					Math.min(
						1,
						(scrollY - layout.scrollStart) / (layout.scrollEnd - layout.scrollStart),
					),
				);

				// Time for the "alive" shimmer — seconds since mount
				const waveTime = (now - startTime) / 1000;

				ctx.clearRect(0, 0, W, H);

				const warped1 = warpLine(line1, W, 1.0, waveTime, gates);
				const warped2 = warpLine(line2, W, 2.3, waveTime, gates);
				const warped3 = warpLine(line3, W, 3.7, waveTime, gates);

				drawLine(ctx, warped1, maxT, scrollX, scrollY, W, H);
				drawLine(ctx, warped2, maxT, scrollX, scrollY, W, H);
				drawLine(ctx, warped3, maxT, scrollX, scrollY, W, H);

				// Dots fade in as their t value reaches maxT
				const dotPoints = layout.dots.map((d) => {
					const dotT = (d.dotY - sharedOrigin.y) / totalDistance;
					return {
						x: d.dotX,
						y: d.dotY,
						opacity: dotT <= maxT ? 1 : 0,
					};
				});

				drawDots(ctx, dotPoints, scrollX, scrollY, W, H);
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
