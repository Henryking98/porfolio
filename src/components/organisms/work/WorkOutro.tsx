'use client';

import Link from 'next/link';
import { ArrowUpRight, CircleDot } from 'lucide-react';
import { SectionBadge } from '@/components/atom/SectionBadge';
import type { WorkPageContent } from '@/sanity/lib/content';

type WorkOutroProps = {
	closing?: WorkPageContent['closing'] | null;
};

export function WorkOutro({ closing }: WorkOutroProps) {
	const heading = closing?.heading.trim() ? closing.heading : 'From idea to dependable product.';
	const description = closing?.description.trim()
		? closing.description
		: 'Good ideas deserve more than a working prototype. They deserve thoughtful engineering, careful execution, and the attention needed to become products people can depend on.';
	const ctaHeading = closing?.cta?.heading?.trim()
		? closing.cta.heading
		: "Let's build something meaningful.";
	const ctaDescription = closing?.cta?.description?.trim()
		? closing.cta.description
		: 'I enjoy working through interesting problems and turning ideas into useful, dependable software.';
	const ctaText = closing?.cta?.text?.trim() ? closing.cta.text : "Let's talk about your project";

	return (
		<section
			id="work-outro"
			className="relative z-10 mx-auto w-full max-w-[96.25rem] px-[4%] pb-24 pt-16 max-[760px]:px-[5%] max-[760px]:pb-16 max-[760px]:pt-12"
		>
			<div id="work-outro-badge" className="flex justify-center">
				<SectionBadge
					label="Beyond the projects"
					icon={CircleDot}
					iconClassName="text-[#00de51]"
				/>
			</div>

			<div className="mx-auto max-w-3xl text-center max-[760px]:mt-10">
				<h2 className="mb-4 font-apfel text-[clamp(1.5rem,2.5vw,2rem)] font-medium leading-tight tracking-[-0.02em] text-[#FFFFFFB8]">
					{heading}
				</h2>

				<p className="text-base leading-[1.9] text-[#FFFFFF8F] max-[760px]:text-sm">
					{description}
				</p>
			</div>

			<div className="mt-20 border-y border-white/10 py-10 max-[760px]:mt-14 max-[760px]:py-8">
				<div className="flex items-center justify-between gap-8 max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-6">
					<div className="max-w-2xl">
						<p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-[#FFFFFF55]">
							Have a project worth exploring?
						</p>

						<h2 className="font-apfel text-[clamp(1.8rem,3.5vw,2.75rem)] font-medium leading-tight tracking-tight text-[#FFFFFFB8]">
							{ctaHeading}
						</h2>

						<p className="mt-4 max-w-xl text-sm leading-relaxed text-[#FFFFFF80]">
							{ctaDescription}
						</p>
					</div>

					<Link
						href="/#contact"
						className="cursor__hoverable magnetic group inline-flex shrink-0 items-center gap-3 rounded-full border border-[#00de51]/30 bg-[#00de51]/10 py-2 pl-5 pr-2 text-sm font-medium text-[#00de51] transition-all duration-300 hover:border-[#00de51]/60 hover:bg-[#00de51]/15 max-[760px]:py-1.5 max-[760px]:pl-4 max-[760px]:pr-1.5"
					>
						{ctaText}
						<span className="flex size-9 items-center justify-center rounded-full bg-[#00de51] text-[#090A09] transition-transform duration-300 group-hover:rotate-45 max-[760px]:size-8">
							<ArrowUpRight className="size-4.25 max-[760px]:size-4" />
						</span>
					</Link>
				</div>
			</div>

			<div className="flex items-center justify-between border-t border-white/10 pt-6 text-[0.6875rem] text-[#FFFFFF55] max-[560px]:flex-wrap max-[560px]:gap-4">
				<p>Thoughtfully built. Intentionally engineered.</p>

				<div className="flex items-center gap-5">
					<Link
						href="/"
						className="transition-colors hover:text-white/80 cursor__hoverable"
					>
						Back to portfolio <span className="ml-1">↗</span>
					</Link>

					<button
						type="button"
						onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
						aria-label="Back to top"
						className="cursor__hoverable magnetic group grid size-9 place-items-center rounded-full border border-white/10 bg-white/3 text-[#FFFFFF80] transition-all duration-300 hover:border-[#00de51]/40 hover:bg-[#00de51]/10 hover:text-[#00de51]"
					>
						<ArrowUpRight className="size-3.75 -rotate-45 transition-transform duration-300 group-hover:-translate-y-0.5" />
					</button>
				</div>
			</div>
		</section>
	);
}
