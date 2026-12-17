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

const pillButtonStyles =
	'cursor__hoverable group inline-flex items-center gap-3 rounded-full border border-[#00de51]/30 bg-[#00de51]/10 py-2 pl-6 pr-2 text-sm font-medium text-[#00de51] transition-all duration-300 hover:border-[#00de51]/60 hover:bg-[#00de51]/15';

function PillContent({ children }: { children: ReactNode }) {
	return (
		<>
			{children}
			<span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#00de51] text-[#0f0f0f] transition-transform duration-300 group-hover:rotate-45">
				<ArrowUpRight size={18} />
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
