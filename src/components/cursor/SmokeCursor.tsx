'use client';

import { useEffect, useRef } from 'react';
import { CURSOR_MOVE_EVENT, type CursorPosition } from './cursor-events';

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

				mod.default(canvas, {
					IMMEDIATE: false,
					TRIGGER: 'hover',
					SIM_RESOLUTION: 128,
					DYE_RESOLUTION: 768, 
					DENSITY_DISSIPATION: 3.6,
					VELOCITY_DISSIPATION: 0.7,
					PRESSURE: 0.5,
					CURL: 2,
					SPLAT_RADIUS: 0.16,
					SPLAT_FORCE: 6000,
					SHADING: false,
					COLORFUL: false,
					UNIQUE_COLOR: true,
					COLOR: { r: 1, g: 1, b: 1 }, 
					COLOR_UPDATE_SPEED: 10,
					PAUSED: false,
					BACK_COLOR: { r: 0, g: 0, b: 0 },
					TRANSPARENT: true,
					BLOOM: false,
					SUNRAYS: false,
					GUI: false,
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
			className="pointer-events-none fixed inset-0 z-999 h-full w-full mix-blend-screen opacity-90"
			aria-hidden="true"
		/>
	);
}
