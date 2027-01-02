'use client';

import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, forwardRef } from 'react';
import gsap from 'gsap';
import { TransitionLink } from '../atom/TransitionLink';

export const WorkClosing = forwardRef<HTMLElement>(function WorkClosing(_props, ref) {
	const innerRef = useRef<HTMLElement>(null);
	const glowRef = useRef<HTMLDivElement>(null);
	const labelRef = useRef<HTMLDivElement>(null);
	const headingLinesRef = useRef<HTMLSpanElement[]>([]);
	const descriptionRef = useRef<HTMLParagraphElement>(null);
	const ctaRef = useRef<HTMLDivElement>(null);

	// Bridge the forwarded ref to internal ref
	const setRefs = (node: HTMLElement | null) => {
		innerRef.current = node;

		if (typeof ref === 'function') ref(node);
		else if (ref) ref.current = node;
	};

	useEffect(() => {
		const closingEl = innerRef.current;
		if (!closingEl) return;

		const ctx = gsap.context(() => {
			const timeline = gsap.timeline({
				scrollTrigger: {
					trigger: closingEl,
					start: 'top 78%',
					toggleActions: 'play none none reverse',
				},
			});

			timeline
				.fromTo(
					glowRef.current,
					{ opacity: 0, scale: 0.85 },
					{ opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out' },
				)
				.fromTo(
					labelRef.current,
					{ opacity: 0, y: 16 },
					{ opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
					'-=0.8',
				)
				.fromTo(
					headingLinesRef.current,
					{ yPercent: 110 },
					{ yPercent: 0, duration: 0.9, stagger: 0.12, ease: 'power4.out' },
					'-=0.3',
				)
				.fromTo(
					descriptionRef.current,
					{ opacity: 0, y: 20 },
					{ opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
					'-=0.5',
				)
				.fromTo(
					ctaRef.current,
					{ opacity: 0, y: 18 },
					{ opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' },
					'-=0.35',
				);
		}, closingEl);

		return () => ctx.revert();
	}, []);

	return (
		<article
			ref={setRefs}
			className="relative isolate flex items-center justify-center overflow-hidden pt-10 pb-10 text-center max-[760px]:pt-6 max-[760px]:pb-6"
		>
			<div
				ref={glowRef}
				aria-hidden="true"
				className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[85%] max-w-132.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,222,81,0.13)_0%,rgba(0,222,81,0.045)_38%,transparent_72%)] blur-2xl"
			/>

			<div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center">
				<div
					ref={labelRef}
					className="mb-8 inline-flex items-center gap-3 max-[760px]:mb-5"
				>
					<span className="h-px w-8 bg-[#00de51]/50" />
					<span className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[#00de51]">
						Beyond the selected work
					</span>
					<span className="h-px w-8 bg-[#00de51]/50" />
				</div>

				<h3 className="mb-6 font-apfel text-[clamp(2.75rem,6vw,4.75rem)] font-normal leading-[1.05] tracking-[-0.055em] text-[#FFFFFFE0]">
					<span className="block pb-1">
						<span
							ref={(el) => {
								if (el) headingLinesRef.current[0] = el;
							}}
							className="block"
						>
							There&apos;s more to
						</span>
					</span>

					<span className="block pb-1">
						<span
							ref={(el) => {
								if (el) headingLinesRef.current[1] = el;
							}}
							className="block text-[#00de51]"
						>
							what I build. See it in motion.
						</span>
					</span>
				</h3>

				<p
					ref={descriptionRef}
					className="mb-9 max-w-lg text-[0.9375rem] leading-[1.85] tracking-[0.005em] text-[#FFFFFF8F] max-[760px]:mb-6"
				>
					Go beyond the screenshots. Explore the products, the details, and the
					engineering behind the work in an interactive showcase.
				</p>

				<div ref={ctaRef}>
					<TransitionLink
						href="/work"
						className="magnetic cursor__hoverable group inline-flex items-center gap-3 rounded-full border border-[#00de51]/30 bg-[#00de51]/10 py-2 pl-6 pr-2 text-sm font-medium text-[#00de51] transition-all duration-300 hover:border-[#00de51]/60 hover:bg-[#00de51]/15"
					>
						Enter the showcase
						<span className="flex size-9 items-center justify-center rounded-full bg-[#00de51] text-[#0f0f0f] transition-transform duration-300 group-hover:rotate-45">
							<ArrowUpRight className="size-4.5" />
						</span>
					</TransitionLink>
				</div>
			</div>
		</article>
	);
});
