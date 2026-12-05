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
