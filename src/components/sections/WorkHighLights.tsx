'use client';

import Image from 'next/image';
import { ArrowUpRight, Sparkle } from 'lucide-react';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionBadge } from '../atom/SectionBadge';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useWorkStore, type ActiveProject } from '@/stores/workStore';

gsap.registerPlugin(ScrollTrigger);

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

	const closingRef = useRef<HTMLElement>(null);
	const closingGlowRef = useRef<HTMLDivElement>(null);
	const closingLabelRef = useRef<HTMLDivElement>(null);
	const closingHeadingLinesRef = useRef<HTMLSpanElement[]>([]);
	const closingDescriptionRef = useRef<HTMLParagraphElement>(null);
	const closingCtaRef = useRef<HTMLAnchorElement>(null);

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

	// Closing composition reveal
	useEffect(() => {
		const closingEl = closingRef.current;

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
					closingGlowRef.current,
					{
						opacity: 0,
						scale: 0.85,
					},
					{
						opacity: 1,
						scale: 1,
						duration: 1.2,
						ease: 'power2.out',
					},
				)
				.fromTo(
					closingLabelRef.current,
					{
						opacity: 0,
						y: 16,
					},
					{
						opacity: 1,
						y: 0,
						duration: 0.6,
						ease: 'power3.out',
					},
					'-=0.8',
				)
				.fromTo(
					closingHeadingLinesRef.current,
					{
						yPercent: 110,
					},
					{
						yPercent: 0,
						duration: 0.9,
						stagger: 0.12,
						ease: 'power4.out',
					},
					'-=0.3',
				)
				.fromTo(
					closingDescriptionRef.current,
					{
						opacity: 0,
						y: 20,
					},
					{
						opacity: 1,
						y: 0,
						duration: 0.7,
						ease: 'power3.out',
					},
					'-=0.5',
				)
				.fromTo(
					closingCtaRef.current,
					{
						opacity: 0,
						y: 18,
					},
					{
						opacity: 1,
						y: 0,
						duration: 0.65,
						ease: 'power3.out',
					},
					'-=0.35',
				);
		}, closingEl);

		return () => ctx.revert();
	}, []);

	return (
		<section id="work" ref={sectionRef} className="relative">
			<div className="pt-18 pb-18">
				<div ref={badgeRef}>
					<SectionBadge
						label="Selected Work"
						icon={Sparkle}
						iconClassName="text-[#00de51]"
					/>
				</div>

				<h2
					ref={headingRef}
					className="font-apfel font-normal text-[clamp(1.5rem,3vw,2rem)] leading-[1.2] tracking-[-0.02em] text-[#FFFFFFB8] max-w-2xl mb-12"
				>
					A selection of products I&apos;ve designed and shipped — from multi-role mobile
					workflows to real-time AI experiences.
				</h2>

				{/* Selected projects */}
				<div className="flex flex-col gap-8">
					{projects.map((project, index) => (
						<article
							key={project.id}
							ref={(el) => {
								cardRefs.current[index] = el;
							}}
							className="sticky"
							style={{
								top: `calc(120px + ${index * 16}px)`,
								zIndex: index + 1,
							}}
						>
							<div className="rounded-[24px] bg-linear-to-b from-white/8 to-white/4 p-1 shadow-[0_0.5px_0.5px_rgba(0,0,0,0.06),0_1px_1px_-0.5px_rgba(0,0,0,0.06),0_3px_3px_-1.5px_rgba(0,0,0,0.06),0_5px_5px_-2.5px_rgba(0,0,0,0.12),inset_0_0.5px_0.5px_rgba(255,255,255,0.08),inset_0_1px_3px_rgba(255,255,255,0.03),inset_0_-4px_12px_rgba(255,255,255,0.04)] bg-[#0f0f0f]">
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

				{/* Closing composition */}
				<article
					ref={closingRef}
					className="relative isolate flex items-center justify-center overflow-hidden py-24 text-center"
				>
					{/* Subtle ambient glow */}
					<div
						ref={closingGlowRef}
						aria-hidden="true"
						className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[85%] max-w-132.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,222,81,0.13)_0%,rgba(0,222,81,0.045)_38%,transparent_72%)] blur-2xl"
					/>

					<div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center">
						{/* Eyebrow */}
						<div ref={closingLabelRef} className="mb-8 inline-flex items-center gap-3">
							<span className="h-px w-8 bg-[#00de51]/50" />
							<span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#00de51]">
								Beyond the selected work
							</span>
							<span className="h-px w-8 bg-[#00de51]/50" />
						</div>

						<h3 className="mb-6 font-apfel text-[clamp(2.75rem,6vw,4.75rem)] font-normal leading-[1.05] tracking-[-0.055em] text-[#FFFFFFE0]">
							<span className="block overflow-hidden pb-1">
								<span
									ref={(el) => {
										if (el) closingHeadingLinesRef.current[0] = el;
									}}
									className="block"
								>
									There&apos;s more to
								</span>
							</span>
							<span className="block overflow-hidden pb-1">
								<span
									ref={(el) => {
										if (el) closingHeadingLinesRef.current[1] = el;
									}}
									className="block text-[#00de51]"
								>
									what I build.
								</span>
							</span>
						</h3>

						{/* Description */}
						<p
							ref={closingDescriptionRef}
							className="mb-9 max-w-lg text-[15px] leading-[1.85] tracking-[0.005em] text-[#FFFFFF8F]"
						>
							Explore the archive — shipped products, technical deep-dives, and the
							work behind each decision.
						</p>

						{/* CTA */}
						<a
							ref={closingCtaRef}
							href="/work"
							className="group inline-flex items-center gap-3 rounded-full border border-[#00de51]/30 bg-[#00de51]/10 py-2 pl-6 pr-2 text-sm font-medium text-[#00de51] transition-all duration-300 hover:border-[#00de51]/60 hover:bg-[#00de51]/15"
						>
							Explore all projects
							<span className="flex size-9 items-center justify-center rounded-full bg-[#00de51] text-[#0f0f0f] transition-transform duration-300 group-hover:rotate-45">
								<ArrowUpRight size={18} />
							</span>
						</a>
					</div>
				</article>
			</div>
		</section>
	);
}

