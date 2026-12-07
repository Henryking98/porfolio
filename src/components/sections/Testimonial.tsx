'use client';

import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import gsap from 'gsap';
import { SectionBadge } from '../atom/SectionBadge';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const testimonials = [
	{
		name: 'Daniel Ruiz',
		role: 'Head of Product, Tempo App',
		image: '/assets/images/tes-2.webp',
		quote: 'Working with Henry was seamless. The website came out fast, modern, and easy to update — exactly what our team needed.',
	},
	{
		name: 'Maya Chen',
		role: 'Product Designer, Northstar',
		image: '/assets/images/tes-3.webp',
		quote: 'Henry brought clarity to every step and delivered a polished experience that made our product easier to use.',
	},
];

export function Testimonials() {
	const [activeIndex, setActiveIndex] = useState(0);
	const [direction, setDirection] = useState<'next' | 'prev'>('next');

	const testimonial = testimonials[activeIndex];

	const quoteRef = useRef<HTMLDivElement>(null);
	const imageRef = useRef<HTMLDivElement>(null);

	const badgeRef = useScrollReveal<HTMLDivElement>({
		mode: 'toggle',
		start: 'top 96%',
	});

	const headingRef = useScrollReveal<HTMLHeadingElement>({
		mode: 'toggle',
		start: 'top 96%',
		delay: 0.1,
	});

	const showPrevious = () => {
		setDirection('prev');
		setActiveIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
	};

	const showNext = () => {
		setDirection('next');
		setActiveIndex((i) => (i + 1) % testimonials.length);
	};

	// Animate on testimonial change
	useEffect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		if (!quoteRef.current || !imageRef.current) return;

		gsap.killTweensOf([quoteRef.current, imageRef.current]);

		const fromX = direction === 'next' ? 24 : -24;

		gsap.fromTo(
			quoteRef.current,
			{ opacity: 0, x: fromX },
			{ opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' },
		);

		gsap.fromTo(
			imageRef.current,
			{ opacity: 0, scale: 1.04 },
			{ opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' },
		);
	}, [activeIndex, direction]);

	return (
		<section
			id="testimonials"
			className="relative pt-18 pb-24 max-[760px]:pt-10 max-[760px]:pb-16"
		>
			<div ref={badgeRef}>
				<SectionBadge label="Testimonials" icon={Quote} iconClassName="text-[#00de51]" />
			</div>

			<div className="grid grid-cols-[minmax(0,1fr)_minmax(10rem,14rem)] items-start gap-8 max-[600px]:grid-cols-1 max-[600px]:gap-7">
				<div>
					<h2
						ref={headingRef}
						className="max-w-xl font-apfel text-[clamp(2.4rem,5vw,2.75rem)] font-normal leading-[1.05] tracking-[-0.03em] text-[#FFFFFFB8]"
					>
						Here&apos;s what people are saying.
					</h2>
					<p className="mt-6 max-w-md text-base leading-relaxed text-[#FFFFFF8F]">
						Feedback from the product teams I&apos;ve shipped with —{' '}
						<span className="text-[#FFFFFFB8]">Tempo</span>,{' '}
						<span className="text-[#FFFFFFB8]">Northstar</span>, and others.
					</p>
				</div>

				<div className="rounded-[28px] bg-linear-to-b from-white/10 to-white/5 p-1 shadow-[inset_0_1px_3px_rgba(255,255,255,0.06)] max-[600px]:w-[min(100%,14rem)]">
					<div
						ref={imageRef}
						className="relative aspect-4/5 overflow-hidden rounded-[24px] bg-[#111820]"
					>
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
				<div ref={quoteRef}>
					<blockquote className="max-w-4xl font-apfel text-[clamp(1.65rem,3.8vw,2.25rem)] font-medium leading-tight tracking-tight text-[#FFFFFFB8]">
						&ldquo;{testimonial.quote}&rdquo;
					</blockquote>
				</div>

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
							className="cursor__hoverable grid size-12 place-items-center rounded-full border border-white/4 bg-linear-to-b from-white/8 to-white/3 text-[#FFFFFF55] transition-colors hover:text-[#FFFFFFB8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00de51]"
						>
							<ChevronLeft aria-hidden="true" size={18} />
						</button>
						<button
							type="button"
							onClick={showNext}
							aria-label="Show next testimonial"
							className="cursor__hoverable grid size-12 place-items-center rounded-full border border-white/4 bg-linear-to-b from-white/8 to-white/3 text-[#FFFFFF55] transition-colors hover:text-[#FFFFFFB8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00de51]"
						>
							<ChevronRight aria-hidden="true" size={18} />
						</button>
					</div>
				</figcaption>
			</figure>
		</section>
	);
}
