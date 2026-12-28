// 'use client';

// import Image from 'next/image';
// import Link from 'next/link';
// import { ArrowUpRight } from 'lucide-react';
// import type { Project, ProjectPos } from '@/lib/projects';

// const alignClass: Record<ProjectPos, string> = {
// 	left: 'mr-auto',
// 	right: 'ml-auto',
// 	center: 'mx-auto',
// };

// type ProjectCardsProps = {
// 	projects: Project[];
// };

// export function ProjectCards({ projects }: ProjectCardsProps) {
// 	return (
// 		<main
// 			id="projects-grid"
// 			className="relative z-10 mx-auto flex w-full max-w-[1540px] flex-col gap-24 px-[5%] py-24 pb-40 sm:gap-28 sm:px-[6%] lg:gap-36 lg:py-32 lg:pb-48"
// 		>
// 			{projects.map((p) => (
// 				<article
// 					key={p.id}
// 					data-pos={p.pos}
// 					data-project-id={p.id}
// 					className={`project-card w-full ${alignClass[p.pos]}`}
// 					style={{
// 						width: 'min(100%, 632px)',
// 					}}
// 				>
// 					<div className="card-thumb relative mb-7 overflow-hidden rounded-2xl sm:mb-8">
// 						<Link
// 							href={p.href}
// 							aria-label={`Open ${p.title}`}
// 							className="thumb-link block"
// 						>
// 							<div
// 								className="relative w-full"
// 								// style={{ aspectRatio: '1440 / 690' }}
// 								// style={{ aspectRatio: '16 / 10' }}
// 								style={{
// 									aspectRatio: '3 / 2',
// 								}}
// 								// style={{
// 								// 	height: 'clamp(280px, 60vw, 436px)',
// 								// }}
// 							>
// 								<div
// 									className="card-bg absolute inset-0 bg-[#111]"
// 									style={{
// 										opacity: 0,
// 										transition: 'opacity 0.6s cubic-bezier(0.22, 1, 0, 1)',
// 									}}
// 								/>

// 								<div className="card-image-wrap absolute inset-0">
// 									{p.image && (
// 										<Image
// 											src={p.image}
// 											alt={p.title}
// 											fill
// 											sizes="(max-width: 768px) 100vw, 632px"
// 											className="object-covcer"
// 										/>
// 									)}
// 								</div>
// 							</div>
// 						</Link>
// 					</div>

// 					<div className="card-info flex flex-col gap-3 sm:gap-4">
// 						<div className="flex items-center justify-between gap-4">
// 							<h2 className="font-apfel text-[clamp(1.25rem,1.8vw,1.5rem)] font-medium leading-[1.15] tracking-[-0.035em] text-[#FFFFFFD9]">
// 								{p.title}
// 							</h2>

// 							<Link
// 								href={p.href}
// 								aria-label={`View ${p.title}`}
// 								className="cursor__hoverable group inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.035] py-1.5 pl-3 pr-2 text-[9px] font-medium uppercase tracking-[0.04em] text-[#FFFFFFA6] transition-colors hover:text-[#00de51]"
// 							>
// 								View Project
// 								<span className="grid size-[22px] place-items-center rounded-full border border-white/12 bg-white/4.5">
// 									<ArrowUpRight
// 										size={12}
// 										className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
// 									/>
// 								</span>
// 							</Link>
// 						</div>

// 						<p className="max-w-xl text-[12px] leading-[1.8] tracking-[0.005em] text-[#FFFFFF85] sm:text-[13px] text-balance">
// 							{p.description}
// 						</p>
// 					</div>
// 				</article>
// 			))}
// 		</main>
// 	);
// }

// 'use client';

// import Image from 'next/image';
// import Link from 'next/link';
// import { ArrowUpRight } from 'lucide-react';
// import type { Project, ProjectPos } from '@/lib/projects';

// const alignClass: Record<ProjectPos, string> = {
// 	left: 'mr-auto',
// 	right: 'ml-auto',
// 	center: 'mx-auto',
// };

// type ProjectCardsProps = {
// 	projects: Project[];
// };

