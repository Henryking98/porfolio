'use client';

import { useFlagwave } from '@/hooks/useFlagwave';

export function CardWaveCanvas() {
	const { canvasRef } = useFlagwave();

	return (
		<canvas
			ref={canvasRef}
			id="shared-card-wave-canvas"
			className="pointer-events-none fixed inset-0 z-11 h-svh w-screen"
			style={{ width: '100vw', height: '100svh' }}
			aria-hidden
		/>
	);
}
