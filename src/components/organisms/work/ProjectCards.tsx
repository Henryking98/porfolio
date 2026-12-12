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
			className="relative z-10 flex w-full flex-col gap-20 px-[4%] py-20 pb-40 lg:py-28"
		>
			{projects.map((p) => (
				<article
					key={p.id}
					data-pos={p.pos}
					data-project-id={p.id}
					className={`project-card w-full md:w-[42%] ${alignClass[p.pos]}`}
				>
					<div className="card-thumb relative mb-6 overflow-hidden rounded-sm bg-[#111]">
						<Link
							href={p.href}
							aria-label={`Open ${p.title}`}
							className="thumb-link block"
						>
							<div className="relative h-[clamp(280px,32vw,460px)] w-full">
								<Image
									src={p.image}
									alt={p.title}
									fill
									sizes="(max-width: 768px) 90vw, 42vw"
									className="card-image object-cover"
									style={{
										opacity: 0,
										transition: 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
									}}
								/>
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
// 'use client';

// import { useEffect, useRef } from 'react';
// import Image from 'next/image';
// import Link from 'next/link';
// import { ArrowUpRight } from 'lucide-react';
// import { projects, type ProjectPos } from '@/lib/projects';

// const alignClass: Record<ProjectPos, string> = {
// 	left: 'mr-auto',
// 	right: 'ml-auto',
// 	center: 'mx-auto',
// };

// export function ProjectCards() {
// 	const gridRef = useRef<HTMLElement>(null);

// 	useEffect(() => {
// 		const grid = gridRef.current;
// 		if (!grid) return;

// 		const cards = grid.querySelectorAll<HTMLElement>('.project-card');
// 		if (!cards.length) return;

// 		const observer = new IntersectionObserver(
// 			(entries) => {
// 				for (const entry of entries) {
// 					if (entry.isIntersecting) {
// 						entry.target.classList.add('card-revealed');
// 						observer.unobserve(entry.target); // one-way reveal
// 					}
// 				}
// 			},
// 			{
// 				threshold: 0.14,
// 				rootMargin: '0px 0px -5% 0px',
// 			},
// 		);

// 		cards.forEach((card) => observer.observe(card));

// 		return () => observer.disconnect();
// 	}, []);

// 	return (
// 		<main
// 			ref={gridRef}
// 			id="projects-grid"
// 			className="relative z-10 flex w-full flex-col gap-20 px-[4%] py-20 pb-40 g:py-28"
// 		>
// 			{projects.map((p) => (
// 				<article
// 					key={p.id}
// 					data-pos={p.pos}
// 					className={`project-card w-full md:w-[42%] ${alignClass[p.pos]}`}
// 				>
// 					<div className="card-thumb relative mb-6 overflow-hidden rounded-sm">
// 						<Link
// 							href={p.href}
// 							aria-label={`Open ${p.title}`}
// 							className="thumb-link block"
// 						>
// 							<div className="relative h-[clamp(280px,32vw,460px)] w-full">
// 								<Image
// 									src={p.image}
// 									alt={p.title}
// 									fill
// 									sizes="(max-width: 768px) 90vw, 42vw"
// 									className="object-cover"
// 								/>
// 							</div>
// 						</Link>
// 					</div>

// 					<div className="card-info flex flex-col gap-4">
// 						<div className="flex items-start justify-between gap-6">
// 							<h2 className="font-apfel text-[clamp(1.25rem,2vw,1.75rem)] font-medium leading-tight tracking-[-0.02em] text-[#FFFFFFB8]">
// 								{p.title}
// 							</h2>

// 							<Link
// 								href={p.href}
// 								className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs uppercase tracking-[0.15em] text-[#FFFFFF8F] transition-colors hover:text-[#00de51]"
// 							>
// 								Explore
// 								<ArrowUpRight
// 									size={14}
// 									className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
// 								/>
// 							</Link>
// 						</div>

// 						<p className="max-w-xl text-sm leading-relaxed text-[#FFFFFF8F]">
// 							{p.description}
// 						</p>
// 					</div>
// 				</article>
// 			))}
// 		</main>
// 	);
// }
