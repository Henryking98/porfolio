'use client';

import type { ComponentType } from 'react';
import { Sparkle } from 'lucide-react';
import {
	SiReact,
	SiNextdotjs,
	SiTypescript,
	SiTailwindcss,
	SiExpo,
	SiNodedotjs,
	SiPostgresql,
	SiPrisma,
	SiFigma,
	SiGit,
} from 'react-icons/si';
import { SectionBadge } from '../atom/SectionBadge';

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
		summary: 'APIs, SSE, data integration, deployment.',
		tools: [
			{ name: 'Node.js', Icon: SiNodedotjs },
			{ name: 'Postgres', Icon: SiPostgresql },
			{ name: 'Prisma', Icon: SiPrisma },
			{ name: 'Figma', Icon: SiFigma },
			{ name: 'Git', Icon: SiGit },
		],
	},
];

export function TechStack() {
	return (
		<section id="tech-stack" className="relative">
			<div className="pt-18">
				<SectionBadge label="Tech Stack" icon={Sparkle} iconClassName="text-[#00de51]" />

				<h2 className="font-apfel font-medium text-[clamp(2rem,4vw,2.75rem)] leading-[1.05] tracking-[-0.02em] text-[#FFFFFFB8] mt-6 mb-12 text-balance">
					The stack I build with.
				</h2>

				<div className="flex flex-col gap-6">
					{stack.map((group) => (
						<div
							key={group.category}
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
											className="group flex items-center gap-2 rounded-full bg-white/[0.04] border border-white/[0.08] px-3 py-1.5 transition-colors duration-200 hover:bg-white/[0.08] hover:border-[#00de51]/30"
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

							<p className="text-sm text-[#FFFFFF8F] leading-relaxed">
								{group.summary}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
