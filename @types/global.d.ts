import type { ComponentType } from 'react';

type LenisInstance = {
	scrollTo: (
		target: number | HTMLElement | string,
		options?: {
			duration?: number;
			offset?: number;
			immediate?: boolean;
			easing?: (t: number) => number;
		},
	) => void;
};

declare global {
	type Project = {
		label: string;
		className: string;
		tag: string;
	};

	type LinkItem = {
		label: string;
		href: string;
		icon: ComponentType<{ size?: number }>;
	};

	interface Window {
		_mouseTilt?: { mx: number; my: number };
		lenis?: LenisInstance;
	}
}

export {};
