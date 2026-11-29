'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { SectionBadge } from '../atom/SectionBadge';

const testimonials = [
	{
		name: 'Daniel Ruiz',
		role: 'Head of Product, Tempo App',
		image: '/assets/images/tes-2.webp',
		quote:
			'Working with Isak was seamless. The website came out fast, modern, and easy to update—exactly what our team needed.',
	},
	{
		name: 'Maya Chen',
		role: 'Product Designer, Northstar',
		image: '/assets/images/tes-3.webp',
		quote:
			'Isak brought clarity to every step and delivered a polished experience that made our product easier to use.',
	},
];

export function Testimonials() {
	const [activeIndex, setActiveIndex] = useState(0);
	const testimonial = testimonials[activeIndex];

	const showPrevious = () => {
		setActiveIndex((index) => (index - 1 + testimonials.length) % testimonials.length);
	};

	const showNext = () => {
		setActiveIndex((index) => (index + 1) % testimonials.length);
	};

    return (
		<section id="testimonials" className="relative pt-18 pb-24 max-[760px]:pt-10 max-[760px]:pb-16">
			<SectionBadge label="Testimonials" icon={Quote} iconClassName="text-[#00de51]" />

			<div className="grid grid-cols-[minmax(0,1fr)_minmax(10rem,14rem)] items-start gap-8 max-[600px]:grid-cols-1 max-[600px]:gap-7">
				<div>
					<h2 className="max-w-xl font-apfel text-[clamp(2rem,4.4vw,2.75rem)] font-normal leading-[1.12] tracking-[-0.03em] text-[#FFFFFFB8]">
						Here&apos;s what people are saying
					</h2>

					<div className="mt-12 flex flex-wrap gap-x-12 gap-y-6 max-[600px]:mt-8">
						<div>
							<p className="font-apfel text-[clamp(2.75rem,6vw,4.25rem)] leading-none tracking-[-0.04em] text-[#FFFFFFB8]">
								26+
							</p>
							<p className="mt-3 text-base text-[#FFFFFF8F]">Finalized projects</p>
						</div>
						<div>
							<p className="font-apfel text-[clamp(2.75rem,6vw,4.25rem)] leading-none tracking-[-0.04em] text-[#FFFFFFB8]">
								98%
							</p>
							<p className="mt-3 text-base text-[#FFFFFF8F]">Client satisfaction</p>
						</div>
					</div>
				</div>

				<div className="rounded-[28px] bg-linear-to-b from-white/10 to-white/5 p-1 shadow-[inset_0_1px_3px_rgba(255,255,255,0.06)] max-[600px]:w-[min(100%,14rem)]">
					<div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-[#111820]">
						<Image
							key={testimonial.image}
							src={testimonial.image}
							alt={`Portrait for ${testimonial.name}'s testimonial`}
							fill
							sizes="(max-width: 600px) 224px, 224px"
							className="object-cover"
							priority
						/>
					</div>
				</div>
			</div>

			<figure className="mt-8 max-[600px]:mt-7" aria-live="polite">
				<blockquote className="max-w-4xl font-apfel text-[clamp(1.65rem,3.8vw,2.25rem)] font-medium leading-[1.25] tracking-[-0.025em] text-[#FFFFFFB8]">
					&ldquo;{testimonial.quote}&rdquo;
				</blockquote>

				<figcaption className="mt-10 flex items-end justify-between gap-6 max-[480px]:mt-7 max-[480px]:items-center">
					<div>
						<p className="font-apfel text-lg font-medium tracking-[-0.01em] text-[#FFFFFFB8]">
							{testimonial.name}
						</p>
						<p className="mt-1 text-sm text-[#FFFFFF8F]">
							<span className="mr-2 text-[#FFFFFFB8]">
								{activeIndex + 1}/{testimonials.length}
							</span>
							{testimonial.role}
						</p>
					</div>

					<div className="flex shrink-0 gap-2">
						<button
							type="button"
							onClick={showPrevious}
							aria-label="Show previous testimonial"
							className="grid size-12 place-items-center rounded-full border border-white/[0.04] bg-linear-to-b from-white/[0.08] to-white/[0.03] text-[#FFFFFF55] transition-colors hover:text-[#FFFFFFB8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00de51]"
						>
							<ChevronLeft aria-hidden="true" size={18} />
						</button>
						<button
							type="button"
							onClick={showNext}
							aria-label="Show next testimonial"
							className="grid size-12 place-items-center rounded-full border border-white/[0.04] bg-linear-to-b from-white/[0.08] to-white/[0.03] text-[#FFFFFF55] transition-colors hover:text-[#FFFFFFB8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00de51]"
						>
							<ChevronRight aria-hidden="true" size={18} />
						</button>
					</div>
				</figcaption>
			</figure>
		</section>
	);
}
