'use client';

import Image from 'next/image';
import { BriefcaseBusiness } from 'lucide-react';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionBadge } from '../atom/SectionBadge';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useWorkStore, type ActiveProject } from '@/stores/workStore';
import { WorkClosing } from '../molecules/WorkClosing';
import type { HomePageContent } from '@/sanity/lib/content';

type WorkHighlightsProps = {
	content?: HomePageContent['workHighlights'] | null;
};

const fallbackProjects: ActiveProject[] = [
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

export function WorkHighLights({ content }: WorkHighlightsProps) {
	const projects = content?.featuredProjects.length
		? content.featuredProjects
		: fallbackProjects;
	const heading = content?.heading.trim()
		? content.heading
		: 'Different challenges, different technologies — one goal: building software that works.';
	const introduction = content?.introduction.trim() ? content.introduction : '';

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
	}, [projects, setActiveProject]);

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
					end: 'top 70%',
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
	}, [projects, setActiveProject]);

	return (
		<section id="work" ref={sectionRef} className="relative">
			<div className="pt-18 pb-18">
				<div>
					<div ref={headerRef} className="sticky top-0 z-30 -mx-2 px-2 pb-6 pt-8">
						<div className="relative z-30 mb-12">
							<div ref={badgeRef}>
								<SectionBadge
									label="Selected Work"
									icon={BriefcaseBusiness}
									iconClassName="text-[#00de51]"
								/>
							</div>
							<h2
								ref={headingRef}
								className={`${introduction ? 'mb-4' : 'mb-8'} max-w-[17em] font-apfel text-[clamp(1.85rem,4.5vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#FFFFFFB8]`}
							>
								{heading}
							</h2>
							{introduction && (
								<p className="mb-8 max-w-2xl text-base leading-relaxed text-[#FFFFFF8F]">
									{introduction}
								</p>
							)}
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
									<div
										className="relative w-full overflow-hidden rounded-[20px] bg-[#0f0f0f]"
										style={{ aspectRatio: '708 / 465' }}
									>
										{project.image && (
											<Image
												src={project.image}
												alt={project.title}
												fill
												sizes="(max-width: 760px) 100vw, 708px"
												className="object-cover"
											/>
										)}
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
