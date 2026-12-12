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
			const revealY = currentLayout.origin.y + scrollSinceRelease + easedLead;
			const maxT = Math.max(
				0,
				Math.min(1, (revealY - currentLayout.origin.y) / totalDistance),
			);
			const gates = currentLayout.dots.map(
				(dot) => (dot.dotY - currentLayout.origin.y) / totalDistance,
			);
			const waveTime = (now - startTime) / 1000;

			// Cap fade-in: appears only after user scrolls a bit past pin release.
			// ramps 0 → 1 over the first 20% of the reveal.
			const CAP_FADE_START = 0.0025;
			const CAP_FADE_END = 0.05;
			const capOpacity = Math.max(
				0,
				Math.min(1, (maxT - CAP_FADE_START) / (CAP_FADE_END - CAP_FADE_START)),
			);

			ctx.clearRect(0, 0, W, H);

			// Warp each line once, then use the SAME warped array for both drawing
			// and the cap position — guarantees the cap sits exactly at the tip.
			const warpedLines: ReturnType<typeof warpLine>[] = [];
			for (let i = 0; i < currentLines.length; i++) {
				const warped = warpLine(currentLines[i], W, lineSeeds[i], waveTime, gates);
				warpedLines.push(warped);
				drawLine(ctx, warped, maxT, scrollX, scrollY, W, H);
			}

			// Leading-edge caps — same color family as the line, faded in.
			if (capOpacity > 0 && maxT > 0 && maxT < 1) {
				for (let i = 0; i < warpedLines.length; i++) {
					const warped = warpedLines[i];

					// Find the exact tip on the WARPED line (the line the user sees)
					let tipPrev = warped[0];
					let tipNext = warped[0];
					for (let p = 1; p < warped.length; p++) {
						if (warped[p].t > maxT) {
							tipPrev = warped[p - 1];
							tipNext = warped[p];
							break;
						}
						tipPrev = warped[p];
						tipNext = warped[p];
					}
					// Interpolate the exact tip position at t = maxT
					const span = tipNext.t - tipPrev.t;
					const ratio = span > 0 ? (maxT - tipPrev.t) / span : 0;
					const tipX = tipPrev.x + (tipNext.x - tipPrev.x) * ratio;
					const tipY = tipPrev.y + (tipNext.y - tipPrev.y) * ratio;

					const vx = tipX - scrollX;
					const vy = tipY - scrollY;

					// Soft halo — same hue as line, very low opacity
					ctx.save();
					ctx.fillStyle = 'rgba(74, 85, 96, 0.35)';
					ctx.globalAlpha = capOpacity;
					ctx.beginPath();
					ctx.arc(vx, vy, 5, 0, 2 * Math.PI);
					ctx.fill();
					ctx.restore();

					// Core dot — same color as line, slightly brighter
					ctx.save();
					ctx.fillStyle = 'rgba(120, 140, 165, 1)';
					ctx.globalAlpha = capOpacity;
					ctx.beginPath();
					ctx.arc(vx, vy, 2.5, 0, 2 * Math.PI);
					ctx.fill();
					ctx.restore();
				}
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

			// ── Card image fade-in driven by line progress ──
			// When the line reaches a dot, fade that card's image in.
			// When the line retreats behind the dot, fade the image back out.
			for (let i = 0; i < currentLayout.dots.length; i++) {
				const dot = currentLayout.dots[i];
				const dotT = (dot.dotY - currentLayout.origin.y) / totalDistance;
				const img = dot.el.querySelector<HTMLImageElement>('.card-image');
				if (!img) continue;

				if (maxT >= dotT) {
					// Line has reached this dot → reveal image
					if (img.style.opacity !== '1') {
						img.style.opacity = '1';
					}
				} else if (maxT < dotT - 0.02) {
					// Line has moved back below this dot → hide image
					if (img.style.opacity !== '0') {
						img.style.opacity = '0';
					}
				}
				// Between (dotT - 0.02) and dotT: keep current state (hysteresis)
			}
		};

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
// 'use client';

// import { useEffect, useRef } from 'react';
// import { buildDots } from '@/lib/lines/buildDots';
// import { buildLinePoints } from '@/lib/lines/buildLinePoints';
// import { warpLine } from '@/lib/lines/warpLine';
// import { drawLine } from '@/lib/lines/drawLine';
// import { drawDots } from '@/lib/lines/drawDots';

// const lineSeeds = [1.0, 2.3, 3.7] as const;

// export function LineCanvas() {
// 	const canvasRef = useRef<HTMLCanvasElement>(null);

// 	useEffect(() => {
// 		const canvas = canvasRef.current;
// 		if (!canvas) return;
// 		const ctx = canvas.getContext('2d');
// 		if (!ctx) return;

// 		let raf = 0;
// 		let layout: ReturnType<typeof buildDots> = null;
// 		let lines: ReturnType<typeof buildLinePoints> | null = null;
// 		const startTime = performance.now();

// 		const measure = () => {
// 			const dpr = Math.min(window.devicePixelRatio || 1, 2);
// 			const w = window.innerWidth;
// 			const h = window.innerHeight;
// 			canvas.width = w * dpr;
// 			canvas.height = h * dpr;
// 			canvas.style.width = `${w}px`;
// 			canvas.style.height = `${h}px`;
// 			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

// 			layout = buildDots();
// 			lines = layout
// 				? buildLinePoints(
// 						layout.dots,
// 						layout.origin.x,
// 						layout.origin.y,
// 						w,
// 						window.scrollX,
// 						layout.origin.y,
// 						layout.scrollEnd,
// 					)
// 				: null;
// 		};

