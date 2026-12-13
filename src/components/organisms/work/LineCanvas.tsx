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

			const CAP_FADE_START = 0.0025;
			const CAP_FADE_END = 0.05;
			const capOpacity = Math.max(
				0,
				Math.min(1, (maxT - CAP_FADE_START) / (CAP_FADE_END - CAP_FADE_START)),
			);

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

			// Dots appear when their card enters the viewport (not tied to line progress)
			const dotPoints = currentLayout.dots.map((dot) => {
				const rect = dot.el.getBoundingClientRect();
				const isInViewport = rect.bottom > 0 && rect.top < H;
				return {
					x: dot.dotX,
					y: dot.dotY,
					opacity: isInViewport ? 1 : 0,
				};
			});

			drawDots(ctx, dotPoints, scrollX, scrollY, W, H);

			// ── Card image fade-in driven by line progress ──
			// ── Line-driven WebGL card reveal ──
			// When the line reaches a card's dot, tell that card's WebGL mesh
			// to fade its alpha to 1. When the line retreats, fade back to 0.
			for (let i = 0; i < currentLayout.dots.length; i++) {
				const dot = currentLayout.dots[i];
				const dotT = (dot.dotY - currentLayout.origin.y) / totalDistance;
				const cw = getCardWave(dot.el);
				if (!cw) continue;

				const shouldReveal = maxT >= dotT;
				if (cw.revealed !== shouldReveal) {
					cw.setRevealed(shouldReveal);
				}
			}
			// for (let i = 0; i < currentLayout.dots.length; i++) {
			// 	const dot = currentLayout.dots[i];
			// 	const dotT = (dot.dotY - currentLayout.origin.y) / totalDistance;
			// 	const wrapper = dot.el.querySelector<HTMLElement>('.card-image-wrap');
			// 	if (!wrapper) continue;

			// 	if (maxT >= dotT) {
			// 		if (!wrapper.classList.contains('is-revealed')) {
			// 			wrapper.classList.add('is-revealed');
			// 		}
			// 	} else if (maxT < dotT - 0.02) {
			// 		if (wrapper.classList.contains('is-revealed')) {
			// 			wrapper.classList.remove('is-revealed');
			// 		}
			// 	}
			// }
			// for (let i = 0; i < currentLayout.dots.length; i++) {
			// 	const dot = currentLayout.dots[i];
			// 	const dotT = (dot.dotY - currentLayout.origin.y) / totalDistance;
			// 	const wrapper = dot.el.querySelector<HTMLElement>('.card-image');
			// 	if (!wrapper) continue;

			// 	if (maxT >= dotT) {
			// 		if (wrapper.style.opacity !== '1') {
			// 			wrapper.style.opacity = '1';
			// 		}
			// 	} else if (maxT < dotT - 0.02) {
			// 		if (wrapper.style.opacity !== '0') {
			// 			wrapper.style.opacity = '0';
			// 		}
			// 	}
			// }
		};;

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
