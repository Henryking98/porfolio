'use client';

import { useEffect, useRef } from 'react';

type FloatState = {
	el: HTMLDivElement;
	x: number;
	y: number;
	vx: number;
	vy: number;
	scale: number;
	age: number;
	life: number;
	rotX: number;
	rotY: number;
	lastA: number;
	lastZ: number;
	respawn: null | { phase: 'out' | 'in'; start: number; fromAlpha: number };
	startX: number;
	startY: number;
	startScale: number;
	hadConverged: boolean;
};

const FIRST_START = 0.12; // progress when tile 0 leaves
const LAST_START = 0.7; // progress when last tile leaves
const DURATION = 0.25;
const SHRINK_SHIFT_UP = 20;


export function useFloatImages(
	containerRef: React.RefObject<HTMLDivElement | null>,
	progressRef: React.RefObject<number>,
) {
	const rafRef = useRef<number>(0);
	const statesRef = useRef<FloatState[]>([]);

	useEffect(() => {
		const container = containerRef.current;
		if (!container) return;

		const tiles = Array.from(container.querySelectorAll<HTMLDivElement>('.ft'));
		if (!tiles.length) return;

		statesRef.current = tiles.map((el, i) => {
			const s: FloatState = {
				el,
				x: 0,
				y: 0,
				vx: 0,
				vy: 0,
				scale: 0.7,
				age: 0,
				life: 8,
				rotX: 0,
				rotY: 0,
				lastA: -1,
				lastZ: -1,
				respawn: null,
				startX: 0,
				startY: 0,
				startScale: 0.7,
				hadConverged: false,
			};
			spawn(s);
			s.age = ((i + 0.5) / tiles.length) * s.life;
			return s;
		});

		let last = performance.now();

		const loop = (now: number) => {
			rafRef.current = requestAnimationFrame(loop);
			const dt = Math.min((now - last) / 1000, 0.05);
			last = now;

			const W = window.innerWidth;
			const H = window.innerHeight;
			const progress = progressRef.current;

			for (let i = 0; i < statesRef.current.length; i++) {
				const s = statesRef.current[i];
				const tileW = s.el.offsetWidth;
				const tileH = s.el.offsetHeight;

				// ─── per-tile stagger ───
                const denom = Math.max(1, statesRef.current.length - 1);
				const startAt = FIRST_START + (i / denom) * (LAST_START - FIRST_START);
				const localProgress = Math.max(0, Math.min(1, (progress - startAt) / DURATION));
				const tileIsConverging = localProgress > 0;

				// ─── tile left converge mode (scrolled back up) → respawn ───
				if (s.hadConverged && !tileIsConverging) {
					s.hadConverged = false;
					spawn(s);
					s.age = 0;
				}

				// ═══════════════════════════════════════════
				// FLOAT MODE
				// ═══════════════════════════════════════════
				if (!tileIsConverging) {
					s.x += s.vx * dt;
					s.y += s.vy * dt;
					s.age += dt;

					// wrap
					if (s.x < -tileW * 2) s.x = W + tileW;
					else if (s.x > W + tileW * 2) s.x = -tileW;
					if (s.y < -tileH * 2) s.y = H + tileH;
					else if (s.y > H + tileH * 2) s.y = -tileH;

					// fade envelope (fade-in 0.8s, fade-out 1.2s before life end)
					const fadeIn = Math.min(1, s.age / 0.8);
					const fadeOut = s.age > s.life - 1.2 ? Math.max(0, (s.life - s.age) / 1.2) : 1;
					let alpha = fadeIn * fadeOut;

					// respawn cycle (out → spawn → in)
					if (s.age >= s.life || s.respawn) {
						if (!s.respawn) s.respawn = { phase: 'out', start: now, fromAlpha: alpha };
						const r = s.respawn;
						if (r.phase === 'out') {
							const t = Math.min(1, (now - r.start) / 420);
							alpha = r.fromAlpha * (1 - t);
							if (t >= 1) {
								spawn(s);
								s.respawn = { phase: 'in', start: now, fromAlpha: 0 };
								s.age = 0;
							}
						} else {
							const t = Math.min(1, (now - r.start) / 720);
							alpha = t;
							if (t >= 1) s.respawn = null;
						}
					}

					// tilt: drift direction + mouse
					const speed = Math.hypot(s.vx, s.vy) || 1;
					const tiltY = -(s.vx / speed) * 8;
					const tiltX = (s.vy / speed) * 5;
					const mx = window._mouseTilt?.mx ?? W / 2;
					const my = window._mouseTilt?.my ?? H / 2;
					const cx = s.x + tileW / 2;
					const cy = s.y + tileH / 2;
					const nx = (mx - cx) / (W / 2);
					const ny = (my - cy) / (H / 2);
					s.rotY += (0.3 * tiltY + 14 * nx * 0.7 - s.rotY) * 0.06;
					s.rotX += (0.3 * tiltX + -(10 * ny * 0.7) - s.rotX) * 0.06;

					// write
					s.el.style.transform = `translate3d(${s.x}px,${s.y}px,0) scale(${s.scale.toFixed(3)}) perspective(600px) rotateY(${s.rotY.toFixed(2)}deg) rotateX(${s.rotX.toFixed(2)}deg)`;
					const a = Math.round(alpha * 1000) / 1000;
					if (s.lastA !== a) {
						s.el.style.opacity = String(a);
						s.lastA = a;
					}
					const z = Math.round(15 * s.scale + 1);
					if (s.lastZ !== z) {
						s.el.style.zIndex = String(z);
						s.lastZ = z;
					}

					continue;
				}

				// ═══════════════════════════════════════════
				// CONVERGE MODE
				// ═══════════════════════════════════════════
				if (!s.hadConverged) {
					s.startX = s.x;
					s.startY = s.y;
					s.startScale = s.scale;
					s.hadConverged = true;
				}

				const targetX = W / 2 - tileW / 2;
                const targetY = H / 2 - SHRINK_SHIFT_UP - tileH / 2;

				// const targetY = H / 2 - tileH / 2;

				const eased = localProgress * localProgress * (3 - 2 * localProgress);
				const x = s.startX + (targetX - s.startX) * eased;
				const y = s.startY + (targetY - s.startY) * eased;
				const targetScale = s.startScale * 0.08;
				const scale = s.startScale + (targetScale - s.startScale) * eased;

				// tilt toward vanishing point
				const vx = (x + tileW / 2 - W / 2) / (W / 2);
				const vy = (y + tileH / 2 - H / 2) / (H / 2);
				s.rotY += (-32 * vx * 0.4 - s.rotY) * 0.1;
				s.rotX += (22 * vy * 0.4 - s.rotX) * 0.1;

				// alpha fades to 10% at full convergence
				const alpha = 1 - eased * 0.9;

				s.el.style.transform = `translate3d(${x}px,${y}px,0) scale(${Math.max(0.01, scale).toFixed(3)}) perspective(600px) rotateY(${s.rotY.toFixed(2)}deg) rotateX(${s.rotX.toFixed(2)}deg)`;
				const a = Math.round(alpha * 1000) / 1000;
				if (s.lastA !== a) {
					s.el.style.opacity = String(a);
					s.lastA = a;
				}
				const z = Math.round(15 * scale + 1);
				if (s.lastZ !== z) {
					s.el.style.zIndex = String(z);
					s.lastZ = z;
				}
			}
		};

		rafRef.current = requestAnimationFrame(loop);
		return () => cancelAnimationFrame(rafRef.current);
	}, [containerRef, progressRef]);
}

