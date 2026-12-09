/**
 * Path generators for the three animated bands that draw inside the logo.
 * Ported from the reference chunk. Pure math — no DOM, no Three.js.
 *
 * Terminology:
 * - "strip" = one wavy line path
 * - "band" = 28 strips together, drawn with staggered delays
 * - Three bands: bottom-up (t1), left-right (t2), top-down (t3)
 */

export type BandAxis = 'top-down' | 'bottom-up' | 'left-right';

export type Strip = {
	path: string;
	delay: number;
	fillX: number;
	fillY: number;
	fillW: number;
	fillH: number;
	axis: 'h' | 'v';
};

/**
 * One wavy horizontal strip path across the SVG's width.
 * The wave is a sine curve centered on `y`, oscillating with
 * seed-varied amplitude and phase.
 */
function B(y: number, seed: number): string {
	const freq = 1.2 + ((0.37 * seed) % 0.8);
	const amp = 8 + ((0.61 * seed) % 14);
	const phase = (1.7 * seed) % (Math.PI * 2);

	let d = `M -10 ${y.toFixed(1)}`;
	for (let i = 1; i <= 60; i++) {
		const x = (i / 60) * 598 - 10;
		const waveY = y + amp * Math.sin((x / 578) * freq * Math.PI + phase);
		d += ` L ${x.toFixed(1)} ${waveY.toFixed(1)}`;
	}
	return d;
}

/**
 * One wavy vertical strip path across the SVG's height.
 */
function V(x: number, seed: number): string {
	const freq = 1.2 + ((0.37 * seed) % 0.8);
	const amp = 8 + ((0.61 * seed) % 14);
	const phase = (1.7 * seed) % (Math.PI * 2);

	let d = `M ${x.toFixed(1)} -10`;
	for (let i = 1; i <= 60; i++) {
		const y = (i / 60) * 606 - 10;
		const waveX = x + amp * Math.sin((y / 586) * freq * Math.PI + phase);
		d += ` L ${waveX.toFixed(1)} ${y.toFixed(1)}`;
	}
	return d;
}

/**
 * Build 28 strips for a given axis.
 * Each strip is spaced evenly along the perpendicular axis,
 * with its own delay so they appear in sequence.
 */
export function I(axis: BandAxis): Strip[] {
	return Array.from({ length: 28 }, (_, idx) => {
		const seed = Math.PI * idx + 1.618;

		if (axis === 'top-down') {
			const y = (idx + 0.5) * 20.928571428571427;
			return {
				path: B(y, seed),
				delay: 0.030370370370370374 * idx,
				fillX: -10,
				fillY: y - 10.464285714285714,
				fillW: 600,
				fillH: 21.928571428571427,
				axis: 'h',
			};
		}

		if (axis === 'bottom-up') {
			const y = 586 - (idx + 0.5) * 20.928571428571427;
			return {
				path: B(y, seed),
				delay: 0.030370370370370374 * idx,
				fillX: -10,
				fillY: y,
				fillW: 600,
				fillH: 21.928571428571427,
				axis: 'h',
			};
		}

		// left-right
		const x = (idx + 0.5) * 20.642857142857142;
		return {
			path: V(x, seed),
			delay: 0.030370370370370374 * idx,
			fillX: x - 10.321428571428571,
			fillY: -10,
			fillW: 21.642857142857142,
			fillH: 610,
			axis: 'v',
		};
	});
}

/**
 * Fill the given SVG groups with strips based on progress (0..1).
 * - `lightningEl` gets `<path>` elements (the wavy outlines)
 * - `particlesEl` gets `<rect>` elements (the solid fill beneath)
 *
 * At progress 0 → both empty.
 * At progress 1 → all 28 strips fully drawn.
 */
export function G(
	lightningEl: SVGGElement | null,
	particlesEl: SVGGElement | null,
	strips: Strip[],
	progress: number,
): void {
	if (!lightningEl || !particlesEl) return;

	if (progress <= 0) {
		lightningEl.innerHTML = '';
		particlesEl.innerHTML = '';
		return;
	}

	let paths = '';
	let rects = '';

	for (const strip of strips) {
		// Path draw progress: ramps in over 0.18 of progress after strip's delay
		const t = Math.max(0, Math.min(1, (progress - strip.delay) / 0.18));
		if (t <= 0) continue;

		// Rect fill progress: ramps in over 0.252
		const rectProgress = Math.max(0, Math.min(1, (progress - strip.delay) / 0.252));
		if (rectProgress > 0) {
			if (strip.axis === 'h') {
				rects += `<rect x="${strip.fillX}" y="${strip.fillY.toFixed(1)}" width="${strip.fillW}" height="${(strip.fillH * rectProgress).toFixed(1)}" fill="#D0D0D0"/>`;
			} else {
				rects += `<rect x="${strip.fillX.toFixed(1)}" y="-10" width="${(strip.fillW * rectProgress).toFixed(1)}" height="610" fill="#D0D0D0"/>`;
			}
		}

		// Path fade: paths become transparent as progress pushes past their draw
		const fade = Math.max(0, 1 - Math.max(0, Math.min(1, (progress - strip.delay) / 0.396)));
		if (fade > 0.01) {
			const dashOffset = (1 - t).toFixed(4);
			paths += `<path d="${strip.path}" fill="none" stroke="#303640" stroke-width="1.5" stroke-opacity="0.7" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${dashOffset}" opacity="${fade.toFixed(3)}"/>`;
		}
	}

	particlesEl.innerHTML = rects;
	lightningEl.innerHTML = paths;
}
