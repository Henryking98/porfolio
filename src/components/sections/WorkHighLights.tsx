'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Sparkle } from 'lucide-react';
import { SectionBadge } from '../atom/SectionBadge';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useHorizontalScroll } from '@/hooks/useHorizontalScroll';

interface Project {
	id: string;
	title: string;
	description: string;
	image: string;
	href: string;
}

const projects: Project[] = [
	{
		id: 'property-rental',
		title: 'Property Rental App',
		description: 'A four-role rental workflow, rebuilt as one mobile experience.',
		image: '/assets/images/work-2.webp',
		href: '/work/property-rental',
	},
	{
		id: 'course-platform',
		title: 'AI Course Platform',
		description: 'Lesson gating, AI-evaluated answers, and SSE streaming.',
		image: '/assets/images/work-2.webp',
		href: '/work/course-platform',
	},
	{
		id: 'business-advisor',
		title: 'AI Business Advisor',
		description: "Streaming chat shaped by each user's business context.",
		image: '/assets/images/work-2.webp',
		href: '/work/business-advisor',
	},
];

export function WorkHighLights() {
	const { sectionRef, trackRef } = useHorizontalScroll<HTMLDivElement>({
		scrollLength: 200,
		debug: true, // ← set to false after diagnosis
	});

	const badgeRef = useScrollReveal<HTMLDivElement>({
		mode: 'toggle',
		start: 'top 96%',
	});

	return (
		<section id="work" className="relative">
			<div className="pt-18 pb-18">
				<div ref={badgeRef}>
					<SectionBadge
						label="Selected Work"
						icon={Sparkle}
						iconClassName="text-[#00de51]"
					/>
				</div>

				<h2 className="font-apfel font-normal text-[clamp(1.5rem,3vw,2rem)] leading-[1.2] tracking-[-0.02em] text-[#FFFFFFB8] max-w-2xl mb-12">
					A selection of products I&apos;ve designed and shipped — from multi-role mobile
					workflows to real-time AI experiences.
				</h2>

				{/* Pinned section — overflow-hidden clips track so it doesn't bleed into sidebar */}
				<div ref={sectionRef} className="relative w-full overflow-hidden">
					{/* Track — width 100% so scrollWidth - clientWidth measures real overflow */}
					<div
						ref={trackRef}
						className="flex gap-6 will-change-transform md:flex-nowrap max-md:overflow-x-auto max-md:snap-x max-md:snap-mandatory max-md:pb-4"
						style={{ width: '100%' }}
					>
						{projects.map((project) => (
							<article
								key={project.id}
								className="shrink-0 w-[85%] max-md:w-[85vw] max-md:snap-start"
							>
								<div className="rounded-[24px] bg-linear-to-b from-white/8 to-white/4 p-1 shadow-[0_0.5px_0.5px_rgba(0,0,0,0.06),0_1px_1px_-0.5px_rgba(0,0,0,0.06),0_3px_3px_-1.5px_rgba(0,0,0,0.06),0_5px_5px_-2.5px_rgba(0,0,0,0.12),inset_0_0.5px_0.5px_rgba(255,255,255,0.08),inset_0_1px_3px_rgba(255,255,255,0.03),inset_0_-4px_12px_rgba(255,255,255,0.04)]">
									<div className="relative aspect-16/10 w-full overflow-hidden rounded-[10px] bg-[#0f0f0f]">
										<Image
											src={project.image}
											alt={project.title}
											fill
											sizes="(max-width: 760px) 85vw, 600px"
											className="object-cover"
										/>
									</div>

									<div className="flex flex-col gap-6 px-5 py-6 min-[600px]:flex-row min-[600px]:items-end min-[600px]:justify-between">
										<div className="min-w-0">
											<h3 className="font-apfel text-lg font-medium text-[#FFFFFFB8] tracking-[-0.01em] mb-2">
												{project.title}
											</h3>
											<p className="text-sm text-[#FFFFFF8F] leading-relaxed max-w-md">
												{project.description}
											</p>
										</div>

										<Link
											href={project.href}
											className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#FFFFFFB8] transition-colors duration-200 hover:text-[#00de51]"
										>
											<span className="border-b border-current pb-0.5">
												Explore project
											</span>
											<ArrowUpRight
												size={15}
												className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
											/>
										</Link>
									</div>
								</div>
							</article>
						))}

						{/* Final card */}
						<article className="shrink-0 w-[85%] max-md:w-[85vw] max-md:snap-start">
							<div className="flex h-full min-h-100 flex-col items-start justify-center rounded-[24px] border border-white/[0.08] bg-white/[0.02] p-10 max-md:min-h-[300px] max-md:p-6">
								<h3 className="font-apfel text-3xl font-medium text-[#FFFFFFB8] mb-4 max-md:text-2xl">
									Want to see more?
								</h3>
								<p className="text-base text-[#FFFFFF8F] mb-8 max-w-md">
									Browse the full archive of shipped products, case studies, and
									technical deep-dives.
								</p>
								<Link
									href="/work"
									className="group inline-flex items-center gap-2 rounded-full border border-[#00de51]/40 bg-[#00de51]/15 px-6 py-3 text-sm font-medium text-[#00de51] transition-all duration-200 hover:bg-[#00de51]/25 hover:border-[#00de51]/60"
								>
									View all projects
									<ArrowUpRight
										size={16}
										className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
									/>
								</Link>
							</div>
						</article>
					</div>
				</div>
			</div>
		</section>
	);
}
// 'use client';

