/**
 * builds smooth, scroll-progressive paths from the logo to the card dots.
 */
export type Dot = { dotX: number; dotY: number; el?: HTMLElement };
export type LinePoint = { x: number; y: number; t: number; nx?: number; ny?: number };

const SEGMENT_STEPS = 16;

export function buildLinePoints(
	dots: Dot[],
	originX: number,
	originY: number,
	canvasWidth: number,
	viewportLeft = 0,
	progressStartY = originY,
	progressEndY = dots[dots.length - 1]?.dotY ?? originY + 1,
): [LinePoint[], LinePoint[], LinePoint[]] {
	const spread = 0.15 + Math.random() * 0.13;
	const makeTriple = () => {
		const base = 0.15 + Math.random() * 0.13;
		const offsets = [
			base,
			base + (Math.random() * 2 - 1) * spread,
			base + (Math.random() * 2 - 1) * spread,
		].sort((a, b) => a - b);

		for (let i = 1; i < offsets.length; i++) {
			offsets[i] = Math.max(offsets[i], offsets[i - 1] + 0.12);
		}

		return offsets;
	};

	const anchorSets: [Dot[], Dot[], Dot[]] = [
		[{ dotX: originX, dotY: originY }],
		[{ dotX: originX, dotY: originY }],
		[{ dotX: originX, dotY: originY }],
	];
	let previousY = originY;

	for (const dot of dots) {
		const [n1, n2, n3] = makeTriple();
		const midY = previousY + (dot.dotY - previousY) * 0.5;
		const ratios = [n1, n2, n3];

		for (let i = 0; i < anchorSets.length; i++) {
			const baseX = viewportLeft + canvasWidth * ratios[i];
			const midX = baseX + (dot.dotX - baseX) * 0.3;
			anchorSets[i].push({ dotX: midX, dotY: midY }, dot);
		}

		previousY = dot.dotY;
	}

	const progressDistance = Math.max(1, progressEndY - progressStartY);
	const toLinePoints = (anchors: Dot[]): LinePoint[] => {
		const points: LinePoint[] = [];

		const slopeAt = (index: number) => {
			const before = anchors[Math.max(0, index - 1)];
			const after = anchors[Math.min(anchors.length - 1, index + 1)];
			const dy = after.dotY - before.dotY;
            // return Math.abs(dy) > 0.001 ? ((after.dotX - before.dotX) / dy) * 0.5 : 0;
			return Math.abs(dy) > 0.001 ? (after.dotX - before.dotX) / dy : 0;
		};

		for (let segment = 0; segment < anchors.length - 1; segment++) {
			const start = anchors[segment];
			const end = anchors[segment + 1];
			const dy = end.dotY - start.dotY;
			const startSlope = slopeAt(segment);
			const endSlope = slopeAt(segment + 1);
			const firstStep = segment === 0 ? 0 : 1;

			for (let step = firstStep; step <= SEGMENT_STEPS; step++) {
				const u = step / SEGMENT_STEPS;
				const u2 = u * u;
				const u3 = u2 * u;
				const x =
					(2 * u3 - 3 * u2 + 1) * start.dotX +
					(u3 - 2 * u2 + u) * dy * startSlope +
					(-2 * u3 + 3 * u2) * end.dotX +
					(u3 - u2) * dy * endSlope;
				const y = start.dotY + dy * u;

				points.push({
					x,
					y,
					t: Math.max(0, Math.min(1, (y - progressStartY) / progressDistance)),
				});
			}
		}

		for (let i = 0; i < points.length; i++) {
			const previous = points[i - 1] ?? points[i];
			const next = points[i + 1] ?? points[i];
			const dx = next.x - previous.x;
			const dy = next.y - previous.y;
			const length = Math.hypot(dx, dy) || 1;
			points[i].nx = dx / length;
			points[i].ny = dy / length;
		}

		return points;
	};

	return [
		toLinePoints(anchorSets[0]),
		toLinePoints(anchorSets[1]),
		toLinePoints(anchorSets[2]),
	];
}
