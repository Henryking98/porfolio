/**
 * 9b — draw the circle dots at each card's thumb center.
 * Port of the reference's dot drawing inside to().
 */
export type DotPoint = {
	x: number;
	y: number;
	opacity: number;
};

export function drawDots(
	ctx: CanvasRenderingContext2D,
	dots: DotPoint[],
	viewportX: number,
	viewportY: number,
	canvasWidth: number,
	canvasHeight: number,
): void {
	for (const dot of dots) {
		if (dot.opacity < 0.01) continue;
		const x = dot.x - viewportX;
		const y = dot.y - viewportY;
		if (x < -20 || x > canvasWidth + 20 || y < -20 || y > canvasHeight + 20) continue;

		ctx.save();
		ctx.fillStyle = 'rgba(255, 60, 60, 1)';
		ctx.globalAlpha = 0.55 * dot.opacity;
		ctx.beginPath();
		ctx.arc(x, y, 4, 0, 2 * Math.PI);
		ctx.fill();
		ctx.restore();

		// Outer glow ring
		ctx.save();
		ctx.globalAlpha = 0.18 * dot.opacity;
		ctx.strokeStyle = 'rgba(180,190,200,1)';
		ctx.lineWidth = 1.5;
		ctx.beginPath();
		ctx.arc(x, y, 8, 0, 2 * Math.PI);
		ctx.stroke();
		ctx.restore();
	}
}
