export type BandAxis = 'top-down' | 'bottom-up' | 'left-right';

export type Strip = {
	path: string;
	delay: number;
	fillX: number;
	fillY: number;
	fillW: number;
	fillH: number;
	axis: 'h' | 'v';
	direction: BandAxis;
};

const WIDTH = 100;
const HEIGHT = 76;
const STRIP_COUNT = 28;

function B(y: number, seed: number): string {
	const freq = 1.2 + ((0.37 * seed) % 0.8);
	const amp = 1.1 + ((0.61 * seed) % 1.4);
	const phase = (1.7 * seed) % (Math.PI * 2);

	let d = `M -3 ${y.toFixed(2)}`;

	for (let i = 1; i <= 40; i++) {
		const x = (i / 40) * (WIDTH + 6) - 3;
		const waveY = y + amp * Math.sin((x / WIDTH) * freq * Math.PI + phase);

		d += ` L ${x.toFixed(2)} ${waveY.toFixed(2)}`;
	}

	return d;
}

function V(x: number, seed: number): string {
	const freq = 1.2 + ((0.37 * seed) % 0.8);
	const amp = 1.1 + ((0.61 * seed) % 1.4);
	const phase = (1.7 * seed) % (Math.PI * 2);

	let d = `M ${x.toFixed(2)} -3`;

	for (let i = 1; i <= 40; i++) {
		const y = (i / 40) * (HEIGHT + 6) - 3;
		const waveX = x + amp * Math.sin((y / HEIGHT) * freq * Math.PI + phase);

		d += ` L ${waveX.toFixed(2)} ${y.toFixed(2)}`;
	}

	return d;
}

export function I(axis: BandAxis): Strip[] {
	return Array.from({ length: STRIP_COUNT }, (_, idx) => {
		const seed = Math.PI * idx + 1.618;
		const delay = (0.80 / STRIP_COUNT) * idx;

		if (axis === 'top-down' || axis === 'bottom-up') {
			const stripHeight = HEIGHT / STRIP_COUNT;
			const y =
				axis === 'top-down'
					? (idx + 0.5) * stripHeight
					: HEIGHT - (idx + 0.5) * stripHeight;

			return {
				path: B(y, seed),
				delay,
				fillX: -3,
				fillY: y - stripHeight / 2,
				fillW: WIDTH + 6,
				fillH: stripHeight,
				axis: 'h',
				direction: axis,
			};
		}

		const stripWidth = WIDTH / STRIP_COUNT;
		const x = (idx + 0.5) * stripWidth;

		return {
			path: V(x, seed),
			delay,
			fillX: x - stripWidth / 2,
			fillY: -3,
			fillW: stripWidth,
			fillH: HEIGHT + 6,
			axis: 'v',
			direction: axis,
		};
	});
}

export function G(
	lightningEl: SVGGElement | null,
	particlesEl: SVGGElement | null,
	strips: Strip[],
	progress: number,
	fillColor: string,
	lineColor: string,
): void {
	if (!lightningEl || !particlesEl) return;

	const safeProgress = Math.max(0, Math.min(1, progress));

	if (safeProgress <= 0) {
		lightningEl.innerHTML = '';
		particlesEl.innerHTML = '';
		return;
	}

	let paths = '';
	let rects = '';

	for (const strip of strips) {
		const t = Math.max(0, Math.min(1, (safeProgress - strip.delay) / 0.18));

		const rectProgress = Math.max(0, Math.min(1, (safeProgress - strip.delay) / 0.252));

		if (rectProgress > 0) {
			const bleed = 0.4;

			if (strip.axis === 'h') {
				const height = strip.fillH * rectProgress;
				const y =
					strip.direction === 'bottom-up'
						? strip.fillY + strip.fillH - height
						: strip.fillY;

				rects += `<rect
    x="${strip.fillX}"
    y="${(y - bleed / 2).toFixed(2)}"
    width="${strip.fillW}"
    height="${(height + bleed).toFixed(2)}"
    fill="${fillColor}"
  />`;
			} else {
				const width = strip.fillW * rectProgress;

				rects += `<rect
    x="${strip.fillX - bleed / 2}"
    y="${strip.fillY}"
    width="${(width + bleed).toFixed(2)}"
    height="${strip.fillH}"
    fill="${fillColor}"
  />`;
			}
		}

		const fade = Math.max(
			0,
			1 - Math.max(0, Math.min(1, (safeProgress - strip.delay) / 0.396)),
		);

		if (t > 0 && fade > 0.01) {
			paths += `<path d="${strip.path}" fill="none" stroke="${lineColor}" stroke-width="0.28" stroke-opacity="0.8" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${(1 - t).toFixed(4)}" opacity="${fade.toFixed(3)}"/>`;
		}
	}

	particlesEl.innerHTML = rects;
	lightningEl.innerHTML = paths;
}
