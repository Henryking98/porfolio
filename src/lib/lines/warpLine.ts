/**
 * add a restrained, smooth perpendicular wave to each path.
 *
 * Each point has {x, y, t} where t is the progress along the line (0→1).
 * Returns new points warped perpendicular to the line's local direction.
 *
 * canvasWidth: scales the restrained wave amplitude.
 * seed: per-line phase offset.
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
	const amplitude = Math.min(canvasWidth * 0.022, 24);
	const gateRadius = 0.035;
	const edgeRadius = 0.05;
	const smoothstep = (value: number) => {
		const t = Math.max(0, Math.min(1, value));
		return t * t * (3 - 2 * t);
	};

	return points.map((p, index) => {
		if (index === 0) return { ...p };

		let gateScale = 1;
		for (let i = 0; i < gates.length; i++) {
			const dist = Math.abs(p.t - gates[i]);
			if (dist < gateRadius) {
				gateScale = Math.min(gateScale, smoothstep(dist / gateRadius));
			}
		}

		const edgeScale = Math.min(
			smoothstep(p.t / edgeRadius),
			smoothstep((1 - p.t) / edgeRadius),
		);
		const phase = p.t * Math.PI * 2 * 2.2 + seed + time * 0.45;
		const displacement = Math.sin(phase) * amplitude * gateScale * edgeScale;
		const nx = p.nx ?? 0;
		const ny = p.ny ?? 1;

		return {
			x: p.x - ny * displacement,
			y: p.y + nx * displacement,
			t: p.t,
			nx: p.nx,
			ny: p.ny,
		};
	});
}
