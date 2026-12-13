'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projects, type ProjectPos } from '@/lib/projects';

const alignClass: Record<ProjectPos, string> = {
	left: 'mr-auto',
	right: 'ml-auto',
	center: 'mx-auto',
};

export function ProjectCards() {
	return (
		<main
			id="projects-grid"
			className="relative z-10 mx-auto flex w-full max-w-[1540px] flex-col gap-20 px-[4%] py-20 pb-40 lg:py-28"
		>
			{projects.map((p) => (
				<article
					key={p.id}
					data-pos={p.pos}
					data-project-id={p.id}
					className={`project-card w-full ${alignClass[p.pos]}`}
					style={{
						// Desktop: exact reference size. Mobile: fluid width.
						width: 'min(100%, 632px)',
					}}
				>
					<div className="card-thumb relative mb-6 overflow-hidden rounded-sm">
						<Link
							href={p.href}
							aria-label={`Open ${p.title}`}
							className="thumb-link block"
						>
							<div
								className="relative w-full"
								style={{
									height: 'clamp(280px, 60vw, 436px)',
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
									<Image
										src={p.image}
										alt={p.title}
										fill
										sizes="(max-width: 768px) 100vw, 632px"
										className="object-cover"
									/>
								</div>
							</div>
						</Link>
					</div>

					<div className="card-info flex flex-col gap-4">
						<div className="flex items-start justify-between gap-6">
							<h2 className="font-apfel text-[clamp(1.25rem,2vw,1.75rem)] font-medium leading-tight tracking-[-0.02em] text-[#FFFFFFB8]">
								{p.title}
							</h2>

							<Link
								href={p.href}
								className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs uppercase tracking-[0.15em] text-[#FFFFFF8F] transition-colors hover:text-[#00de51]"
							>
								Explore
								<ArrowUpRight
									size={14}
									className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
								/>
							</Link>
						</div>

						<p className="max-w-xl text-sm leading-relaxed text-[#FFFFFF8F]">
							{p.description}
						</p>
					</div>
				</article>
			))}
		</main>
	);
}
