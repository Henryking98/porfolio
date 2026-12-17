'use client';

import type { ComponentType } from 'react';
import { Radio, PenLine, Sparkles, Box, Layers } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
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
	SiSocketdotio,
	SiMapbox,
} from 'react-icons/si';
import { SectionBadge } from '../atom/SectionBadge';
import { useScrollReveal } from '@/hooks/useScrollReveal';

interface Tool {
	name: string;
	Icon: ComponentType<{ size?: number; className?: string }>;
}

interface StackGroup {
	category: string;
	summary: string;
	tools: Tool[];
}

const stack: StackGroup[] = [
	{
		category: 'Web & interfaces',
		summary: 'Application architecture, interfaces, state management and performance.',
		tools: [
			{ name: 'React', Icon: SiReact },
			{ name: 'Next.js', Icon: SiNextdotjs },
			{ name: 'TypeScript', Icon: SiTypescript },
			{ name: 'Tailwind', Icon: SiTailwindcss },
			{ name: 'Zustand', Icon: Box },
		],
	},
	{
		category: 'Mobile',
		summary: 'Cross-platform applications and native capabilities.',
		tools: [
			{ name: 'React Native', Icon: SiReact },
			{ name: 'Expo', Icon: SiExpo },
		],
	},
	{
		category: 'Backend & data',
		summary: 'APIs, databases, authentication and application services.',
		tools: [
			{ name: 'Node.js', Icon: SiNodedotjs },
			{ name: 'PostgreSQL', Icon: SiPostgresql },
			{ name: 'Appwrite', Icon: SiAppwrite },
		],
	},
	{
		category: 'Real-time & integrations',
		summary: 'Live communication, streaming, maps, payments and AI integrations.',
		tools: [
			{ name: 'SSE', Icon: Radio },
			{ name: 'Socket.io', Icon: SiSocketdotio },
			{ name: 'Mapbox', Icon: SiMapbox },
			{ name: 'DocuSign', Icon: PenLine },
			{ name: 'OpenAI', Icon: Sparkles },
			{ name: 'Stripe', Icon: SiStripe },
		],
	},
];

// Technologies used in the selected projects.
const projects = [
	{
		name: 'Property Rental',
		tech: ['React Native', 'TypeScript', 'SSE', 'Socket.io', 'Mapbox', 'DocuSign'],
	},
	{
		name: 'Course Platform',
		tech: ['React', 'Next.js', 'TypeScript', 'SSE', 'OpenAI', 'Tailwind'],
	},
	{
		name: 'Business Advisor',
		tech: ['React', 'SSE', 'OpenAI', 'Tailwind', 'Zustand'],
	},
];

export function TechStack() {
	const [selected, setSelected] = useState<string | null>(null);
	const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

	const used = projects.find((project) => project.name === selected)?.tech;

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

	useEffect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		const ctx = gsap.context(() => {
			rowRefs.current.forEach((row) => {
				if (!row) return;

				const chips = row.querySelectorAll('[data-chip]');

				const tl = gsap.timeline({
					scrollTrigger: {
						trigger: row,
						start: 'top 85%',
						toggleActions: 'play none none reverse',
					},
				});

				tl.fromTo(
					row,
					{ opacity: 0, y: 24 },
					{
						opacity: 1,
						y: 0,
						duration: 0.5,
						ease: 'power3.out',
					},
				).fromTo(
					chips,
					{ opacity: 0, y: 8 },
					{
						opacity: 1,
						y: 0,
						duration: 0.35,
						ease: 'power2.out',
						stagger: 0.04,
					},
					'<0.15',
				);
			});
		});

		return () => ctx.revert();
	}, []);

	return (
		<section id="tech-stack" className="@container relative">
			<div className="pt-18">
				<div ref={badgeRef}>
					<SectionBadge label="Tech Stack" icon={Layers} iconClassName="text-[#00de51]" />
				</div>

				<h2
					ref={headingRef}
					className="mb-6 max-w-[17em] text-balance font-apfel text-[clamp(1.85rem,4.5vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#FFFFFFB8]"
				>
					The technology behind what I build.
				</h2>

				<p ref={descriptionRef} className="mb-5 text-base leading-relaxed text-[#FFFFFF8F]">
					A closer look at the technologies used to bring these products to life.
				</p>

				<div className="mb-10 flex flex-wrap gap-2">
					{projects.map(({ name }) => {
						const isSelected = selected === name;

						return (
							<button
								key={name}
								type="button"
								aria-pressed={isSelected}
								onClick={() => setSelected(isSelected ? null : name)}
								className={`cursor__hoverable rounded-full border px-4 py-2 text-sm transition-all duration-200 ${
									isSelected
										? 'border-[#00de51]/50 bg-[#00de51]/10 text-white'
										: 'border-white/15 text-white/70 hover:border-white/30 hover:bg-white/5 hover:text-white'
								}`}
							>
								{name}
							</button>
						);
					})}
				</div>

				<div aria-live="polite" className="sr-only">
					{selected
						? `Showing technologies used in ${selected}.`
						: 'Showing all technologies.'}
				</div>

				{stack.map((group, index) => (
					<div
						key={group.category}
						ref={(el) => {
							rowRefs.current[index] = el;
						}}
						className="grid gap-4 border-t border-white/10 py-7 @min-[560px]:grid-cols-[13rem_1fr] @min-[560px]:gap-8"
					>
						<div>
							<h3 className="mb-2 font-apfel text-xl font-medium text-[#FFFFFFD9]">
								{group.category}
							</h3>

							<p className="max-w-xs text-sm leading-relaxed text-white/50">
								{group.summary}
							</p>
						</div>

						<ul className="flex flex-wrap content-start gap-2">
							{group.tools.map(({ name, Icon }) => {
								const isUsed = used?.includes(name);
								const isDimmed = Boolean(used && !isUsed);

								return (
									<li key={name} data-chip>
										<span
											className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-all duration-300 ${
												isUsed
													? 'border-[#00de51]/50 bg-[#00de51]/10 text-white'
													: 'border-white/10 text-white/75'
											} ${isDimmed ? 'opacity-30' : 'opacity-100'}`}
										>
											<Icon
												size={15}
												className={
													isUsed ? 'text-[#00de51]' : 'text-white/50'
												}
											/>

											{name}
										</span>
									</li>
								);
							})}
						</ul>
					</div>
				))}
			</div>
		</section>
	);
}
