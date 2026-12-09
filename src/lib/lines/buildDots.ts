/**
 * 9a — computes the "dot" positions for each project card.
 *
 * A "dot" is a small circle that appears at the center of each card's
 * thumbnail. The three scroll-lines later aim at these dots.
 *
 * Ported from the reference's `eZ()` layout function.
 */

export type CardDot = {
	el: HTMLElement;
	dotX: number; // page coordinate
	dotY: number;
	lineT: number; // 0 → 1 progress of the line reaching this dot
	opacity: number; // 0 → 1 fade in when line arrives
	phase: number; // random seed for per-dot shimmer
	_touched: boolean;
};

export type LineLayout = {
	dots: CardDot[];
	origin: {
		el: HTMLElement;
		x: number;
		y: number;
	};
	lastDotY: number; // last card's dot Y (page coord)
	scrollStart: number; // scrollY when lines begin drawing
	scrollEnd: number; // scrollY when lines finish
};

/**
 * Build the dots from all `.project-card` elements on the page.
 * Returns the layout data the drawing loop will consume.
 */
export function buildDots(): LineLayout | null {
	if (typeof window === 'undefined') return null;

	const cards = Array.from(document.querySelectorAll<HTMLElement>('.project-card'));
	if (!cards.length) return null;

	const scrollY = window.scrollY;
	const scrollX = window.scrollX;

	const logoEl = document.querySelector<HTMLElement>('#logo-circle');
	if (!logoEl) return null;

	// ── 1. Build dots from each card's thumb ──
	const dots: CardDot[] = cards.map((card) => {
		const thumb = card.querySelector<HTMLElement>('.card-thumb') ?? card;
		const rect = thumb.getBoundingClientRect();
		return {
			el: card,
			dotX: rect.left + rect.width / 2 + scrollX,
			dotY: rect.top + scrollY,
			lineT: 0,
			opacity: 0,
			phase: Math.random() * Math.PI * 2,
			_touched: false,
		};
	});

	// ── 2. Store the logo center in page coordinates ──
	const logoRect = logoEl.getBoundingClientRect();
	const origin = {
		el: logoEl,
		x: logoRect.left + logoRect.width / 2 + scrollX,
		y: logoRect.top + logoRect.height / 2 + scrollY,
	};

	// ── 3. Compute scroll range ──
	// Lines start drawing when the logo origin reaches the viewport bottom,
	// and finish when the last card bottom reaches viewport top.
	const scrollStart = Math.max(0, origin.y - window.innerHeight);
	const lastCard = cards[cards.length - 1];
	const lastCardRect = lastCard.getBoundingClientRect();
	const lastCardBottomY = lastCardRect.bottom + scrollY;
	const scrollEnd = lastCardBottomY;

	return {
		dots,
		origin,
		lastDotY: dots[dots.length - 1].dotY,
		scrollStart,
		scrollEnd,
	};
}
