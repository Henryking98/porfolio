'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Project, ProjectPos } from '@/lib/projects';

const alignClass: Record<ProjectPos, string> = {
	left: 'mr-auto',
	right: 'ml-auto',
	center: 'mx-auto',
};

type ProjectCardsProps = {
	projects: Project[];
};

export function ProjectCards({ projects }: ProjectCardsProps) {
	return (
		<main
			id="projects-grid"
			className="relative z-10 mx-auto flex w-full max-w-[96.25rem] flex-col gap-14 px-[5%] py-14 pb-24 sm:gap-28 sm:px-[6%] lg:gap-36 lg:py-32 lg:pb-48"
		>
			{projects.map((p) => (
				<article
					key={p.id}
					data-pos={p.pos}
					data-project-id={p.id}
					className={`project-card w-full ${alignClass[p.pos]}`}
					style={{
						width: 'min(100%, 39.5rem)',
					}}
				>
					<div className="card-thumb relative mb-5 overflow-hidden rounded-xl sm:mb-8 sm:rounded-2xl">
						<Link
							href={p.href}
							aria-label={`Open ${p.title}`}
							className="thumb-link block"
						>
							<div
								className="relative w-full"
								style={{
									aspectRatio: '16 / 10',
								}}
							>
								<div
									className="card-bg absolute inset-0 bg-[#111]"
									style={{
										opacity: 0,
										transition: 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
									}}
								/>

								<div className="card-image-wrap absolute inset-0">
									{p.image && (
										<Image
											src={p.image}
											alt={p.title}
											fill
											sizes="(max-width: 768px) 100vw, 632px"
											className="object-cover"
										/>
									)}
								</div>
							</div>
						</Link>
					</div>

					<div className="card-info flex flex-col gap-3 sm:gap-4">
						<div className="flex items-start justify-between gap-3 sm:gap-4">
							<h2 className="font-apfel text-[clamp(1.15rem,1.7vw,1.35rem)] font-medium leading-[1.2] tracking-tight text-[#FFFFFFD9] uppercase">
								{p.title}
							</h2>

							<Link
								href={p.href}
								aria-label={`View ${p.title}`}
								className="cursor__hoverable group mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/2 py-1 pl-2.5 pr-1.5 text-[0.625rem] font-medium uppercase tracking-[0.08em] text-[#FFFFFF99] transition-all duration-300 hover:border-[#00de51]/40 hover:bg-[#00de51]/8 hover:text-[#00de51]"
							>
								<span className="text-sm">View Project</span>
								<ArrowUpRight
									strokeWidth={1.6}
									className="size-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
								/>
							</Link>
						</div>

						<p className="text-[0.84375rem] leading-[1.75] tracking-[0.005em] text-[#FFFFFF80] sm:text-[0.875rem] text-balance">
							{p.description}
						</p>
					</div>
				</article>
			))}
		</main>
	);
}
