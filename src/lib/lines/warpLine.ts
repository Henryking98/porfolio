/**
 * 9b — warp points with a perpendicular sine wave.
 * Port of the reference's eG().
 *
 * Each point has {x, y, t} where t is the progress along the line (0→1).
 * Returns new points with {x, y, t} warped by a sine wave perpendicular
 * to the line's local direction.
 *
 * canvasWidth: used to scale the amplitude (reference: 0.022 * ed).
 * seed: per-line phase offset (reference: 1, 2.3, 3.7).
 * time: slow drift — pass 0 for static, or an incrementing value for shimmer.
 * gates: array of t values where the warp should be suppressed (at dots).
 */
export type WarpPoint = { x: number; y: number; t: number; nx?: number; ny?: number };

export function warpLine(
	points: WarpPoint[],
	canvasWidth: number,
	seed: number,
	time: number,
	gates: number[] = [],
): WarpPoint[] {
	const amplitude = 0.022 * canvasWidth;
	const phaseOffset = 0.5 * time + 2.1 * seed;

	return points.map((p, index) => {
		if (index === 0) return { ...p };

		// Suppress warp near gates (so the line goes straight into the dot)
		let gateScale = 1;
		for (let i = 0; i < gates.length; i++) {
			const dist = Math.abs(p.t - gates[i]);
			if (dist < 0.03) {
				gateScale = Math.min(gateScale, dist / 0.03);
			}
		}

		const n = p.t * Math.PI * 32 + phaseOffset;
		const primary = Math.cos(n) * amplitude * gateScale;
		const secondary = Math.sin(n) * amplitude * 0.35 * gateScale;

		// Normal vector perpendicular to line direction at this point
		const nx = p.nx ?? 0;
		const ny = p.ny ?? 0;
		const perpX = -ny;
		const perpY = nx;

		return {
			x: p.x + nx * primary + perpX * secondary,
			y: p.y + ny * primary + perpY * secondary,
			t: p.t,
			nx: p.nx,
			ny: p.ny,
		};
	});
}
