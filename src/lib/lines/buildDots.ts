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
	dotX: number; // viewport coords — center of .card-thumb
	dotY: number;
	lineT: number; // 0 → 1 progress of the line reaching this dot
	opacity: number; // 0 → 1 fade in when line arrives
	phase: number; // random seed for per-dot shimmer
	_touched: boolean;
};

export type LineLayout = {
	dots: CardDot[];
	pinBottomY: number; // where the lines originate (page coord)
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

	// Scroll offset — where we are currently
	const scrollY = window.scrollY;

	// ── 1. Build dots from each card's thumb ──
	const dots: CardDot[] = cards.map((card) => {
		const thumb = card.querySelector<HTMLElement>('.card-thumb') ?? card;
		const rect = thumb.getBoundingClientRect();
		return {
			el: card,
			dotX: rect.left + rect.width / 2,
			dotY: rect.top + scrollY,
			// dotY: rect.top + rect.height / 2 + scrollY, // page coords
			lineT: 0,
			opacity: 0,
			phase: Math.random() * Math.PI * 2,
			_touched: false,
		};
	});

	// ── 2. Compute pin-bottom (where lines originate) ──
	// The pin bottom is the viewport height (since the pin holds
	// WorkIntro at top:top for one viewport of scroll). But we want
	// it in page coords. Pin bottom = after WorkIntro + its spacer.
	const logoEl = document.querySelector<HTMLElement>('#logo-circle');
	let pinBottomY = window.innerHeight / 2;
	if (logoEl) {
		const logoRect = logoEl.getBoundingClientRect();
		pinBottomY = logoRect.top + logoRect.height / 2 + scrollY;
	}

	// ── 3. Compute scroll range ──
	// Lines start drawing when the pin bottom is at viewport bottom,
	// and finish when the last card bottom reaches viewport top.
	const scrollStart = Math.max(0, pinBottomY - window.innerHeight);
	const lastCard = cards[cards.length - 1];
	const lastCardRect = lastCard.getBoundingClientRect();
	const lastCardBottomY = lastCardRect.bottom + scrollY;
	const scrollEnd = lastCardBottomY;

	return {
		dots,
		pinBottomY,
		lastDotY: dots[dots.length - 1].dotY,
		scrollStart,
		scrollEnd,
	};
}
