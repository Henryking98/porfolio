import type { CardWave } from './CardWave';

const registry = new Map<HTMLElement, CardWave>();

export function registerCardWave(cardEl: HTMLElement, cw: CardWave) {
	registry.set(cardEl, cw);
}

export function unregisterCardWave(cardEl: HTMLElement) {
	registry.delete(cardEl);
}

export function getCardWave(cardEl: HTMLElement): CardWave | undefined {
	return registry.get(cardEl);
}

export function clearAllCardWaves() {
	registry.clear();
}
