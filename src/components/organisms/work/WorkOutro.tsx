'use client';

import Link from 'next/link';
import { ArrowUpRight, CircleDot } from 'lucide-react';
import { SectionBadge } from '@/components/atom/SectionBadge';

export function WorkOutro() {
	return (
		<section
			id="work-outro"
			className="relative z-10 mx-auto w-full max-w-[1540px] px-[4%] pb-32 pt-40"
		>
			{/* ── Top: label ── */}
			<div id="work-outro-badge" className="flex justify-center">
				<SectionBadge label="The work" icon={CircleDot} iconClassName="text-[#00de51]" />
			</div>

			<p className="mx-auto mt-12 max-w-3xl text-center font-apfel text-[clamp(1.75rem,3.5vw,2.5rem)] font-normal leading-[1.2] tracking-[-0.02em] text-[#FFFFFFB8]">
				Anyone can make something work once. The craft is in what happens the thousandth
				time — when the data is messy, the network is slow, and the interface has to stay
				honest.
			</p>

			{/* ── Divider ── */}
			<div className="my-24 flex items-center gap-4">
				<span aria-hidden className="h-px flex-1 bg-[#FFFFFF14]" />
				<span aria-hidden className="text-lg leading-none text-[#FFFFFF40]">
					×
				</span>
				<span aria-hidden className="h-px flex-1 bg-[#FFFFFF14]" />
			</div>

			{/* ── CTA ── */}
			<div className="flex items-end justify-between gap-12 max-[760px]:flex-col max-[760px]:items-start">
				<div className="max-w-3xl">
					<p className="mb-6 text-xs uppercase tracking-widest text-[#FFFFFF5C]">
						Let&apos;s build work that inspires
					</p>
					<h2 className="font-apfel text-[clamp(2.5rem,5vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#FFFFFFB8]">
						Let&apos;s turn the idea into the interface.
					</h2>
				</div>

				<div className="flex shrink-0 flex-col items-start gap-4 max-[760px]:pt-4">
					<Link
						href="/"
						className="group inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#FFFFFF8F] transition-colors hover:text-[#00de51]"
					>
						Back to home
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
