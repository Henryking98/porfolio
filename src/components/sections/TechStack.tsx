'use client';

import type { ComponentType } from 'react';
import { Sparkle } from 'lucide-react';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
	SiReact,
	SiNextdotjs,
	SiTypescript,
	SiTailwindcss,
	SiExpo,
	SiNodedotjs,
	SiPostgresql,
	SiAppwrite,
	SiStripe,
	SiGit,
} from 'react-icons/si';
import { SectionBadge } from '../atom/SectionBadge';
import { useScrollReveal } from '@/hooks/useScrollReveal';

interface Tool {
	name: string;
	Icon: ComponentType<{ size?: number; className?: string }>;
}

interface StackGroup {
	category: string;
	tools: Tool[];
	summary: string;
}

const stack: StackGroup[] = [
	{
		category: 'Frontend',
		summary: 'Design systems, real-time UIs, performance-critical interfaces.',
		tools: [
			{ name: 'React', Icon: SiReact },
			{ name: 'Next.js', Icon: SiNextdotjs },
			{ name: 'TypeScript', Icon: SiTypescript },
			{ name: 'Tailwind', Icon: SiTailwindcss },
		],
	},
	{
		category: 'Mobile',
		summary: 'Cross-platform apps with native modules and real-time features.',
		tools: [
			{ name: 'React Native', Icon: SiReact },
			{ name: 'Expo', Icon: SiExpo },
		],
	},
	{
		category: 'Backend & Tooling',
		summary: 'APIs, real-time data, authentication, payments, and deployment.',
		tools: [
			{ name: 'Node.js', Icon: SiNodedotjs },
			{ name: 'Postgres', Icon: SiPostgresql },
			{ name: 'Appwrite', Icon: SiAppwrite },
			{ name: 'Stripe', Icon: SiStripe },
			{ name: 'Git', Icon: SiGit },
		],
	},
];

export function TechStack() {
	const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

	const badgeRef = useScrollReveal<HTMLDivElement>({
		mode: 'toggle',
		start: 'top 96%',
	});

	const headingRef = useScrollReveal<HTMLHeadingElement>({
		mode: 'toggle',
		start: 'top 96%',
		delay: 0.1,
	});

	useEffect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		const ctx = gsap.context(() => {
			cardRefs.current.forEach((card) => {
				if (!card) return;

				const chips = card.querySelectorAll('[data-chip]');
				const summary = card.querySelector('[data-summary]');

				// Per-card timeline: card → chips → summary, all tied to this card's scroll trigger
				const tl = gsap.timeline({
					scrollTrigger: {
						trigger: card,
						start: 'top 85%',
						toggleActions: 'play none none reverse',
					},
				});

				tl.fromTo(
					card,
					{ opacity: 0, y: 40 },
					{ opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
				);

				if (chips.length > 0) {
					tl.fromTo(
						chips,
						{ opacity: 0, y: 8, scale: 0.9 },
						{
							opacity: 1,
							y: 0,
							scale: 1,
							duration: 0.35,
							ease: 'power2.out',
							stagger: 0.04,
						},
						'<0.15',
					);
				}

				if (summary) {
					tl.fromTo(
						summary,
						{ opacity: 0, y: 8 },
						{ opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
						'<0.1',
					);
				}
			});
		});

		return () => ctx.revert();
	}, []);

	return (
		<section id="tech-stack" className="relative">
			<div className="pt-18">
				<div ref={badgeRef}>
					<SectionBadge
						label="Tech Stack"
						icon={Sparkle}
						iconClassName="text-[#00de51]"
					/>
				</div>

				<h2
					ref={headingRef}
					className="font-apfel font-medium text-[clamp(2rem,4vw,2.75rem)] leading-[1.05] tracking-[-0.02em] text-[#FFFFFFB8] mt-6 mb-12 text-balance"
				>
					The tools behind the work.
				</h2>

				<div className="flex flex-col gap-6">
					{stack.map((group, index) => (
						<div
							key={group.category}
							ref={(el) => {
								cardRefs.current[index] = el;
							}}
							className="rounded-[24px] bg-linear-to-b from-white/8 to-white/4 p-6 shadow-[0_0.5px_0.5px_rgba(0,0,0,0.06),0_1px_1px_-0.5px_rgba(0,0,0,0.06),0_3px_3px_-1.5px_rgba(0,0,0,0.06),0_5px_5px_-2.5px_rgba(0,0,0,0.12),inset_0_0.5px_0.5px_rgba(255,255,255,0.08),inset_0_1px_3px_rgba(255,255,255,0.03),inset_0_-4px_12px_rgba(255,255,255,0.04)] backdrop-blur-md"
						>
							<p className="text-xs font-medium uppercase tracking-[0.12em] text-[#FFFFFF5C] mb-4">
								{group.category}
							</p>

							<div className="flex flex-wrap gap-2 mb-4">
								{group.tools.map((tool) => {
									const Icon = tool.Icon;
									return (
										<div
											key={tool.name}
											data-chip
											className="group flex items-center gap-2 rounded-full bg-white/4 border border-white/8 px-3 py-1.5 transition-colors duration-200 hover:bg-white/8 hover:border-[#00de51]/30"
										>
											<Icon
												size={16}
												className="text-[#FFFFFF8F] opacity-80 group-hover:opacity-100 group-hover:text-[#00de51] transition-all duration-200"
											/>
											<span className="text-sm text-[#FFFFFFB8]">
												{tool.name}
											</span>
										</div>
									);
								})}
							</div>

							<p data-summary className="text-sm text-[#FFFFFF8F] leading-relaxed">
								{group.summary}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
