'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ReactNode, ButtonHTMLAttributes } from 'react';

interface PillButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	children: ReactNode;
	href?: string;
	className?: string;
}

const pillButtonStyles = cn(
	// Preserved custom cursor hook & base layout
	'cursor__hoverable group relative inline-flex items-center gap-3.5 overflow-hidden rounded-full py-1.5 pl-6 pr-1.5',
	// Typography
	'text-sm font-medium tracking-tight text-[#e8fff0] transition-colors duration-300 hover:text-white',
	// Glass surface, hairline border & top specular highlight
	'border border-[#00de51]/25 bg-[#00de51]/[0.08] backdrop-blur-md',
	'shadow-[inset_0_1px_0_0_rgba(255,255,255,0.15),0_4px_20px_-4px_rgba(0,0,0,0.4)]',
	// Hover & active tactile states
	'transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
	'hover:border-[#00de51]/60 hover:bg-[#00de51]/[0.14] hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25),0_0_28px_-6px_rgba(0,222,81,0.45)]',
	'active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00de51]/70',
);

function PillContent({ children }: { children: ReactNode }) {
	return (
		<>
			{/* Subtle sweeping light sheen on hover */}
			<span
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-[#00de51]/15 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
			/>

			<span className="relative z-10">{children}</span>

			{/* Icon badge with dual-arrow diagonal slide */}
			<span className="relative z-10 flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#00de51] text-[#090d0a] shadow-[inset_0_1px_1px_rgba(255,255,255,0.6)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
				<ArrowUpRight
					size={17}
					strokeWidth={2.25}
					className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-6 group-hover:translate-x-6"
				/>
				<ArrowUpRight
					size={17}
					strokeWidth={2.25}
					aria-hidden="true"
					className="absolute -translate-x-6 translate-y-6 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0"
				/>
			</span>
		</>
	);
}

export function PillButton({
	children,
	href,
	className,
	type = 'button',
	...props
}: PillButtonProps) {
	if (href) {
		return (
			<Link href={href} className={cn(pillButtonStyles, className)}>
				<PillContent>{children}</PillContent>
			</Link>
		);
	}

	return (
		<button type={type} className={cn(pillButtonStyles, className)} {...props}>
			<PillContent>{children}</PillContent>
		</button>
	);
}

// 'use client';

// import Link from 'next/link';
// import { ArrowUpRight } from 'lucide-react';
// import { cn } from '@/lib/utils';
// import type { ReactNode, ButtonHTMLAttributes } from 'react';

// interface PillButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
// 	children: ReactNode;
// 	href?: string;
// 	className?: string;
// }

// const pillButtonStyles =
// 	'cursor__hoverable group inline-flex items-center gap-3 rounded-full border border-[#00de51]/30 bg-[#00de51]/10 py-2 pl-6 pr-2 text-sm font-medium text-[#00de51] transition-all duration-300 hover:border-[#00de51]/60 hover:bg-[#00de51]/15';

// function PillContent({ children }: { children: ReactNode }) {
// 	return (
// 		<>
// 			{children}
// 			<span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#00de51] text-[#0f0f0f] transition-transform duration-300 group-hover:rotate-45">
// 				<ArrowUpRight size={18} />
// 			</span>
// 		</>
// 	);
// }

// export function PillButton({
// 	children,
// 	href,
// 	className,
// 	type = 'button',
// 	...props
// }: PillButtonProps) {
// 	if (href) {
// 		return (
// 			<Link href={href} className={cn(pillButtonStyles, className)}>
// 				<PillContent>{children}</PillContent>
// 			</Link>
// 		);
// 	}

// 	return (
// 		<button type={type} className={cn(pillButtonStyles, className)} {...props}>
// 			<PillContent>{children}</PillContent>
// 		</button>
// 	);
// }