// export function ProjectCards({ projects }: ProjectCardsProps) {
// 	return (
// 		<main
// 			id="projects-grid"
// 			className="relative z-10 mx-auto flex w-full max-w-[1540px] flex-col gap-24 px-[5%] py-24 pb-40 sm:gap-28 sm:px-[6%] lg:gap-36 lg:py-32 lg:pb-48"
// 		>
// 			{projects.map((p) => (
// 				<article
// 					key={p.id}
// 					data-pos={p.pos}
// 					data-project-id={p.id}
// 					className={`project-card w-full ${alignClass[p.pos]}`}
// 					style={{
// 						width: 'min(100%, 632px)',
// 					}}
// 				>
// 					<div className="card-thumb relative mb-7 overflow-hidden rounded-2xl sm:mb-8">
// 						<Link
// 							href={p.href}
// 							aria-label={`Open ${p.title}`}
// 							className="thumb-link block"
// 						>
// 							<div
// 								className="relative w-full"
// 								style={{
// 									aspectRatio: '16 / 10',
// 								}}
// 								// style={{
// 								// 	aspectRatio: '3 / 2',
// 								// }}
// 								// style={{
// 								// 	height: 'clamp(280px, 60vw, 436px)',
// 								// }}
// 							>
// 								<div
// 									className="card-bg absolute inset-0 bg-[#111]"
// 									style={{
// 										opacity: 0,
// 										transition: 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
// 									}}
// 								/>

// 								<div className="card-image-wrap absolute inset-0">
// 									{p.image && (
// 										<Image
// 											src={p.image}
// 											alt={p.title}
// 											fill
// 											sizes="(max-width: 768px) 100vw, 632px"
// 											className="object-covcer"
// 										/>
// 									)}
// 								</div>
// 							</div>
// 						</Link>
// 					</div>

// 					<div className="card-info flex flex-col gap-4 sm:gap-5">
// 						<div className="flex items-center justify-between gap-4">
// 							<h2 className="font-apfel text-[clamp(1.4rem,2.4vw,1.85rem)] font-medium leading-[1.1] tracking-[-0.035em] text-[#FFFFFFD9]">
// 								{p.title}
// 							</h2>

// 							<Link
// 								href={p.href}
// 								aria-label={`View ${p.title}`}
// 								className="cursor__hoverable group inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.035] py-1.5 pl-3.5 pr-2 text-[10px] font-medium uppercase tracking-[0.02em] text-[#FFFFFFA6] transition-colors hover:text-[#00de51]"
// 							>
// 								View Project
// 								<span className="grid size-6 place-items-center rounded-full border border-white/12 bg-white/4.5">
// 									<ArrowUpRight
// 										size={12}
// 										className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
// 									/>
// 								</span>
// 							</Link>
// 						</div>

// 						<p className="max-w-xl text-[14px] leading-[1.85] tracking-[0.005em] text-[#FFFFFF85] sm:text-[15px] text-balance">
// 							{p.description}
// 						</p>
// 					</div>
// 				</article>
// 			))}
// 		</main>
// 	);
// }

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
			className="relative z-10 mx-auto flex w-full max-w-[1540px] flex-col gap-24 px-[5%] py-24 pb-40 sm:gap-28 sm:px-[6%] lg:gap-36 lg:py-32 lg:pb-48"
		>
			{projects.map((p) => (
				<article
					key={p.id}
					data-pos={p.pos}
					data-project-id={p.id}
					className={`project-card w-full ${alignClass[p.pos]}`}
					style={{
						width: 'min(100%, 632px)',
					}}
				>
					<div className="card-thumb relative mb-7 overflow-hidden rounded-2xl sm:mb-8">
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
						<div className="flex items-start justify-between gap-4">
							<h2 className="font-apfel text-[clamp(1.15rem,1.7vw,1.35rem)] font-medium leading-[1.2] tracking-tight text-[#FFFFFFD9] uppercase">
								{p.title}
							</h2>

							<Link
								href={p.href}
								aria-label={`View ${p.title}`}
								className="cursor__hoverable group mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/2 py-1 pl-2.5 pr-1.5 text-[10px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF99] transition-all duration-300 hover:border-[#00de51]/40 hover:bg-[#00de51]/8 hover:text-[#00de51]"
							>
								<span className="text-sm">View Project</span>
								<ArrowUpRight
									size={12}
									strokeWidth={1.6}
									className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
								/>
							</Link>
						</div>

						<p className="text-[13.5px] leading-[1.75] tracking-[0.005em] text-[#FFFFFF80] sm:text-[14px] text-balance">
							{p.description}
						</p>
					</div>
				</article>
			))}
		</main>
	);
}