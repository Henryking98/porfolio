import { create } from 'zustand';

type TransitionPhase = 'idle' | 'cover' | 'reveal';

interface PageTransitionStore {
	phase: TransitionPhase;
	pendingHref: string | null;
	navigationStarted: boolean;
	routeReady: boolean;
	curtainOpening: boolean;
	startTransition: (href: string) => void;
	setPhase: (phase: TransitionPhase) => void;
	setNavigationStarted: (started: boolean) => void;
	setRouteReady: (ready: boolean) => void;
	setCurtainOpening: (opening: boolean) => void;
	resetTransition: () => void;
}

export const usePageTransitionStore = create<PageTransitionStore>((set) => ({
	phase: 'idle',
	pendingHref: null,
	navigationStarted: false,
	routeReady: false,
	curtainOpening: false,

	startTransition: (href) =>
		set({
			phase: 'cover',
			pendingHref: href,
			navigationStarted: false,
			routeReady: false,
			curtainOpening: false,
		}),

	setPhase: (phase) => set({ phase }),

	setNavigationStarted: (navigationStarted) => set({ navigationStarted }),

	setRouteReady: (routeReady) => set({ routeReady }),

	setCurtainOpening: (curtainOpening) => set({ curtainOpening }),

	resetTransition: () =>
		set({
			phase: 'idle',
			pendingHref: null,
			navigationStarted: false,
			routeReady: false,
			curtainOpening: false,
		}),
}));