// 'use client';

// import Image from 'next/image';
// import { ArrowUpRight, Sparkle } from 'lucide-react';
// import { useEffect, useRef } from 'react';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import { SectionBadge } from '../atom/SectionBadge';
// import { useScrollReveal } from '@/hooks/useScrollReveal';
// import { useWorkStore, type ActiveProject } from '@/stores/workStore';

// gsap.registerPlugin(ScrollTrigger);

// const projects: ActiveProject[] = [
// 	{
// 		id: 'property-rental',
// 		title: 'Property Rental App',
// 		role: 'Lead Frontend Engineer',
// 		description:
// 			'A four-role rental workflow rebuilt as one mobile experience — tenants, landlords, agents, and lawyers operating on the same data with real-time chat and e-signing.',
// 		image: '/assets/images/work-1.webp',
// 		href: '/work/property-rental',
// 		tech: ['React Native', 'TypeScript', 'SSE', 'Socket.io', 'Mapbox', 'DocuSign'],
// 	},
// 	{
// 		id: 'course-platform',
// 		title: 'AI Course Platform',
// 		role: 'Frontend Engineer',
// 		description:
// 			'Lesson gating, AI-evaluated answers, and SSE-streamed responses that make learning feel immediate instead of waiting on a loading spinner.',
// 		image: '/assets/images/work-2.webp',
// 		href: '/work/course-platform',
// 		tech: ['React', 'Next.js', 'TypeScript', 'SSE', 'OpenAI', 'Tailwind'],
// 	},
// 	{
// 		id: 'business-advisor',
// 		title: 'AI Business Advisor',
// 		role: 'Frontend Engineer',
// 		description:
// 			"A streaming chat that draws on each user's business context — closer to an ongoing conversation than a generic chatbot.",
// 		image: '/assets/images/work-3.png',
// 		href: '/work/business-advisor',
// 		tech: ['React', 'SSE', 'OpenAI', 'Tailwind', 'Zustand'],
// 	},
// ];

// export function WorkHighLights() {
// 	const setActiveProject = useWorkStore((s) => s.setActiveProject);
// 	const cardRefs = useRef<(HTMLElement | null)[]>([]);
//     const sectionRef = useRef<HTMLElement>(null);

// 	const badgeRef = useScrollReveal<HTMLDivElement>({
// 		mode: 'toggle',
// 		start: 'top 96%',
// 	});

// 	const headingRef = useScrollReveal<HTMLHeadingElement>({
// 		mode: 'toggle',
// 		start: 'top 96%',
// 		delay: 0.1,
// 	});

// 	useEffect(() => {
// 		const triggers: ScrollTrigger[] = [];

