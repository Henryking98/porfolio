'use client';

import {
	ArrowUp,
	BriefcaseBusiness,
	Home,
	Layers,
	Moon,
	Send,
	Sun,
	UserCircle,
	type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useThemeStore } from '@/stores/themeStore';
import { useActiveSection } from '@/hooks/useActiveSection';

const railLinks: LinkItem[] = [
	{ label: 'Home', href: '#home', icon: Home },
	{ label: 'About', href: '#about', icon: UserCircle },
	{ label: 'Work', href: '#work', icon: BriefcaseBusiness },
	{ label: 'Stack', href: '#tech-stack', icon: Layers },
	{ label: 'Contact', href: '#contact', icon: Send },
];

interface SideRailProps {
	links?: LinkItem[];
}

interface LinkItem {
	label: string;
	href: string;
	icon: LucideIcon;
}

const railItem =
	'cursor__hoverable grid h-10 w-10 place-items-center rounded-full bg-white/5 text-[#696969] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10';

const glassSurface = 'bg-white/5 backdrop-blur-md border border-white/10';

export function SideRail({ links = railLinks }: SideRailProps) {
	const theme = useThemeStore((s) => s.theme);
	const toggleTheme = useThemeStore((s) => s.toggleTheme);

	const sectionIds = links.map((l) => l.href.replace('#', ''));
	const activeSection = useActiveSection(sectionIds);

	return (
		<nav
			className="fixed right-4.5 top-1/2 z-50 flex -translate-y-1/2 flex-col items-center gap-2 max-lg:top-auto max-lg:bottom-6 max-lg:right-4 max-lg:translate-y-0"
			aria-label="Portfolio navigation"
		>
			<div className={cn('rounded-full backdrop-blur-md', glassSurface)}>
				<button
					type="button"
					onClick={toggleTheme}
					aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
					className="cursor__hoverable group relative grid h-10 w-10 place-items-center"
				>
					{theme === 'dark' ? (
						<Sun className="size-3.75 text-[#00de51]" />
					) : (
						<Moon className="size-3.75 text-[#00de51]" />
					)}
				</button>
			</div>

			<ul
				className={cn(
					'flex flex-col gap-1 rounded-full px-1 py-1 max-lg:hidden',
					glassSurface,
				)}
			>
				{links.map(({ label, href, icon: Icon }) => {
					const isActive = activeSection === href.replace('#', '');

					return (
						<li key={`${label}-${href}`} className="flex">
							<a
								href={href}
								aria-label={label}
								aria-current={isActive ? 'true' : undefined}
								className={cn(
									'cursor__hoverable group relative flex h-8 w-8 items-center justify-center transition-colors duration-200',
									isActive
										? 'text-[#00de51]'
										: 'text-[#FFFFFF5C] hover:text-[#00de51]',
								)}
							>
								<Icon
									className={cn(
										'size-3.75 transition-colors duration-200',
										isActive
											? 'text-[#00de51]'
											: 'text-[#FFFFFF5C] group-hover:text-[#00de51]',
									)}
								/>

								<span
									className={cn(
										'pointer-events-none absolute top-1/2 right-[calc(100%+0.75rem)] -translate-y-1/2',
										'flex h-7 items-center justify-center rounded-full px-3 whitespace-nowrap',
										'text-xs leading-5 tracking-[-0.005em] text-[#FFFFFFB8]',
										glassSurface,
										'opacity-0 invisible translate-x-2',
										'transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
										'group-hover:opacity-100 group-hover:visible group-hover:translate-x-0',
									)}
								>
									{label}
								</span>
							</a>
						</li>
					);
				})}
			</ul>

			<button
				type="button"
				onClick={() => window.lenis?.scrollTo(0, { duration: 1.6 })}
				aria-label="Back to top"
				className={`${railItem} group`}
			>
				<ArrowUp className="size-3.75 text-[#FFFFFF5C] transition-colors duration-200 group-hover:text-[#00de51]" />
			</button>
		</nav>
	);
}
