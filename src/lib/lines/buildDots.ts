/**
 * computes the "dot" positions for each project card.
 *
 * A "dot" is a small circle that appears near the top of each card's
 * thumbnail. The three scroll-lines later aim at these dots.
 *
 * Dot Y is computed as a percentage of the card thumb's height so it stays
 * visually consistent at every viewport size (the thumb height is
 * responsive: clamp(280px, 32vw, 460px)).
 */

import { LINE_ORIGIN_FRACTION } from '../constants/logoOrigin';

// Percentage from the top of the card thumb where the dot sits.
// 0.12 = 12% of the thumb's height down from the top edge.
const DOT_TOP_PERCENT = 0;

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
	lastDotY: number; // last dot's Y (page coord) — outro dot if present
	scrollStart: number; // scrollY when the pinned intro releases
	scrollEnd: number; // scrollY when lines finish
};

/**
 * Build the dots from all `.project-card` elements on the page.
 * Also adds the outro section as the final target dot.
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

	// Build dots from each card's thumb ──
	const dots: CardDot[] = cards.map((card) => {
		const thumb = card.querySelector<HTMLElement>('.card-thumb') ?? card;
		const rect = thumb.getBoundingClientRect();
		return {
			el: card,
			dotX: rect.left + rect.width / 2 + scrollX,
			// Percentage-based: dot sits DOT_TOP_PERCENT of the way down the thumb
			dotY: rect.top + rect.height * DOT_TOP_PERCENT + scrollY,
			lineT: 0,
			opacity: 0,
			phase: Math.random() * Math.PI * 2,
			_touched: false,
		};
	});

	// This is not a card — no card-reveal logic applies to it.
	const outroEl = document.querySelector<HTMLElement>('#work-outro');
	if (outroEl) {
		const outroRect = outroEl.getBoundingClientRect();
		const badgeEl = document.querySelector<HTMLElement>('#work-outro-badge');
		const badgeRect = badgeEl?.getBoundingClientRect();
		dots.push({
			el: outroEl,
			dotX: outroRect.left + outroRect.width / 2 + scrollX,
			dotY: (badgeRect ? badgeRect.top : outroRect.top) + scrollY - 12,
			lineT: 0,
			opacity: 0,
			phase: Math.random() * Math.PI * 2,
			_touched: false,
		});
	}

	// ── Store the logo center in page coordinates ──
	const logoRect = logoEl.getBoundingClientRect();
	const pinStage = document.querySelector<HTMLElement>('#page-header-pin');
	const pinStageRect = pinStage?.getBoundingClientRect();
	const pinSpacer = pinStage?.parentElement;
	const pinStagePageTop =
		pinStage && pinStageRect
			? pinSpacer?.classList.contains('pin-spacer')
				? pinSpacer.getBoundingClientRect().top + scrollY
				: pinStageRect.top + scrollY
			: null;

	// Offset below the logo's center is a fraction of the logo's height — so
	// it scales with the logo (which is rem-based and grows with the fluid root).
	// 58px at 240px logo = 0.241667 — identical at 100%.
	const lineOriginOffset = logoRect.height * LINE_ORIGIN_FRACTION;

	const origin = {
		el: logoEl,
		x: logoRect.left + logoRect.width / 2 + scrollX,
		y:
			pinStagePageTop !== null && pinStage && pinStageRect
				? pinStagePageTop +
					pinStage.offsetHeight +
					(logoRect.top - pinStageRect.top) +
					logoRect.height / 2 +
					lineOriginOffset
				: logoRect.top + logoRect.height / 2 + lineOriginOffset + scrollY,
	};
	// ── Start after the pinned intro releases; finish at the final dot. ──
	const scrollStart =
		pinStagePageTop !== null && pinStage
			? pinStagePageTop + pinStage.offsetHeight
			: Math.max(0, origin.y - window.innerHeight);
	const lastDotY = dots[dots.length - 1].dotY;
	const scrollEnd = lastDotY;

	return {
		dots,
		origin,
		lastDotY,
		scrollStart,
		scrollEnd,
	};
}
