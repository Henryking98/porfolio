'use client';

import Image from 'next/image';
import { Sparkle } from 'lucide-react';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionBadge } from '../atom/SectionBadge';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useWorkStore, type ActiveProject } from '@/stores/workStore';
import { WorkClosing } from '../molecules/WorkClosing';

const projects: ActiveProject[] = [
	{
		id: 'property-rental',
		title: 'Property Rental App',
		role: 'Lead Frontend Engineer',
		description:
			'A four-role rental workflow rebuilt as one mobile experience — tenants, landlords, agents, and lawyers operating on the same data with real-time chat and e-signing.',
		image: '/assets/images/work-1.webp',
		href: '/work/property-rental',
		tech: ['React Native', 'TypeScript', 'SSE', 'Socket.io', 'Mapbox', 'DocuSign'],
	},
	{
		id: 'course-platform',
		title: 'AI Course Platform',
		role: 'Frontend Engineer',
		description:
			'Lesson gating, AI-evaluated answers, and SSE-streamed responses that make learning feel immediate instead of waiting on a loading spinner.',
		image: '/assets/images/work-2.webp',
		href: '/work/course-platform',
		tech: ['React', 'Next.js', 'TypeScript', 'SSE', 'OpenAI', 'Tailwind'],
	},
	{
		id: 'business-advisor',
		title: 'AI Business Advisor',
		role: 'Frontend Engineer',
		description:
			"A streaming chat that draws on each user's business context — closer to an ongoing conversation than a generic chatbot.",
		image: '/assets/images/work-3.png',
		href: '/work/business-advisor',
		tech: ['React', 'SSE', 'OpenAI', 'Tailwind', 'Zustand'],
	},
];

export function WorkHighLights() {
	const setActiveProject = useWorkStore((s) => s.setActiveProject);

	const cardRefs = useRef<(HTMLElement | null)[]>([]);
	const sectionRef = useRef<HTMLElement>(null);
	const headerRef = useRef<HTMLDivElement>(null);
	const closingRef = useRef<HTMLElement>(null);

	const badgeRef = useScrollReveal<HTMLDivElement>({
		mode: 'toggle',
		start: 'top 96%',
	});

	const headingRef = useScrollReveal<HTMLHeadingElement>({
		mode: 'toggle',
		start: 'top 96%',
		delay: 0.1,
	});

	// Project sidebar interactions
	useEffect(() => {
		const triggers: ScrollTrigger[] = [];

		cardRefs.current.forEach((card, index) => {
			if (!card) return;

			const project = projects[index];

			const trigger = ScrollTrigger.create({
				trigger: card,
				start: 'top 60%',
				end: 'bottom 40%',
				onEnter: () => setActiveProject(project),
				onEnterBack: () => setActiveProject(project),
				onLeaveBack: () => {
					if (index === 0) setActiveProject(null);
				},
			});

			triggers.push(trigger);
		});

		const sectionEl = sectionRef.current;

		if (sectionEl) {
			const sectionTrigger = ScrollTrigger.create({
				trigger: sectionEl,
				start: 'top bottom',
				end: 'bottom top',
				onLeave: () => setActiveProject(null),
				onLeaveBack: () => setActiveProject(null),
			});

			triggers.push(sectionTrigger);
		}

		return () => {
			triggers.forEach((trigger) => trigger.kill());
			setActiveProject(null);
		};
	}, [setActiveProject]);

	// Header slides up as the closing approaches
	useEffect(() => {
		const headerEl = headerRef.current;
		const closingEl = closingRef.current;
		if (!headerEl || !closingEl) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		const ctx = gsap.context(() => {
			gsap.to(headerEl, {
				yPercent: -100,
				ease: 'none',
				scrollTrigger: {
					trigger: closingEl,
					start: 'top bottom',
					end: 'top 60%',
					scrub: true,
				},
			});
		}, headerEl);

		return () => ctx.revert();
	}, []);

	// Hide sidebar when the closing composition is centered
	useEffect(() => {
		const closingEl = closingRef.current;
		if (!closingEl) return;

		const trigger = ScrollTrigger.create({
			trigger: closingEl,
			start: 'top 30%',
			onEnter: () => setActiveProject(null),
			onLeaveBack: () => {
				// Restore the last project when scrolling back up
				setActiveProject(projects[projects.length - 1]);
			},
		});

		return () => trigger.kill();
	}, [setActiveProject]);

	return (
		<section id="work" ref={sectionRef} className="relative">
			<div className="pt-18 pb-18">
				<div>
					<div ref={headerRef} className="sticky top-0 z-30 -mx-2 px-2 pb-6 pt-8">
						<div className="relative z-30 mb-12">
							<div ref={badgeRef}>
								<SectionBadge
									label="Selected Work"
									icon={Sparkle}
									iconClassName="text-[#00de51]"
								/>
							</div>
							<h2
								ref={headingRef}
								className="font-apfel font-normal tracking-[-0.02em] leading-[1.2] mb-8 text-[#FFFFFFB8] text-[clamp(1.75rem,3.5vw,2.5rem)]"

								// className="mt-5 max-w-2xl font-apfel text-[clamp(1.5rem,3vw,2rem)] font-normal leading-[1.2] tracking-[-0.02em] text-[#FFFFFFB8]"
							>
								Different stacks, different problems — one principle: interfaces
								should feel effortless.
								{/* Three products. Different stacks. One standard — every interface has
								to feel effortless. */}
							</h2>
						</div>
					</div>

					<div className="relative z-10 flex flex-col gap-8 pb-18">
						{projects.map((project, index) => (
							<article
								key={project.id}
								ref={(el) => {
									cardRefs.current[index] = el;
								}}
								className="sticky"
								style={{
									top: `calc(260px + ${index * 16}px)`,
									zIndex: index + 1,
								}}
							>
								<div className="rounded-[24px] bg-linear-to-b from-white/0 via-white/6 to-white/12 p-1 shadow-[0_0.5px_0.5px_rgba(0,0,0,0.06),0_1px_1px_-0.5px_rgba(0,0,0,0.06),0_3px_3px_-1.5px_rgba(0,0,0,0.06),0_5px_5px_-2.5px_rgba(0,0,0,0.12),inset_0_0.5px_0.5px_rgba(255,255,255,0.08),inset_0_1px_3px_rgba(255,255,255,0.03),inset_0_-4px_12px_rgba(255,255,255,0.04)]">
									<div className="relative aspect-16/10 w-full overflow-hidden rounded-[20px] bg-[#0f0f0f]">
										<Image
											src={project.image}
											alt={project.title}
											fill
											sizes="(max-width: 760px) 100vw, 708px"
											className="object-cover"
										/>
									</div>
								</div>
							</article>
						))}
					</div>
				</div>

				<WorkClosing ref={closingRef} />
			</div>
		</section>
	);
}
