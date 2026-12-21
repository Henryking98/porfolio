'use client';

import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import gsap from 'gsap';
import { SectionBadge } from '../atom/SectionBadge';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import type { HomePageContent } from '@/sanity/lib/content';

type TestimonialEntry = HomePageContent['testimonials']['entries'][number];

type TestimonialsProps = {
	content?: HomePageContent['testimonials'] | null;
};

const fallbackTestimonials: TestimonialEntry[] = [
	{
		name: 'Daniel Ruiz',
		role: 'Head of Product, Tempo App',
		company: '',
		image: '/assets/images/tes-2.webp',
		quote: 'Working with Henry was seamless. The website came out fast, modern, and easy to update — exactly what our team needed.',
	},
	{
		name: 'Maya Chen',
		role: 'Product Designer, Northstar',
		company: '',
		image: '/assets/images/tes-3.webp',
		quote: 'Henry brought clarity to every step and delivered a polished experience that made our product easier to use.',
	},
];

export function Testimonials({ content }: TestimonialsProps) {
	const testimonials = content?.entries.length
		? content.entries
		: fallbackTestimonials;
	const [activeIndex, setActiveIndex] = useState(0);
	const [direction, setDirection] = useState<'next' | 'prev'>('next');

	const currentIndex = activeIndex % testimonials.length;
	const testimonial = testimonials[currentIndex];
	const attribution = [testimonial.role, testimonial.company]
		.map((value) => value.trim())
		.filter(Boolean)
		.join(', ');
	const image = testimonial.image?.trim() ? testimonial.image : undefined;

	const heading = content?.heading.trim()
		? content.heading
		: "Words from the people I've worked with.";
	const description = content?.description.trim()
		? content.description
		: "A few thoughts from people I've collaborated with, sharing their experiences of working together and bringing products to life.";

	const quoteRef = useRef<HTMLDivElement>(null);
	const imageRef = useRef<HTMLDivElement>(null);
	const authorRef = useRef<HTMLDivElement>(null);
	// const controlsRef = useRef<HTMLDivElement>(null);

	const badgeRef = useScrollReveal<HTMLDivElement>({
		mode: 'toggle',
		start: 'top 96%',
	});

	const headingRef = useScrollReveal<HTMLHeadingElement>({
		mode: 'toggle',
		start: 'top 96%',
		delay: 0.1,
	});

	const descriptionRef = useScrollReveal<HTMLParagraphElement>({
		mode: 'toggle',
		start: 'top 96%',
		delay: 0.2,
	});

	const imageRevealRef = useScrollReveal<HTMLDivElement>({
		mode: 'toggle',
		start: 'top 92%',
		direction: 'bottom',
		delay: 0.2,
	});

	const quoteRevealRef = useScrollReveal<HTMLDivElement>({
		mode: 'toggle',
		start: 'top 92%',
		direction: 'bottom',
		delay: 0.1,
	});

	const authorRevealRef = useScrollReveal<HTMLDivElement>({
		mode: 'toggle',
		start: 'top 92%',
		direction: 'bottom',
		delay: 0.2,
	});

	const controlsRevealRef = useScrollReveal<HTMLDivElement>({
		mode: 'toggle',
		start: 'top 92%',
		direction: 'bottom',
		delay: 0.3,
	});

	const showPrevious = () => {
		setDirection('prev');
		setActiveIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
	};

	const showNext = () => {
		setDirection('next');
		setActiveIndex((i) => (i + 1) % testimonials.length);
	};

	useEffect(() => {
		if (
			window.matchMedia('(prefers-reduced-motion: reduce)').matches
		) {
			return;
		}

		const elements = [
			quoteRef.current,
			imageRef.current,
			authorRef.current,
		].filter((element) => element !== null);

		if (elements.length === 0) return;

		gsap.killTweensOf(elements);

		const fromX = direction === 'next' ? 24 : -24;

		const timeline = gsap.timeline();

		timeline.fromTo(
			quoteRef.current,
			{ opacity: 0, x: fromX },
			{
				opacity: 1,
				x: 0,
				duration: 0.5,
				ease: 'power3.out',
			},
		);

		timeline.fromTo(
			imageRef.current,
			{ opacity: 0, scale: 1.04 },
			{
				opacity: 1,
				scale: 1,
				duration: 0.55,
				ease: 'power2.out',
			},
			'-=0.4',
		);

		timeline.fromTo(
			authorRef.current,
			{ opacity: 0, y: 10 },
			{
				opacity: 1,
				y: 0,
				duration: 0.45,
				ease: 'power3.out',
			},
			'-=0.3',
		);

		return () => {
			timeline.kill();
		};
	}, [currentIndex, direction]);

	return (
		<section
			id="testimonials"
			className="relative pt-18 pb-24 max-[760px]:pt-10 max-[760px]:pb-16"
		>
			<div ref={badgeRef}>
				<SectionBadge
					label="Testimonials"
					icon={Quote}
					iconClassName="text-[#00de51]"
				/>
			</div>

			<div className="grid grid-cols-[minmax(0,1fr)_minmax(10rem,14rem)] items-start gap-8 max-[600px]:grid-cols-1 max-[600px]:gap-7">
				<div>
					<h2
						ref={headingRef}
						className="max-w-xl text-balance font-apfel text-[clamp(1.85rem,4.5vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#FFFFFFB8]"
					>
						{heading}
					</h2>

					<p
						ref={descriptionRef}
						className="mt-6 max-w-md text-base leading-relaxed text-[#FFFFFF8F]"
					>
						{description}
					</p>
				</div>

				<div
					ref={imageRevealRef}
					className="rounded-2xl bg-white/5 p-1 backdrop-blur-md max-[600px]:w-[min(100%,14rem)]"
				>
					<div
						ref={imageRef}
						className="relative aspect-4/5 overflow-hidden rounded-[24px] bg-[#111820]"
					>
						{image && (
							<Image
								key={image}
								src={image}
								alt={`Portrait for ${testimonial.name}'s testimonial`}
								fill
								sizes="(max-width: 600px) 224px, 224px"
								className="object-cover"
							/>
						)}
					</div>
				</div>
			</div>

			<figure className="mt-8 max-[600px]:mt-7" aria-live="polite">
				<div ref={quoteRevealRef}>
					<div ref={quoteRef}>
						<blockquote className="max-w-4xl font-apfel text-[clamp(1.65rem,3.8vw,2.25rem)] font-medium leading-tight tracking-tight text-[#FFFFFFB8]">
							&ldquo;{testimonial.quote}&rdquo;
						</blockquote>
					</div>
				</div>

				<figcaption className="mt-10 flex items-end justify-between gap-6 max-[480px]:mt-7 max-[480px]:items-center">
					<div ref={authorRevealRef}>
						<div ref={authorRef}>
							<p className="font-apfel text-lg font-medium tracking-[-0.01em] text-[#FFFFFFB8]">
								{testimonial.name}
							</p>

							<p className="mt-1 text-sm text-[#FFFFFF8F]">
								<span className="mr-2 text-[#FFFFFFB8]">
									{currentIndex + 1}/{testimonials.length}
								</span>
								{attribution}
							</p>
						</div>
					</div>

					<div ref={controlsRevealRef} className="flex shrink-0 gap-2">
						<button
							type="button"
							onClick={showPrevious}
							aria-label="Show previous testimonial"
							className="cursor__hoverable grid size-12 place-items-center rounded-full border border-white/4 bg-linear-to-b from-white/8 to-white/3 text-[#FFFFFF55] transition-all duration-300 hover:border-white/15 hover:text-[#FFFFFFB8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00de51]"
						>
							<ChevronLeft aria-hidden="true" size={18} />
						</button>

						<button
							type="button"
							onClick={showNext}
							aria-label="Show next testimonial"
							className="cursor__hoverable grid size-12 place-items-center rounded-full border border-white/4 bg-linear-to-b from-white/8 to-white/3 text-[#FFFFFF55] transition-all duration-300 hover:border-white/15 hover:text-[#FFFFFFB8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00de51]"
						>
							<ChevronRight aria-hidden="true" size={18} />
						</button>
					</div>
				</figcaption>
			</figure>
		</section>
	);
}
