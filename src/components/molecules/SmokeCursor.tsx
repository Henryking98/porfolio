'use client';

import { useEffect, useRef } from 'react';
import { CURSOR_MOVE_EVENT, type CursorPosition } from './cursorEvents';

export function SmokeCursor() {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;

		if (window.matchMedia('(pointer: coarse)').matches) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		let destroyed = false;
		let initialized = false;
		let hasEntered = false;
		let removeMove: (() => void) | null = null;

		(async () => {
			try {
				const mod = await import('webgl-fluid-custom');
				if (destroyed) return;

				// Factory call — Gt is a function, not a class. No `new`.
				mod.default(canvas, {
					IMMEDIATE: false,
					TRIGGER: 'hover',
					SIM_RESOLUTION: 128,
					DYE_RESOLUTION: 1024,
					DENSITY_DISSIPATION: 4.5, // ← was 1 — fades fast
					VELOCITY_DISSIPATION: 2.0, // ← was 0.2 — motion dies down
					PRESSURE: 0.8,
					CURL: 2, // ← was 30 — calm swirl
					SPLAT_RADIUS: 0.12, // ← was 0.25 — small wisps
					SPLAT_FORCE: 6000,
					SHADING: false, // ← flat wisps
					COLORFUL: false, // ← was true — no random colors
					UNIQUE_COLOR: true, // ← was false — use COLOR
					COLOR: { r: 0.96, g: 0.96, b: 0.94 }, // ← warm white (0-1)
					COLOR_UPDATE_SPEED: 10,
					PAUSED: false,
					BACK_COLOR: { r: 0, g: 0, b: 0 },
					TRANSPARENT: true, // ← default — canvas is transparent
					BLOOM: false, // ← no glow
					SUNRAYS: false,
					GUI: false, // ← was true — KILLS THE SIDE PANEL
				});
				initialized = true;

				const handleMove = (event: Event) => {
					if (destroyed || !initialized) return;
					const { x, y } = (event as CustomEvent<CursorPosition>).detail;

					if (!hasEntered) {
						canvas.dispatchEvent(
							new MouseEvent('mouseenter', { clientX: x, clientY: y }),
						);
						hasEntered = true;
					}

					canvas.dispatchEvent(
						new MouseEvent('mousemove', {
							bubbles: true,
							clientX: x,
							clientY: y,
						}),
					);
				};

				window.addEventListener(CURSOR_MOVE_EVENT, handleMove);
				removeMove = () => window.removeEventListener(CURSOR_MOVE_EVENT, handleMove);
			} catch (err) {
				console.error('[SmokeCursor] failed to load webgl-fluid-custom:', err);
			}
		})();

		return () => {
			destroyed = true;
			if (removeMove) removeMove();
		};
	}, []);

	return (
		<canvas
			ref={canvasRef}
			className="pointer-events-none fixed inset-0 z-[-1] h-full w-full mix-blend-screen"
			aria-hidden="true"
		/>
	);
}

// 'use client';

// import { useEffect, useRef } from 'react';

// export function SmokeCursor() {
// 	const canvasRef = useRef<HTMLCanvasElement>(null);

// 	useEffect(() => {
// 		const canvas = canvasRef.current;
// 		if (!canvas) return;

// 		// Skip on mobile / reduced motion
// 		if (window.matchMedia('(pointer: coarse)').matches) return;
// 		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

// 		let destroyed = false;
// 		let sim: any = null;

// 		(async () => {
// 			const { default: WebGLFluid } = await import('webgl-fluid');

// 			if (destroyed) return;

// 			sim = WebGLFluid(canvas, {
// 				SIM_RESOLUTION: 128,
// 				DYE_RESOLUTION: 768,
// 				DENSITY_DISSIPATION: 3.6,
// 				VELOCITY_DISSIPATION: 0.6,
// 				PRESSURE: 0.5,
// 				CURL: 2,
// 				SPLAT_RADIUS: 0.16,
// 				COLOR_PALETTE: ['#00de51'],
// 				BACK_COLOR: '#000000',
// 				TRANSPARENT: true,
// 				BLOOM: false,
// 				SUNRAYS: false,
// 			});

// 			const handleMove = (e: MouseEvent) => {
// 				if (destroyed) return;
// 				const rect = canvas.getBoundingClientRect();
// 				const x = (e.clientX - rect.left) / rect.width;
// 				const y = 1 - (e.clientY - rect.top) / rect.height;
// 				sim.splat(x, y, 0.16, [0, 0.87, 0.32]); // green
// 			};

// 			canvas.addEventListener('mousemove', handleMove);
// 			canvas._cleanup = () => canvas.removeEventListener('mousemove', handleMove);
// 		})();

// 		return () => {
// 			destroyed = true;
// 			if (sim?.destroy) sim.destroy();
// 			if (canvas._cleanup) canvas._cleanup();
// 		};
// 	}, []);

// 	return (
// 		<canvas
// 			ref={canvasRef}
// 			className="pointer-events-none fixed inset-0 z-[-1] size-full opacity-30"
// 			aria-hidden="true"
// 		/>
// 	);
// }