function spawn(s: FloatState) {
	const W = window.innerWidth;
	const H = window.innerHeight;
	const TW = s.el.offsetWidth || 170;
	const TH = s.el.offsetHeight || 114;

	// ring around center (keeps text area clear)
	const MIN_RADIUS = Math.min(W, H) * 0.32;
	const MAX_RADIUS = Math.min(W, H) * 0.62;
	const angle = Math.random() * Math.PI * 2;
	const radius = MIN_RADIUS + Math.random() * (MAX_RADIUS - MIN_RADIUS);

	s.x = W / 2 + Math.cos(angle) * radius - TW / 2;
	s.y = H / 2 + Math.sin(angle) * radius - TH / 2;

	const speed = 18 + 28 * Math.random();
	const dir = Math.random() * Math.PI * 2;
	s.vx = Math.cos(dir) * speed;
	s.vy = Math.sin(dir) * speed;
	s.scale = 0.35 + 0.65 * Math.random();
	s.age = 0;
	s.life = 6 + 6 * Math.random();
}
// 'use client';

// import { useEffect, useRef } from 'react';

// export type FloatState = {
// 	el: HTMLDivElement;
// 	x: number;
// 	y: number;
// 	vx: number;
// 	vy: number;
// 	scale: number;
// 	alpha: number;
// 	age: number;
// 	life: number;
// 	rotX: number;
// 	rotY: number;
// 	lastA: number;
// 	lastZ: number;
// 	respawn: null | { phase: 'out' | 'in'; start: number; fromAlpha: number };
// 	alphaOverride?: number;
// };