// import Link from 'next/link';
// import Image from 'next/image';
// import { ArrowUpRight, Sparkle } from 'lucide-react';
// import { SectionBadge } from '../atom/SectionBadge';
// import { useScrollReveal } from '@/hooks/useScrollReveal';
// import { useHorizontalScroll } from '@/hooks/useHorizontalScroll';

// interface Project {
// 	id: string;
// 	title: string;
// 	description: string;
// 	image: string;
// 	href: string;
// }

// const projects: Project[] = [
// 	{
// 		id: 'property-rental',
// 		title: 'Property Rental App',
// 		description: 'A four-role rental workflow, rebuilt as one mobile experience.',
// 		image: '/assets/images/work-2.webp',
// 		href: '/work/property-rental',
// 	},
// 	{
// 		id: 'course-platform',
// 		title: 'AI Course Platform',
// 		description: 'Lesson gating, AI-evaluated answers, and SSE streaming.',
// 		image: '/assets/images/work-2.webp',
// 		href: '/work/course-platform',
// 	},
// 	{
// 		id: 'business-advisor',
// 		title: 'AI Business Advisor',
// 		description: "Streaming chat shaped by each user's business context.",
// 		image: '/assets/images/work-2.webp',
// 		href: '/work/business-advisor',
// 	},
// ];

// export function WorkHighLights() {
// 	const { sectionRef, trackRef } = useHorizontalScroll<HTMLDivElement>({
// 		scrollLength: 200,
// 	});

// 	const badgeRef = useScrollReveal<HTMLDivElement>({
// 		mode: 'toggle',
// 		start: 'top 96%',
// 	});

// 	return (
// 		<section id="work" className="relative">
// 			<div className="pt-18 pb-18">
// 				<div ref={badgeRef}>
// 					<SectionBadge
// 						label="Selected Work"
// 						icon={Sparkle}
// 						iconClassName="text-[#00de51]"
// 					/>
// 				</div>

// 				<h2 className="font-apfel font-normal text-[clamp(1.5rem,3vw,2rem)] leading-[1.2] tracking-[-0.02em] text-[#FFFFFFB8] max-w-2xl mb-12">
// 					A selection of products I&apos;ve designed and shipped — from multi-role mobile
// 					workflows to real-time AI experiences.
// 				</h2>

// 				{/* The pinned section that scrolls horizontally */}
// 				<div ref={sectionRef} className="relative">
// 					{/* Desktop: horizontal scroll track (pinned by GSAP) */}
// 					{/* Mobile: native horizontal swipe with snap */}
// 					<div
// 						ref={trackRef}
// 						className="
// 							flex gap-6 will-change-transform
// 							max-md:overflow-x-auto max-md:snap-x max-md:snap-mandatory max-md:pb-4
// 							md:flex-nowrap
// 						"
// 					>
// 						{projects.map((project) => (
// 							<article
// 								key={project.id}
// 								className="
// 									shrink-0
// 									w-[85%] max-md:w-[85vw] max-md:snap-start
// 								"
// 							>
// 								<div className="rounded-[24px] bg-linear-to-b from-white/8 to-white/4 p-1 shadow-[0_0.5px_0.5px_rgba(0,0,0,0.06),0_1px_1px_-0.5px_rgba(0,0,0,0.06),0_3px_3px_-1.5px_rgba(0,0,0,0.06),0_5px_5px_-2.5px_rgba(0,0,0,0.12),inset_0_0.5px_0.5px_rgba(255,255,255,0.08),inset_0_1px_3px_rgba(255,255,255,0.03),inset_0_-4px_12px_rgba(255,255,255,0.04)]">
// 									<div className="relative aspect-16/10 w-full overflow-hidden rounded-[10px] bg-[#0f0f0f]">
// 										<Image
// 											src={project.image}
// 											alt={project.title}
// 											fill
// 											sizes="(max-width: 760px) 85vw, 600px"
// 											className="object-cover"
// 										/>
// 									</div>

// 									<div className="flex flex-col gap-6 px-5 py-6 min-[600px]:flex-row min-[600px]:items-end min-[600px]:justify-between">
// 										<div className="min-w-0">
// 											<h3 className="font-apfel text-lg font-medium text-[#FFFFFFB8] tracking-[-0.01em] mb-2">
// 												{project.title}
// 											</h3>
// 											<p className="text-sm text-[#FFFFFF8F] leading-relaxed max-w-md">
// 												{project.description}
// 											</p>
// 										</div>

