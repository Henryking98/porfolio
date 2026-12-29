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

const WAVE_CYCLES_PER_GATE_SPACING = 0.26;
const GATE_RADIUS_PER_SPACING = 0.296;
const EDGE_RADIUS_PER_SPACING = 0.423;

export function warpLine(
	points: WarpPoint[],
	canvasWidth: number,
	seed: number,
	time: number,
	gates: number[] = [],
): WarpPoint[] {
	// Amplitude is a fraction of the canvas width — 24px at 1536 (the 100%
	// design width) — so it scales proportionally with the fluid root.
	const amplitude = canvasWidth * 0.015625;
	const startY = points[0]?.y ?? 0;
	const endY = points[points.length - 1]?.y ?? startY;
	const pathDistance = Math.max(1, endY - startY);
	const gatePositions = gates.map((gate) => startY + gate * pathDistance).sort((a, b) => a - b);
	const gateSpacings = gatePositions
		.slice(1)
		.map((position, index) => position - gatePositions[index])
		.filter((spacing) => spacing > 0);
	const sortedSpacings = gateSpacings.sort((a, b) => a - b);
	const middleSpacing = Math.floor(sortedSpacings.length / 2);
	const medianGateSpacing =
		sortedSpacings.length === 0
			? pathDistance
			: sortedSpacings.length % 2 === 0
				? (sortedSpacings[middleSpacing - 1] + sortedSpacings[middleSpacing]) / 2
				: sortedSpacings[middleSpacing];
	const gateRadius = medianGateSpacing * GATE_RADIUS_PER_SPACING;
	const edgeRadius = medianGateSpacing * EDGE_RADIUS_PER_SPACING;
	const smoothstep = (value: number) => {
		const t = Math.max(0, Math.min(1, value));
		return t * t * (3 - 2 * t);
	};

	return points.map((p, index) => {
		if (index === 0) return { ...p };

		let gateScale = 1;
		for (let i = 0; i < gatePositions.length; i++) {
			const dist = Math.abs(p.y - gatePositions[i]);
			if (dist < gateRadius) {
				gateScale = Math.min(gateScale, smoothstep(dist / gateRadius));
			}
		}

		const edgeScale = Math.min(
			smoothstep((p.y - startY) / edgeRadius),
			smoothstep((endY - p.y) / edgeRadius),
		);
		const phase =
			((p.y - startY) / medianGateSpacing) * Math.PI * 2 * WAVE_CYCLES_PER_GATE_SPACING +
			seed +
			time * 0.45;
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
