'use client';

import { useEffect, useRef } from 'react';
import { buildDots } from '@/lib/lines/buildDots';
import { buildLinePoints } from '@/lib/lines/buildLinePoints';
import { warpLine } from '@/lib/lines/warpLine';
import { drawLine } from '@/lib/lines/drawLine';
import { drawDots } from '@/lib/lines/drawDots';
import { getCardWave } from '@/lib/flagwave/cardWaveRegistry';

const lineSeeds = [1.0, 2.3, 3.7] as const;

export function LineCanvas() {
	const lineCanvasRef = useRef<HTMLCanvasElement>(null);
	const dotCanvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const lineCanvas = lineCanvasRef.current;
		const dotCanvas = dotCanvasRef.current;
		if (!lineCanvas || !dotCanvas) return;
		const ctx = lineCanvas.getContext('2d');
		const dotCtx = dotCanvas.getContext('2d');
		if (!ctx || !dotCtx) return;

		let raf = 0;
		let layout: ReturnType<typeof buildDots> = null;
		let lines: ReturnType<typeof buildLinePoints> | null = null;
		const startTime = performance.now();

		const measure = () => {
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			const w = window.innerWidth;
			const h = window.innerHeight;

			// Size both canvases
			for (const [c, cctx] of [
				[lineCanvas, ctx],
				[dotCanvas, dotCtx],
			] as const) {
				c.width = w * dpr;
				c.height = h * dpr;
				c.style.width = `${w}px`;
				c.style.height = `${h}px`;
				cctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			}

			layout = buildDots();
			lines = layout
				? buildLinePoints(
						layout.dots,
						layout.origin.x,
						layout.origin.y,
						w,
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
			const leadDistance = Math.max(1, H * 0.0);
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

			const CAP_FADE_START = 0.0025;
			const CAP_FADE_END = 0.05;
			const capOpacity = Math.max(
				0,
				Math.min(1, (maxT - CAP_FADE_START) / (CAP_FADE_END - CAP_FADE_START)),
			);

			// ── LINE CANVAS (z-5, behind cards) ──
			ctx.clearRect(0, 0, W, H);

			const warpedLines: ReturnType<typeof warpLine>[] = [];
			for (let i = 0; i < currentLines.length; i++) {
				const warped = warpLine(currentLines[i], W, lineSeeds[i], waveTime, gates);
				warpedLines.push(warped);
				drawLine(ctx, warped, maxT, scrollX, scrollY, W, H);
			}

			if (capOpacity > 0 && maxT > 0 && maxT < 1) {
				for (let i = 0; i < warpedLines.length; i++) {
					const warped = warpedLines[i];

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

					const span = tipNext.t - tipPrev.t;
					const ratio = span > 0 ? (maxT - tipPrev.t) / span : 0;
					const tipX = tipPrev.x + (tipNext.x - tipPrev.x) * ratio;
					const tipY = tipPrev.y + (tipNext.y - tipPrev.y) * ratio;

					const vx = tipX - scrollX;
					const vy = tipY - scrollY;

					ctx.save();
					ctx.fillStyle = 'rgba(74, 85, 96, 0.35)';
					ctx.globalAlpha = capOpacity;
					ctx.beginPath();
					ctx.arc(vx, vy, 5, 0, 2 * Math.PI);
					ctx.fill();
					ctx.restore();

					ctx.save();
					ctx.fillStyle = 'rgba(120, 140, 165, 1)';
					ctx.globalAlpha = capOpacity;
					ctx.beginPath();
					ctx.arc(vx, vy, 2.5, 0, 2 * Math.PI);
					ctx.fill();
					ctx.restore();
				}
			}

			// ── DOT CANVAS (z-13, on top of cards) ──
			dotCtx.clearRect(0, 0, W, H);

			const dotPoints = currentLayout.dots.map((dot) => {
				const rect = dot.el.getBoundingClientRect();
				const isInViewport = rect.bottom > 0 && rect.top < H;
				return {
					x: dot.dotX,
					y: dot.dotY,
					opacity: isInViewport ? 1 : 0,
				};
			});

			drawDots(dotCtx, dotPoints, scrollX, scrollY, W, H);

			// ── Line-driven WebGL card reveal ──
			for (let i = 0; i < currentLayout.dots.length; i++) {
				const dot = currentLayout.dots[i];
				const dotT = (dot.dotY - currentLayout.origin.y) / totalDistance;
				const cw = getCardWave(dot.el);
				if (!cw) continue;

				const shouldReveal = maxT >= dotT;
				if (cw.revealed !== shouldReveal) {
					cw.setRevealed(shouldReveal);
				}
				// Toggle the class on the card element so the card's text
				// (.card-info) reveals at the same time as the image (CardWave).
				if (dot.el.classList.contains('is-revealed') !== shouldReveal) {
					dot.el.classList.toggle('is-revealed', shouldReveal);
				}
			}
		};

		const init = () => {
			measure();
			raf = requestAnimationFrame(draw);
		};
		const timer = setTimeout(init, 600);

		// Debounce resize — wait until resize settles, then re-measure
		// and scroll the user back to the pin release so the reveal replays.
		let resizeTimer: ReturnType<typeof setTimeout> | null = null;
		const onResize = () => {
			if (resizeTimer) clearTimeout(resizeTimer);
			resizeTimer = setTimeout(() => {
				measure();
				if (layout) {
					const lenis = (
						window as unknown as {
							lenis?: {
								scrollTo: (
									y: number,
									opts?: { immediate?: boolean; duration?: number },
								) => void;
							};
						}
					).lenis;
					// Scroll all the way to the top — full replay from the intro
					if (lenis?.scrollTo) {
						lenis.scrollTo(0, { duration: 1.4 });
					} else {
						window.scrollTo({ top: 0, behavior: 'smooth' });
					}
				}
				resizeTimer = null;
			}, 150);
		};
		window.addEventListener('resize', onResize);

		return () => {
			clearTimeout(timer);
			if (resizeTimer) clearTimeout(resizeTimer);
			window.removeEventListener('resize', onResize);
			cancelAnimationFrame(raf);
		};
	}, []);

	return (
		<>
			{/* Line canvas — behind cards */}
			<canvas
				ref={lineCanvasRef}
				id="line-canvas"
				className="pointer-events-none fixed inset-0 z-5"
				aria-hidden
			/>
			{/* Dot canvas — on top of cards */}
			<canvas
				ref={dotCanvasRef}
				id="dot-canvas"
				className="pointer-events-none fixed inset-0 z-13"
				aria-hidden
			/>
		</>
	);
}
