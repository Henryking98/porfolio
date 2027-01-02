'use client';

import { usePageTransitionStore } from '@/stores/usePageTransitionStore';
import Link from 'next/link';
import type { ComponentProps, MouseEvent } from 'react';

type TransitionLinkProps = Omit<ComponentProps<typeof Link>, 'onClick'> & {
	onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
};

export function TransitionLink({ href, onClick, target, download, ...props }: TransitionLinkProps) {

	const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
		onClick?.(event);

		if (
			event.defaultPrevented ||
			event.button !== 0 ||
			event.metaKey ||
			event.ctrlKey ||
			event.shiftKey ||
			event.altKey ||
			target === '_blank' ||
			download
		) {
			return;
		}

		const destination = new URL(event.currentTarget.href);
		const currentUrl = new URL(window.location.href);

		if (
			destination.origin !== currentUrl.origin ||
			destination.pathname === currentUrl.pathname
		) {
			return;
		}

		const store = usePageTransitionStore.getState();

		if (store.phase !== 'idle') {
			event.preventDefault();
			return;
		}

		event.preventDefault();

		store.startTransition(`${destination.pathname}${destination.search}${destination.hash}`);
	};

	return (
		<Link {...props} href={href} target={target} download={download} onClick={handleClick} />
	);
}
