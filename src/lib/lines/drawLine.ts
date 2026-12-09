/**
 * 9b — draw a warped line on the 2D canvas.
 * Port of the reference's eU().
 *
 * Points are {x, y, t}. We only draw points with t <= maxT.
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
	if (!points.length || maxT <= 0) return;

	ctx.save();
    ctx.strokeStyle = 'rgba(255, 60, 60, 1)';
	// ctx.strokeStyle = 'rgba(48,54,64,1)';
	ctx.lineWidth = 1;
	ctx.lineCap = 'round';
	ctx.lineJoin = 'round';
	ctx.globalAlpha = 1;
	ctx.beginPath();

	let drawing = false;
	for (let i = 0; i < points.length; i++) {
		const p = points[i];
		if (p.t > maxT) break;
		const x = p.x - viewportX;
		const y = p.y - viewportY;
		// Clip to canvas bounds
		if (x < -10 || x > canvasWidth + 10 || y < -10 || y > canvasHeight + 10) {
			drawing = false;
			continue;
		}
		if (drawing) ctx.lineTo(x, y);
		else {
			ctx.moveTo(x, y);
			drawing = true;
		}
	}
	if (drawing) ctx.stroke();
	ctx.restore();
}
