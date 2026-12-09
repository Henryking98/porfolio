/**
 * 9b — build the three line point arrays from the dots.
 * Port of the reference's midpoint + dot construction.
 *
 * Each line zigzags: origin → mid1 → dot1 → mid2 → dot2 → ... → dot6
 *
 * Three lines each get different horizontal midpoints so they fan out.
 */
export type Dot = { dotX: number; dotY: number; el?: HTMLElement };
export type LinePoint = { x: number; y: number; t: number; nx?: number; ny?: number };

export function buildLinePoints(
	dots: Dot[],
	originX: number,
	originY: number,
	canvasWidth: number,
	viewportLeft = 0,
): [LinePoint[], LinePoint[], LinePoint[]] {
	// Three offset ratios per dot, staggered (matches reference `n[0..2]`)
	const spread = 0.15 + Math.random() * 0.13;
	const makeTriple = () => {
		const base = 0.15 + Math.random() * 0.13;
		const a = base;
		const b = base + (Math.random() * 2 - 1) * spread;
		const c = base + (Math.random() * 2 - 1) * spread;
		const sorted = [a, b, c].sort((x, y) => x - y);
		if (sorted[1] - sorted[0] < 0.12) sorted[1] = sorted[0] + 0.12;
		if (sorted[2] - sorted[1] < 0.12) sorted[2] = sorted[1] + 0.12;
		return sorted;
	};

	const line1: LinePoint[] = [{ x: originX, y: originY, t: 0 }];
	const line2: LinePoint[] = [{ x: originX, y: originY, t: 0 }];
	const line3: LinePoint[] = [{ x: originX, y: originY, t: 0 }];

	let prevY = originY;
	const totalDistance = Math.max(1, dots[dots.length - 1].dotY - originY);

	dots.forEach((dot) => {
		const [n1, n2, n3] = makeTriple();
		const midY = prevY + (dot.dotY - prevY) * 0.5;

		// midpoints at three different horizontal positions
		const mid1BaseX = viewportLeft + canvasWidth * n1;
		const mid2BaseX = viewportLeft + canvasWidth * n2;
		const mid3BaseX = viewportLeft + canvasWidth * n3;
		const mid1X = mid1BaseX + (dot.dotX - mid1BaseX) * 0.3;
		const mid2X = mid2BaseX + (dot.dotX - mid2BaseX) * 0.3;
		const mid3X = mid3BaseX + (dot.dotX - mid3BaseX) * 0.3;

		// t: progress along the whole line (0 = origin, 1 = last dot)
		const midT = (midY - originY) / totalDistance;
		const dotT = (dot.dotY - originY) / totalDistance;

		line1.push({ x: mid1X, y: midY, t: midT });
		line1.push({ x: dot.dotX, y: dot.dotY, t: dotT });

		line2.push({ x: mid2X, y: midY, t: midT });
		line2.push({ x: dot.dotX, y: dot.dotY, t: dotT });

		line3.push({ x: mid3X, y: midY, t: midT });
		line3.push({ x: dot.dotX, y: dot.dotY, t: dotT });

		prevY = dot.dotY;
	});

	// Compute normal vector at each point (direction of the line segment)
	const computeNormals = (points: LinePoint[]) => {
		for (let i = 0; i < points.length; i++) {
			const prev = points[i - 1] ?? points[i];
			const next = points[i + 1] ?? points[i];
			const dx = next.x - prev.x;
			const dy = next.y - prev.y;
			const len = Math.hypot(dx, dy) || 1;
			points[i].nx = dx / len;
			points[i].ny = dy / len;
		}
	};
	computeNormals(line1);
	computeNormals(line2);
	computeNormals(line3);

	return [line1, line2, line3];
}
