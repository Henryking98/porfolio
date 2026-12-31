'use client';

import Link from 'next/link';
import { X } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';

type MobileMenuProps = {
	open: boolean;
	onClose: () => void;
};

const links = [
	{ label: 'About', href: '#about' },
	{ label: 'Work', href: '#work' },
	{ label: 'Tech Stack', href: '#tech' },
	{ label: 'Testimonials', href: '#testimonials' },
	{ label: 'Contact', href: '#contact' },
];

export function MobileMenu({ open, onClose }: MobileMenuProps) {
	if (!open) return null;

	return (
		<div className="fixed inset-0 z-60 lg:hidden">
			<button
				type="button"
				aria-label="Close menu"
				onClick={onClose}
				className="absolute inset-0 bg-black/60 backdrop-blur-sm"
			/>

			<nav className="absolute inset-y-0 right-0 flex w-72 max-w-[85vw] flex-col gap-2 bg-[#0f0f0f] p-6 shadow-2xl">
				<div className="mb-4 flex items-center justify-between">
					<span className="text-xs uppercase tracking-[0.12em] text-white/50">Menu</span>
					<button
						type="button"
						onClick={onClose}
						aria-label="Close menu"
						className="cursor__hoverable flex size-9 items-center justify-center rounded-full bg-white/5 hover:bg-white/10"
					>
						<X className="size-5" />
					</button>
				</div>

				{links.map(({ label, href }) => (
					<Link
						key={href}
						href={href}
						onClick={onClose}
						className="cursor__hoverable rounded-lg px-3 py-2.5 text-base text-white/80 transition-colors hover:bg-white/5 hover:text-white"
					>
						{label}
					</Link>
				))}

				<div className="mt-auto flex items-center gap-2 pt-6">
					<a
						href="https://github.com/Henryking98"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="GitHub"
						className="flex size-10 items-center justify-center rounded-full bg-white/5 hover:bg-white/10"
					>
						<FaGithub className="size-5" />
					</a>
				</div>
			</nav>
		</div>
	);
}