// 										<Link
// 											href={project.href}
// 											className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#FFFFFFB8] transition-colors duration-200 hover:text-[#00de51]"
// 										>
// 											<span className="border-b border-current pb-0.5">
// 												Explore project
// 											</span>
// 											<ArrowUpRight
// 												size={15}
// 												className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
// 											/>
// 										</Link>
// 									</div>
// 								</div>
// 							</article>
// 						))}

// 						{/* Final card: "View all work" */}
// 						<article className="shrink-0 w-[85%] max-md:w-[85vw] max-md:snap-start">
// 							<div className="flex h-full min-h-100 flex-col items-start justify-center rounded-[24px] border border-white/[0.08] bg-white/[0.02] p-10 max-md:min-h-[300px] max-md:p-6">
// 								<h3 className="font-apfel text-3xl font-medium text-[#FFFFFFB8] mb-4 max-md:text-2xl">
// 									Want to see more?
// 								</h3>
// 								<p className="text-base text-[#FFFFFF8F] mb-8 max-w-md">
// 									Browse the full archive of shipped products, case studies, and
// 									technical deep-dives.
// 								</p>
// 								<Link
// 									href="/work"
// 									className="group inline-flex items-center gap-2 rounded-full border border-[#00de51]/40 bg-[#00de51]/15 px-6 py-3 text-sm font-medium text-[#00de51] transition-all duration-200 hover:bg-[#00de51]/25 hover:border-[#00de51]/60"
// 								>
// 									View all projects
// 									<ArrowUpRight
// 										size={16}
// 										className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
// 									/>
// 								</Link>
// 							</div>
// 						</article>
// 					</div>
// 				</div>
// 			</div>
// 		</section>
// 	);
// }
// 'use client';

// import Link from 'next/link';
// import Image from 'next/image';
// import { ArrowUpRight, Sparkle } from 'lucide-react';
// import { SectionBadge } from '../atom/SectionBadge';

// interface Project {
// 	id: string;
// 	title: string;
// 	description: string;
// 	image: string;
// 	href: string;
// }

// const projects: Project[] = [
// 	{
// 		id: 'property-rental',
// 		title: 'Property Rental App',
// 		description: 'A four-role rental workflow, rebuilt as one mobile experience.',
// 		image: '/assets/images/work-2.webp',
// 		href: '/work/property-rental',
// 	},
// ];

// export function WorkHighLights() {
// 	return (
// 		<section id="work" className="relative">
// 			<div className="pt-18">
// 				<SectionBadge label="Selected Work" icon={Sparkle} iconClassName="text-[#00de51]" />

// 				<h2 className="font-apfel font-normal text-[clamp(1.5rem,3vw,2rem)] leading-[1.2] tracking-[-0.02em] text-[#FFFFFFB8] max-w-2xl mb-12">
// 					A selection of products I&apos;ve designed and shipped — from multi-role mobile
// 					workflows to real-time AI experiences.
// 				</h2>

// 				<div className="flex flex-col gap-16">
// 					{projects.map((project) => (
// 						<article key={project.id} className="work-card">
// 							<div className="rounded-[24px] bg-linear-to-b from-white/8 to-white/4 p-1 shadow-[0_0.5px_0.5px_rgba(0,0,0,0.06),0_1px_1px_-0.5px_rgba(0,0,0,0.06),0_3px_3px_-1.5px_rgba(0,0,0,0.06),0_5px_5px_-2.5px_rgba(0,0,0,0.12),inset_0_0.5px_0.5px_rgba(255,255,255,0.08),inset_0_1px_3px_rgba(255,255,255,0.03),inset_0_-4px_12px_rgba(255,255,255,0.04)]">
// 								<div className="relative aspect-16/10 w-full overflow-hidden rounded-[10px] bg-[#0f0f0f]">
// 									<Image
// 										src={project.image}
// 										alt={project.title}
// 										fill
// 										sizes="(max-width: 760px) 100vw, 708px"
// 										className="object-cover"
// 									/>
// 								</div>

// 								<div className="flex flex-col gap-6 px-5 py-6 min-[600px]:flex-row min-[600px]:items-end min-[600px]:justify-between">
// 									<div className="min-w-0">
// 										<h3 className="font-apfel text-lg font-medium text-[#FFFFFFB8] tracking-[-0.01em] mb-2">
// 											{project.title}
// 										</h3>
// 										<p className="text-sm text-[#FFFFFF8F] leading-relaxed max-w-md">
// 											{project.description}
// 										</p>
// 									</div>

// 									<Link
// 										href={project.href}
// 										className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#FFFFFFB8] transition-colors duration-200 hover:text-[#00de51]"
// 									>
// 										<span className="border-b border-current pb-0.5">
// 											Explore project
// 										</span>
// 										<ArrowUpRight
// 											size={15}
// 											className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
// 										/>
// 									</Link>
// 								</div>
// 							</div>
// 						</article>
// 					))}
// 				</div>
// 			</div>
// 		</section>
// 	);
// }