// export function useFloatImages(containerRef: React.RefObject<HTMLDivElement | null>) {
// 	const rafRef = useRef<number>(0);
// 	const statesRef = useRef<FloatState[]>([]);

// 	useEffect(() => {
// 		const container = containerRef.current;
// 		if (!container) return;

// 		const tiles = Array.from(container.querySelectorAll<HTMLDivElement>('.ft'));
// 		if (!tiles.length) return;

// 		// init
// 		statesRef.current = tiles.map((el, i) => {
// 			const s: FloatState = {
// 				el,
// 				x: 0,
// 				y: 0,
// 				vx: 0,
// 				vy: 0,
// 				scale: 0.7,
// 				alpha: 0,
// 				age: 0,
// 				life: 8,
// 				rotX: 0,
// 				rotY: 0,
// 				lastA: -1,
// 				lastZ: -1,
// 				respawn: null,
// 			};
// 			spawn(s);
// 			// stagger initial ages so they don't all respawn together
// 			s.age = (i / tiles.length) * s.life;
// 			return s;
// 		});

// 		let last = performance.now();

// 		const loop = (now: number) => {
// 			rafRef.current = requestAnimationFrame(loop);
// 			const dt = Math.min((now - last) / 1000, 0.05);
// 			last = now;

// 			const W = window.innerWidth;
// 			const H = window.innerHeight;

// 			for (const s of statesRef.current) {
// 				// --- drift
// 				s.x += s.vx * dt;
// 				s.y += s.vy * dt;
// 				s.age += dt;

// 				// wrap
// 				if (s.x < -s.el.offsetWidth * 2) s.x = W + s.el.offsetWidth;
// 				else if (s.x > W + s.el.offsetWidth * 2) s.x = -s.el.offsetWidth;
// 				if (s.y < -s.el.offsetHeight * 2) s.y = H + s.el.offsetHeight;
// 				else if (s.y > H + s.el.offsetHeight * 2) s.y = -s.el.offsetHeight;

// 				// --- lifecycle fade (0.8s in, hold, 1.2s out before life end)
// 				const fadeIn = Math.min(1, s.age / 0.8);
// 				const fadeOut = s.age > s.life - 1.2 ? Math.max(0, (s.life - s.age) / 1.2) : 1;
// 				let alpha = fadeIn * fadeOut;

// 				// --- respawn when life is up
// 				if (s.age >= s.life || s.respawn) {
// 					if (!s.respawn) s.respawn = { phase: 'out', start: now, fromAlpha: alpha };
// 					const r = s.respawn;
// 					if (r.phase === 'out') {
// 						const t = Math.min(1, (now - r.start) / 420);
// 						alpha = r.fromAlpha * (1 - t);
// 						if (t >= 1) {
// 							spawn(s);
// 							s.respawn = { phase: 'in', start: now, fromAlpha: 0 };
// 							s.age = 0;
// 						}
// 					} else {
// 						const t = Math.min(1, (now - r.start) / 720);
// 						alpha = t;
// 						if (t >= 1) s.respawn = null;
// 					}
// 				}

