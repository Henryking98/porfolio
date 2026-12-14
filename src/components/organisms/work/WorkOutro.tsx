'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function WorkOutro() {
	return (
		<section
			id="work-outro"
			className="relative z-10 mx-auto flex w-full max-w-[1540px] flex-col px-[4%] pb-32 pt-40"
		>
			{/* ── Top: label + arrow ── */}
			<div className="flex items-center justify-center gap-6">
				<span className="text-xs uppercase tracking-[0.2em] text-[#FFFFFF8F]">
					The work speaks
				</span>
				<span
					aria-hidden
					className="h-px w-24 bg-linear-to-r from-[#FFFFFF40] to-transparent"
				/>
				<Link
					href="/#contact"
					className="group inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-[#FFFFFF8F] transition-colors hover:text-[#00de51]"
				>
					Get in touch
					<ArrowUpRight
						size={14}
						className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
					/>
				</Link>
			</div>

			{/* ── Quote ── */}
			<p className="mx-auto mt-20 max-w-4xl text-center font-apfel text-[clamp(1.75rem,3vw,2.75rem)] font-normal leading-[1.2] tracking-[-0.02em] text-[#FFFFFFB8]">
				Good interfaces don&apos;t announce themselves. They just work — quietly, precisely,
				every time.
			</p>

			{/* ── Divider ── */}
			<div className="my-32 flex items-center gap-4">
				<span aria-hidden className="h-px flex-1 bg-[#FFFFFF14]" />
				<span aria-hidden className="text-lg leading-none text-[#FFFFFF40]">
					×
				</span>
				<span aria-hidden className="h-px flex-1 bg-[#FFFFFF14]" />
			</div>

			{/* ── Bottom: CTA ── */}
			<div className="flex items-end justify-between gap-12 max-[760px]:flex-col max-[760px]:items-start">
				<div>
					<p className="mb-6 text-xs uppercase tracking-[0.2em] text-[#FFFFFF5C]">
						Let&apos;s build work that inspires.
					</p>
					<h2 className="max-w-2xl font-apfel text-[clamp(2.5rem,6vw,5rem)] font-medium leading-[0.95] tracking-[-0.03em] text-[#FFFFFFB8]">
						Let&apos;s turn the idea
						<br />
						into the interface.
					</h2>
				</div>

				<div className="flex shrink-0 flex-col items-start gap-4">
					<Link
						href="/"
						className="group inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-[#FFFFFF8F] transition-colors hover:text-[#00de51]"
					>
						Back to home
						<ArrowUpRight
							size={14}
							className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
						/>
					</Link>
					<Link
						href="/#contact"
						className="group inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-[#FFFFFF8F] transition-colors hover:text-[#00de51]"
					>
						Get in touch
						<ArrowUpRight
							size={14}
							className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
						/>
					</Link>
				</div>
			</div>
		</section>
	);
}
