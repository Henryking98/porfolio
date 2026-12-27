/**
 * builds smooth, scroll-progressive paths from the logo to the card dots.
 */
export type Dot = { dotX: number; dotY: number; el?: HTMLElement };
export type LinePoint = { x: number; y: number; t: number; nx?: number; ny?: number };

const SEGMENT_STEPS = 16;
const MAX_SAMPLE_SPACING = 12;
const SPREAD_FACTOR = 0.14;

export function buildLinePoints(
	dots: Dot[],
	originX: number,
	originY: number,
	canvasWidth: number,
	progressStartY = originY,
	progressEndY = dots[dots.length - 1]?.dotY ?? originY + 1,
): [LinePoint[], LinePoint[], LinePoint[]] {
	const anchorSets: [Dot[], Dot[], Dot[]] = [
		[{ dotX: originX, dotY: originY }],
		[{ dotX: originX, dotY: originY }],
		[{ dotX: originX, dotY: originY }],
	];
	let previousY = originY;

	for (let dotIndex = 0; dotIndex < dots.length; dotIndex++) {
		const dot = dots[dotIndex];
		const midY = previousY + (dot.dotY - previousY) * 0.5;
		const spreadRange = canvasWidth * SPREAD_FACTOR;

		for (let i = 0; i < anchorSets.length; i++) {
			// Spread around the dot for ALL cards (including the last).
			const offset = (i - 1) * spreadRange;
			const baseX = dot.dotX + offset;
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
			return Math.abs(dy) > 0.001 ? (after.dotX - before.dotX) / dy : 0;
		};

		for (let segment = 0; segment < anchors.length - 1; segment++) {
			const start = anchors[segment];
			const end = anchors[segment + 1];
			const dy = end.dotY - start.dotY;
			const startSlope = slopeAt(segment);
			const endSlope = slopeAt(segment + 1);
			const firstStep = segment === 0 ? 0 : 1;
			const segmentSteps = Math.max(
				SEGMENT_STEPS,
				Math.ceil(Math.hypot(end.dotX - start.dotX, dy) / MAX_SAMPLE_SPACING),
			);

			for (let step = firstStep; step <= segmentSteps; step++) {
				const u = step / segmentSteps;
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

	return [toLinePoints(anchorSets[0]), toLinePoints(anchorSets[1]), toLinePoints(anchorSets[2])];
}
