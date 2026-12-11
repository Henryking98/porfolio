/**
 * draw the circle dots at each card's thumb top edge.
 *
 * Uses the same color family as the line tip so the arrival feels unified:
 * - Core: brighter gray-blue, matches the leading cap's inner dot
 * - Glow: subtle halo in the line's stroke color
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

		// Outer glow — soft, matches the line's stroke color
		ctx.save();
		ctx.fillStyle = 'rgba(74, 85, 96, 0.35)';
		ctx.globalAlpha = 0.5 * dot.opacity;
		ctx.beginPath();
		ctx.arc(x, y, 5, 0, 2 * Math.PI);
		ctx.fill();
		ctx.restore();

		// Core dot — brighter, matches the leading cap's inner color
		ctx.save();
		ctx.fillStyle = 'rgba(120, 140, 165, 1)';
		ctx.globalAlpha = 0.85 * dot.opacity;
		ctx.beginPath();
		ctx.arc(x, y, 2.5, 0, 2 * Math.PI);
		ctx.fill();
		ctx.restore();
	}
}