// 				// --- drift tilt
// 				const speed = Math.hypot(s.vx, s.vy) || 1;
// 				const tiltY = -(s.vx / speed) * 8;
// 				const tiltX = (s.vy / speed) * 5;

// 				// --- mouse tilt (window-wide, subtle)
// 				const mx = window._mouseTilt?.mx ?? W / 2;
// 				const my = window._mouseTilt?.my ?? H / 2;
// 				const cx = s.x + s.el.offsetWidth / 2;
// 				const cy = s.y + s.el.offsetHeight / 2;
// 				const nx = (mx - cx) / (W / 2);
// 				const ny = (my - cy) / (H / 2);

// 				const targetRotY = 0.3 * tiltY + 14 * nx * 0.7;
// 				const targetRotX = 0.3 * tiltX + -(10 * ny * 0.7);
// 				s.rotY += (targetRotY - s.rotY) * 0.06;
// 				s.rotX += (targetRotX - s.rotX) * 0.06;

// 				// --- write to DOM (only when changed)
// 				s.el.style.transform = `translate3d(${s.x}px,${s.y}px,0) scale(${s.scale.toFixed(3)}) perspective(600px) rotateY(${s.rotY.toFixed(2)}deg) rotateX(${s.rotX.toFixed(2)}deg)`;
// 				const a = Math.round(alpha * 1000) / 1000;
// 				if (s.lastA !== a) {
// 					s.el.style.opacity = String(a);
// 					s.lastA = a;
// 				}
// 				const z = Math.round(15 * (s.scale / 1) + 1);
// 				if (s.lastZ !== z) {
// 					s.el.style.zIndex = String(z);
// 					s.lastZ = z;
// 				}
// 			}
// 		};

// 		rafRef.current = requestAnimationFrame(loop);
// 		return () => cancelAnimationFrame(rafRef.current);
// 	}, [containerRef]);
// }

// function spawn(s: FloatState) {
// 	const W = window.innerWidth;
// 	const H = window.innerHeight;
// 	const TW = s.el.offsetWidth || 170;
// 	const TH = s.el.offsetHeight || 114;

// 	const cx = W / 2;
// 	const cy = H / 2;

// 	// Distance from center
// 	const MIN_RADIUS = Math.min(W, H) * 0.24; // inner hole
// 	const MAX_RADIUS = Math.min(W, H) * 0.44; // outer edge of ring

// 	const angle = Math.random() * Math.PI * 2;
// 	const radius = MIN_RADIUS + Math.random() * (MAX_RADIUS - MIN_RADIUS);

// 	// tile position is top-left corner, so subtract half tile to center it on the point
// 	s.x = cx + Math.cos(angle) * radius - TW / 2;
// 	s.y = cy + Math.sin(angle) * radius - TH / 2;

// 	// keep drift the same

// 	const speed = 18 + 28 * Math.random();
//     // const speed = 8 + 14 * Math.random();
// 	const dir = Math.random() * Math.PI * 2;
// 	s.vx = Math.cos(dir) * speed;
// 	s.vy = Math.sin(dir) * speed;
// 	s.scale = 0.35 + 0.65 * Math.random();
// 	s.age = 0;
// 	s.life = 6 + 6 * Math.random();
// }
// function spawn(s: FloatState) {
// 	const W = window.innerWidth;
// 	const H = window.innerHeight;
// 	const TW = s.el.offsetWidth || 170;
// 	const TH = s.el.offsetHeight || 114;
// 	s.x = Math.random() * (W + TW) - TW;
// 	s.y = Math.random() * (H + TH) - TH;
// 	const speed = 18 + 28 * Math.random();
// 	const angle = Math.random() * Math.PI * 2;
// 	s.vx = Math.cos(angle) * speed;
// 	s.vy = Math.sin(angle) * speed;
// 	s.scale = 0.35 + 0.65 * Math.random();
// 	s.age = 0;
// 	s.life = 6 + 6 * Math.random();
// }