// 		cardRefs.current.forEach((card, index) => {
// 			if (!card) return;

// 			const project = projects[index];

// 			const trigger = ScrollTrigger.create({
// 				trigger: card,
// 				start: 'top 60%',
// 				end: 'bottom 40%',
// 				onEnter: () => setActiveProject(project),
// 				onEnterBack: () => setActiveProject(project),
// 				onLeaveBack: () => {
// 					if (index === 0) setActiveProject(null);
// 				},
// 			});

// 			triggers.push(trigger);
// 		});

//         const sectionEl = sectionRef.current;
// 		if (sectionEl) {
// 			const sectionTrigger = ScrollTrigger.create({
// 				trigger: sectionEl,
// 				start: 'top bottom',
// 				end: 'bottom top',
// 				onLeave: () => setActiveProject(null),
// 				onLeaveBack: () => setActiveProject(null),
// 			});
// 			triggers.push(sectionTrigger);
// 		}

// 		return () => {
// 			triggers.forEach((t) => t.kill());
// 			setActiveProject(null);
// 		};
// 	}, [setActiveProject]);

// 	return (
// 		<section id="work" ref={sectionRef}  className="relative">
// 			<div className="pt-18 pb-18">
// 				<div ref={badgeRef}>
// 					<SectionBadge
// 						label="Selected Work"
// 						icon={Sparkle}
// 						iconClassName="text-[#00de51]"
// 					/>
// 				</div>

// 				<h2
// 					ref={headingRef}
// 					className="font-apfel font-normal text-[clamp(1.5rem,3vw,2rem)] leading-[1.2] tracking-[-0.02em] text-[#FFFFFFB8] max-w-2xl mb-12"
// 				>
// 					A selection of products I&apos;ve designed and shipped — from multi-role mobile
// 					workflows to real-time AI experiences.
// 				</h2>

// 				<div className="flex flex-col gap-8">
// 					{projects.map((project, index) => (
// 						<article
// 							key={project.id}
// 							ref={(el) => {
// 								cardRefs.current[index] = el;
// 							}}
// 							className="sticky"
// 							style={{
// 								top: `calc(120px + ${index * 16}px)`,
// 								zIndex: index + 1,
// 							}}
// 						>
// 							<div className="rounded-[24px] bg-linear-to-b from-white/8 to-white/4 p-1 shadow-[0_0.5px_0.5px_rgba(0,0,0,0.06),0_1px_1px_-0.5px_rgba(0,0,0,0.06),0_3px_3px_-1.5px_rgba(0,0,0,0.06),0_5px_5px_-2.5px_rgba(0,0,0,0.12),inset_0_0.5px_0.5px_rgba(255,255,255,0.08),inset_0_1px_3px_rgba(255,255,255,0.03),inset_0_-4px_12px_rgba(255,255,255,0.04)] bg-[#0f0f0f]">
// 								<div className="relative aspect-16/10 w-full overflow-hidden rounded-[20px] bg-[#0f0f0f]">
// 									<Image
// 										src={project.image}
// 										alt={project.title}
// 										fill
// 										sizes="(max-width: 760px) 100vw, 708px"
// 										className="object-cover"
// 									/>
// 								</div>
// 							</div>
// 						</article>
// 					))}

// 					<article
// 						className="sticky"
// 						style={{
// 							top: `calc(120px + ${projects.length * 16}px)`,
// 							zIndex: projects.length + 1,
// 						}}
// 					>
// 						<div className="flex min-h-100 flex-col items-start justify-center rounded-[24px] border border-white/8 bg-[#0f0f0f] p-10">
// 							<h3 className="font-apfel text-3xl font-medium text-[#FFFFFFB8] mb-4">
// 								Want to see more?
// 							</h3>
// 							<p className="text-base text-[#FFFFFF8F] mb-8 max-w-md">
// 								Browse the full archive of shipped products, case studies, and
// 								technical deep-dives.
// 							</p>
// 							<a
// 								href="/work"
// 								className="group inline-flex items-center gap-2 rounded-full border border-[#00de51]/40 bg-[#00de51]/15 px-6 py-3 text-sm font-medium text-[#00de51] transition-all duration-200 hover:bg-[#00de51]/25 hover:border-[#00de51]/60"
// 							>
// 								View all projects
// 								<ArrowUpRight
// 									size={16}
// 									className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
// 								/>
// 							</a>
// 						</div>
// 					</article>
// 				</div>
// 			</div>
// 		</section>
// 	);
// }