// 		const draw = () => {
// 			raf = requestAnimationFrame(draw);

// 			const currentLayout = layout;
// 			const currentLines = lines;
// 			if (!currentLayout || !currentLines) return;

// 			const now = performance.now();
// 			const W = window.innerWidth;
// 			const H = window.innerHeight;
// 			const scrollX = window.scrollX;
// 			const scrollY = window.scrollY;
// 			const totalDistance = Math.max(1, currentLayout.scrollEnd - currentLayout.origin.y);
// 			const scrollSinceRelease = Math.max(0, scrollY - currentLayout.scrollStart);
// 			const leadDistance = Math.max(1, H * 0.45);
// 			const leadProgress = Math.min(1, scrollSinceRelease / leadDistance);
// 			const easedLead = leadDistance * leadProgress * leadProgress * (3 - 2 * leadProgress);
// 			const revealY = currentLayout.origin.y + scrollSinceRelease + easedLead;
// 			const maxT = Math.max(
// 				0,
// 				Math.min(1, (revealY - currentLayout.origin.y) / totalDistance),
// 			);
// 			const gates = currentLayout.dots.map(
// 				(dot) => (dot.dotY - currentLayout.origin.y) / totalDistance,
// 			);
// 			const waveTime = (now - startTime) / 1000;

// 			// Cap fade-in: appears only after user scrolls a bit past pin release.
// 			// ramps 0 → 1 over the first 20% of the reveal.
// 			const CAP_FADE_START = 0.0025;
// 			const CAP_FADE_END = 0.05;
// 			const capOpacity = Math.max(
// 				0,
// 				Math.min(1, (maxT - CAP_FADE_START) / (CAP_FADE_END - CAP_FADE_START)),
// 			);

// 			ctx.clearRect(0, 0, W, H);

// 			// Warp each line once, then use the SAME warped array for both drawing
// 			// and the cap position — guarantees the cap sits exactly at the tip.
// 			const warpedLines: ReturnType<typeof warpLine>[] = [];
// 			for (let i = 0; i < currentLines.length; i++) {
// 				const warped = warpLine(currentLines[i], W, lineSeeds[i], waveTime, gates);
// 				warpedLines.push(warped);
// 				drawLine(ctx, warped, maxT, scrollX, scrollY, W, H);
// 			}

// 			// Leading-edge caps — same color family as the line, faded in.
// 			if (capOpacity > 0 && maxT > 0 && maxT < 1) {
// 				for (let i = 0; i < warpedLines.length; i++) {
// 					const warped = warpedLines[i];

// 					// Find the exact tip on the WARPED line (the line the user sees)
// 					let tipPrev = warped[0];
// 					let tipNext = warped[0];
// 					for (let p = 1; p < warped.length; p++) {
// 						if (warped[p].t > maxT) {
// 							tipPrev = warped[p - 1];
// 							tipNext = warped[p];
// 							break;
// 						}
// 						tipPrev = warped[p];
// 						tipNext = warped[p];
// 					}

// 					// Interpolate the exact tip position at t = maxT
// 					const span = tipNext.t - tipPrev.t;
// 					const ratio = span > 0 ? (maxT - tipPrev.t) / span : 0;
// 					const tipX = tipPrev.x + (tipNext.x - tipPrev.x) * ratio;
// 					const tipY = tipPrev.y + (tipNext.y - tipPrev.y) * ratio;

// 					const vx = tipX - scrollX;
// 					const vy = tipY - scrollY;

// 					// Soft halo — same hue as line, very low opacity
// 					ctx.save();
// 					ctx.fillStyle = 'rgba(74, 85, 96, 0.35)';
// 					ctx.globalAlpha = capOpacity;
// 					ctx.beginPath();
// 					ctx.arc(vx, vy, 5, 0, 2 * Math.PI);
// 					ctx.fill();
// 					ctx.restore();

// 					// Core dot — same color as line, slightly brighter
// 					ctx.save();
// 					ctx.fillStyle = 'rgba(120, 140, 165, 1)';
// 					ctx.globalAlpha = capOpacity;
// 					ctx.beginPath();
// 					ctx.arc(vx, vy, 2.5, 0, 2 * Math.PI);
// 					ctx.fill();
// 					ctx.restore();
// 				}
// 			}

// 			const dotPoints = currentLayout.dots.map((dot) => {
// 				const dotT = (dot.dotY - currentLayout.origin.y) / totalDistance;
// 				return {
// 					x: dot.dotX,
// 					y: dot.dotY,
// 					opacity: dotT <= maxT ? 1 : 0,
// 				};
// 			});

// 			drawDots(ctx, dotPoints, scrollX, scrollY, W, H);
// 		};

// 		const init = () => {
// 			measure();
// 			raf = requestAnimationFrame(draw);
// 		};
// 		const timer = setTimeout(init, 600);
// 		const onResize = () => measure();
// 		window.addEventListener('resize', onResize);

// 		return () => {
// 			clearTimeout(timer);
// 			window.removeEventListener('resize', onResize);
// 			cancelAnimationFrame(raf);
// 		};
// 	}, []);

// 	return (
// 		<canvas
// 			ref={canvasRef}
// 			id="line-canvas"
// 			className="pointer-events-none fixed inset-0 z-12"
// 			aria-hidden
// 		/>
// 	);
// }
