'use client';

import Link from 'next/link';
import { Menu } from 'lucide-react';
import { Logo } from '../atom/Logo';
import { useCurrentTime } from '@/hooks/useCurrentTime';
import { formatClock } from '@/lib/format-date';

type MobileHeaderProps = {
	onMenuOpen: () => void;
};

export function MobileHeader({ onMenuOpen }: MobileHeaderProps) {
	const now = useCurrentTime();
	const clock = now ? formatClock(now) : null;

	return (
		<>
			<div className="flex h-14 items-center justify-between px-4 pr-16 lg:hidden">
				<Link href="/" aria-label="Home" className="cursor__hoverable">
					<Logo alt="logo" className="h-8 w-8" />
				</Link>

				<div className="text-end text-xs leading-tight font-medium text-[#FFFFFF8F]">
					{clock ? (
						<>
							<p>{clock.date}</p>
							<p>{clock.time}</p>
						</>
					) : (
						<>
							<p>&nbsp;</p>
							<p>&nbsp;</p>
						</>
					)}
				</div>
			</div>

			<button
				type="button"
				onClick={onMenuOpen}
				aria-label="Open menu"
				className="cursor__hoverable fixed top-0 right-4 z-50 flex h-14 items-center lg:hidden"
			>
				<span className="flex size-9 items-center justify-center rounded-full bg-white/5 backdrop-blur-md transition-colors hover:bg-white/10">
					<Menu className="size-5" />
				</span>
			</button>
		</>
	);
}
