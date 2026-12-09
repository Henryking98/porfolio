'use client';

import { useEffect, useRef } from 'react';

type Pt = { x: number; y: number; t: number };
type LineState = {
	card: HTMLElement;
	points: Pt[];
	startedAt: number;
	revealed: boolean;
};

const LINE_COLOR = 'rgba(48,54,64,1)';
const LINE_WIDTH = 1;
const LINE_DURATION = 900; // ms for one line to fully draw
const CARD_STAGGER = 260; // ms between cards starting

export function useProjectLines(
	canvasRef: React.RefObject<HTMLCanvasElement | null>,
	gridRef: React.RefObject<HTMLDivElement | null>,
	originRef: React.RefObject<HTMLElement | null>,
) {
	const rafRef = useRef(0);
	const linesRef = useRef<LineState[]>([]);
	const startRef = useRef(0);
	const sizeRef = useRef({ w: 0, h: 0, dpr: 1 });

	useEffect(() => {
		const canvas = canvasRef.current;
		const grid = gridRef.current;
		const origin = originRef.current;
		if (!canvas || !grid || !origin) return;

		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		// size canvas to viewport with DPR
		const resize = () => {
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			const w = window.innerWidth;
			const h = window.innerHeight;
			canvas.width = w * dpr;
			canvas.height = h * dpr;
			canvas.style.width = `${w}px`;
			canvas.style.height = `${h}px`;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			sizeRef.current = { w, h, dpr };
		};
		resize();

		// hide cards initially
		const cards = Array.from(grid.querySelectorAll<HTMLElement>('.project-card'));
		for (const c of cards) {
			c.style.opacity = '0';
			c.style.transition = 'none';
		}

		// build per-card line state
		linesRef.current = cards.map((card, i) => ({
			card,
			points: [],
			startedAt: i * CARD_STAGGER,
			revealed: false,
		}));

		startRef.current = performance.now();

		const drawSegment = (points: Pt[], time: number) => {
			ctx.save();
			ctx.strokeStyle = LINE_COLOR;
			ctx.lineWidth = LINE_WIDTH;
			ctx.lineCap = 'round';
			ctx.lineJoin = 'round';
			ctx.beginPath();

			let drawing = false;
			for (let i = 0; i < points.length; i++) {
				const p = points[i];
				if (p.t > time) break;
				if (drawing) ctx.lineTo(p.x, p.y);
				else {
					ctx.moveTo(p.x, p.y);
					drawing = true;
				}
			}
			if (drawing) ctx.stroke();
			ctx.restore();
		};

		const loop = () => {
			rafRef.current = requestAnimationFrame(loop);
			const { w, h } = sizeRef.current;

			ctx.clearRect(0, 0, w, h);

			// origin: bottom of the logo — recompute per frame (pin moves it)
			const oRect = origin.getBoundingClientRect();
			const ox = oRect.left + oRect.width / 2;
			const oy = oRect.top + oRect.height / 2;

			const elapsed = performance.now() - startRef.current;

			for (const line of linesRef.current) {
				// Recompute the path from origin → card center every frame,
				// because the cards scroll and origin may shift.
				const cRect = line.card.getBoundingClientRect();
				const cx = cRect.left + cRect.width / 2;
				const cy = cRect.top + cRect.height / 2;

				// Skip if the card is completely outside the viewport
				if (cRect.bottom < -50 || cRect.top > h + 50) {
					line.revealed = false;
					line.card.style.opacity = '0';
					continue;
				}

				const localTime = elapsed - line.startedAt;
				if (localTime <= 0) {
					line.card.style.opacity = '0';
					continue;
				}

				// Build a slightly curved path (quadratic bow), so lines feel alive
				const midX = (ox + cx) / 2;
				const midY = (oy + cy) / 2 - 40; // lift the bow upward
				const steps = 48;
				const pts: Pt[] = [];
				for (let s = 0; s <= steps; s++) {
					const u = s / steps;
					// quadratic bezier
					const x = (1 - u) * (1 - u) * ox + 2 * (1 - u) * u * midX + u * u * cx;
					const y = (1 - u) * (1 - u) * oy + 2 * (1 - u) * u * midY + u * u * cy;
					pts.push({ x, y, t: u * LINE_DURATION });
				}

				drawSegment(pts, localTime);

				// after the line finishes, fade the card in
				if (!line.revealed && localTime >= LINE_DURATION) {
					line.revealed = true;
					line.card.style.transition = 'opacity 0.5s ease';
					line.card.style.opacity = '1';
				}
			}
		};

		rafRef.current = requestAnimationFrame(loop);

		const onResize = () => {
			resize();
			// reset the start so lines redraw at the new size
			startRef.current = performance.now();
			for (const line of linesRef.current) {
				line.revealed = false;
				line.card.style.opacity = '0';
				line.card.style.transition = 'none';
			}
		};
		window.addEventListener('resize', onResize);

		return () => {
			cancelAnimationFrame(rafRef.current);
			window.removeEventListener('resize', onResize);
		};
	}, [canvasRef, gridRef, originRef]);
}
