/**
 * draw a warped line on the 2D canvas.
 *
 * Points are densely sampled and ordered by progress. Partial paths end at
 * the exact current progress, even when that falls between two samples.
 * viewportX and viewportY are the scroll offsets for page-space points.
 */
export type DrawPoint = { x: number; y: number; t: number };

export function drawLine(
	ctx: CanvasRenderingContext2D,
	points: DrawPoint[],
	maxT: number,
	viewportX: number,
	viewportY: number,
	canvasWidth: number,
	canvasHeight: number,
): void {
	if (points.length < 2 || maxT <= 0) return;

	ctx.save();
	ctx.beginPath();
	ctx.rect(0, 0, canvasWidth, canvasHeight);
	ctx.clip();

	ctx.strokeStyle = 'rgba(74, 85, 96, 1)'; // #4a5560 — matches logo stroke
	ctx.lineWidth = 1;
	ctx.lineCap = 'round';
	ctx.lineJoin = 'round';
	ctx.globalAlpha = 1;
	ctx.beginPath();

	const first = points[0];
	ctx.moveTo(first.x - viewportX, first.y - viewportY);

	for (let i = 1; i < points.length; i++) {
		const previous = points[i - 1];
		const point = points[i];
		if (point.t <= maxT) {
			ctx.lineTo(point.x - viewportX, point.y - viewportY);
			continue;
		}

		const progressSpan = point.t - previous.t;
		if (progressSpan > 0 && maxT > previous.t) {
			const ratio = (maxT - previous.t) / progressSpan;
			const x = previous.x + (point.x - previous.x) * ratio;
			const y = previous.y + (point.y - previous.y) * ratio;
			ctx.lineTo(x - viewportX, y - viewportY);
		}
		break;
	}

	ctx.stroke();
	ctx.restore();
}
