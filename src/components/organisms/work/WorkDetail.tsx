'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Project } from '@/lib/projects';
import { Separator } from '@/components/ui/separator';
import { WorkTabs } from './WorkTabs';
import { WorkDetailFooter } from './WorkDetailsFooter';
import { Logo } from '@/components/atom/Logo';
import { WorkDetailNav } from './WorkDetailNav';

gsap.registerPlugin(ScrollTrigger);

type WorkDetailProps = {
	project: Project;
	prev: Project | null;
	next: Project | null;
};

function galleryAspect(aspect: string): string {
	switch (aspect) {
		case 'portrait':
			return '3 / 4';
		case 'landscape':
			return '16 / 10';
		case 'square':
			return '1 / 1';
		case 'tall':
			return '2 / 3';
		case 'wide':
			return '21 / 9';
		default:
			return '4 / 3';
	}
}

export function WorkDetail({ project, prev, next }: WorkDetailProps) {
	const asideRef = useRef<HTMLElement>(null);
	const galleryRef = useRef<HTMLDivElement>(null);
	const headerRef = useRef<HTMLDivElement>(null);
	const identityRef = useRef<HTMLDivElement>(null);
	const roleRef = useRef<HTMLDivElement>(null);
	const stackRef = useRef<HTMLDivElement>(null);
	const tabsRef = useRef<HTMLDivElement>(null);
	const navRef = useRef<HTMLDivElement>(null);

	useGSAP(() => {
		const aside = asideRef.current;
		const gallery = galleryRef.current;
		if (!aside || !gallery) return;

		// ── Pin (desktop only) ──
		const mm = gsap.matchMedia();

		mm.add('(min-width: 901px)', () => {
			const st = ScrollTrigger.create({
				trigger: aside,
				start: 'bottom bottom',
				endTrigger: gallery,
				end: 'bottom bottom',
				pin: aside,
				pinSpacing: false,
				anticipatePin: 1,
				invalidateOnRefresh: true,
			});

			return () => {
				st.kill();
			};
		});

		// ── Entrance — aside blocks ──
		const asideBlocks: Array<{
			ref: React.RefObject<HTMLElement | null>;
			y: number;
			duration: number;
		}> = [
			{ ref: headerRef, y: -12, duration: 0.5 },
			{ ref: identityRef, y: 16, duration: 0.6 },
			{ ref: roleRef, y: 14, duration: 0.5 },
			{ ref: stackRef, y: 14, duration: 0.5 },
			{ ref: tabsRef, y: 16, duration: 0.6 },
			{ ref: navRef, y: 14, duration: 0.5 },
		];

		asideBlocks.forEach(({ ref, y, duration }) => {
			const el = ref.current;
			if (!el) return;

			gsap.fromTo(
				el,
				{ opacity: 0, y },
				{
					opacity: 1,
					y: 0,
					duration,
					ease: 'power3.out',
					scrollTrigger: {
						trigger: el,
						start: 'top 96%',
						toggleActions: 'play none none reverse',
					},
				},
			);
		});

		// ── Entrance — gallery images ──
		const imageEls = gallery.querySelectorAll<HTMLElement>('.gallery-item');

		imageEls.forEach((el) => {
			gsap.fromTo(
				el,
				{ opacity: 0, y: 28, scale: 0.97 },
				{
					opacity: 1,
					y: 0,
					scale: 1,
					duration: 0.8,
					ease: 'power3.out',
					scrollTrigger: {
						trigger: el,
						start: 'top 96%',
						toggleActions: 'play none none reverse',
					},
				},
			);
		});

		return () => {
			mm.revert();
		};
	}, []);

	return (
		<main className="relative isolate min-h-screen w-full bg-[#090A09]">
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
			>
				<div className="absolute top-[-12%] left-[-18%] h-212.5 w-212.5 rounded-full bg-[radial-gradient(circle,rgba(0,222,81,0.025)_0%,rgba(0,222,81,0.008)_42%,transparent_72%)] blur-[100px]" />

				<div className="absolute top-[42%] right-[-25%] h-225 w-225 rounded-full bg-[radial-gradient(circle,rgba(135,145,135,0.025)_0%,rgba(135,145,135,0.007)_45%,transparent_72%)] blur-[110px]" />

				<div className="absolute bottom-[-5%] left-[-20%] h-175 w-175 rounded-full bg-[radial-gradient(circle,rgba(0,222,81,0.015)_0%,transparent_70%)] blur-[100px]" />

				<div className="absolute inset-0 bg-linear-to-b from-transparent via-[#090A09]/6 to-[#090A09]/25" />
			</div>

			{/* Main layout: 2-col grid on ≥901px; flex column on mobile */}
			<div className="relative z-10 mx-auto flex w-full max-w-[1700px] flex-col gap-0 px-4 sm:px-6 lg:grid lg:grid-cols-[minmax(300px,0.36fr)_minmax(0,0.64fr)] lg:items-start lg:gap-10 lg:px-8">
				<aside ref={asideRef} className="flex flex-col justify-between py-6 lg:py-10">
					<div className="lg:pr-2">
						{/* Header */}
						<div ref={headerRef} className="flex flex-col items-start gap-6 lg:gap-8">
							<Link
								href="/"
								aria-label="Back to portfolio"
								className="inline-flex cursor__hoverable"
							>
								<Logo alt="logo" />
							</Link>

							<Link
								href="/work"
								className="group inline-flex cursor__hoverable items-center gap-2 text-xs! font-normal uppercase tracking-[0.08em] text-[#FFFFFF70] transition-colors duration-300 hover:text-[#00de51]"
							>
								<ArrowLeft
									size={12}
									strokeWidth={1.5}
									className="transition-transform duration-300 group-hover:-translate-x-1"
								/>
								Back to work
							</Link>

							<Separator className="w-full bg-white/15" />
						</div>

						{/* Project identity */}
						<div ref={identityRef} className="mt-8 lg:mt-12">
							<h1 className="font-apfel text-[clamp(1.75rem,5vw,3rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#FFFFFFB8]">
								{project.title}
							</h1>

							{project.tagline && (
								<p className="mt-3 max-w-md text-sm leading-relaxed text-[#FFFFFF8F] lg:text-base">
									{project.tagline}
								</p>
							)}
						</div>

						{project.websiteUrl && (
							<a
								href={project.websiteUrl}
								target="_blank"
								rel="noopener noreferrer"
								className="group mt-5 inline-flex cursor__hoverable items-center gap-2 rounded-full border border-white/15 bg-white/3 px-4 py-2.5 text-xs font-medium text-[#FFFFFFB8] transition-all duration-300 hover:border-[#00de51]/40 hover:bg-[#00de51]/6 hover:text-white lg:mt-6"
							>
								Visit Website
								<ArrowUpRight
									size={14}
									strokeWidth={1.5}
									className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
								/>
							</a>
						)}

						{/* Role and contributions */}
						{project.role.length > 0 && (
							<div ref={roleRef} className="mt-7 lg:mt-9">
								<p className="mb-3 text-[10px] font-medium uppercase tracking-[0.12em] text-[#FFFFFF50]">
									ROLE & CONTRIBUTIONS
								</p>

								<ul className="space-y-2">
									{project.role.map((role) => (
										<li
											key={role}
											className="cursor__hoverable flex items-start gap-2 text-xs leading-relaxed text-[#FFFFFF8F] lg:text-sm"
										>
											<span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#00de51]/60" />
											{role}
										</li>
									))}
								</ul>
							</div>
						)}

						{/* Technology stack */}
						{project.techStack.length > 0 && (
							<div ref={stackRef} className="mt-6 lg:mt-8">
								<p className="mb-3 text-[11px] font-medium uppercase tracking-[0.12em] text-[#FFFFFF50]">
									TECHNOLOGY STACK
								</p>

								<div className="flex flex-wrap gap-2">
									{project.techStack.map((technology) => (
										<span
											key={technology}
											className="rounded-md border border-white/10 bg-white/2.5 px-2.5 py-1.5 text-[11px] text-[#FFFFFF8F] transition-colors duration-300 hover:border-[#00de51]/30 hover:text-[#FFFFFFB8]"
										>
											{technology}
										</span>
									))}
								</div>
							</div>
						)}

						<Separator className="my-7 bg-white/15 lg:my-9" />

						{/* Project breakdown */}
						{project.sections.length > 0 && (
							<div ref={tabsRef} className="min-w-0">
								<WorkTabs sections={project.sections} />
							</div>
						)}
					</div>

					{/* Desktop — nav at the bottom of the aside (unchanged position) */}
					{/* <div ref={navRef} className="mt-8 hidden lg:block lg:mt-10">
						<WorkDetailNav prev={prev} next={next} />
					</div> */}
					{/* Desktop nav — inline at the bottom of the aside */}
					<div ref={navRef} className="mt-8 hidden lg:block lg:mt-10">
						<WorkDetailNav prev={prev} next={next} />
					</div>

					{/* <div ref={navRef} className="mt-8 border-t border-[#FFFFFF14] pt-5 lg:mt-10">
						<p className="mb-5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#FFFFFF50]">
							Explore More Projects
						</p>

						<div className="flex flex-col gap-5 sm:flex-row sm:gap-6 lg:flex-col lg:gap-5">
							{prev ? (
								<Link
									href={prev.href}
									className="group flex cursor__hoverable items-center justify-between gap-4 sm:flex-1 lg:flex-none"
								>
									<div className="flex min-w-0 items-center gap-3">
										<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#FFFFFF70] transition-all duration-300 group-hover:border-[#00de51]/40 group-hover:text-[#00de51]">
											<ArrowLeft
												size={13}
												strokeWidth={1.5}
												className="transition-transform duration-300 group-hover:-translate-x-0.5"
											/>
										</span>

										<div className="min-w-0">
											<p className="mb-1 text-[9px] font-medium uppercase tracking-widest text-[#FFFFFF45]">
												Previous Project
											</p>

											<p className="truncate text-xs text-[#FFFFFF8F] transition-colors duration-300 group-hover:text-[#FFFFFFC7]">
												{prev.title}
											</p>
										</div>
									</div>
								</Link>
							) : (
								<div className="flex items-center gap-3 opacity-30 sm:flex-1 lg:flex-none">
									<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#FFFFFF70]">
										<ArrowLeft size={13} strokeWidth={1.5} />
									</span>

									<div>
										<p className="mb-1 text-[9px] font-medium uppercase tracking-widest text-[#FFFFFF45]">
											Previous Project
										</p>
										<p className="text-xs text-[#FFFFFF70]">
											No previous project
										</p>
									</div>
								</div>
							)}

							{next ? (
								<Link
									href={next.href}
									className="group flex cursor__hoverable items-center justify-between gap-4 sm:flex-1 lg:flex-none"
								>
									<div className="flex min-w-0 items-center gap-3">
										<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#FFFFFF70] transition-all duration-300 group-hover:border-[#00de51]/40 group-hover:text-[#00de51]">
											<ArrowRight
												size={13}
												strokeWidth={1.5}
												className="transition-transform duration-300 group-hover:translate-x-0.5"
											/>
										</span>

										<div className="min-w-0">
											<p className="mb-1 text-[9px] font-medium uppercase tracking-widest text-[#FFFFFF45]">
												Next Project
											</p>

											<p className="truncate text-xs text-[#FFFFFF8F] transition-colors duration-300 group-hover:text-[#FFFFFFC7]">
												{next.title}
											</p>
										</div>
									</div>
								</Link>
							) : (
								<div className="flex items-center gap-3 opacity-30 sm:flex-1 lg:flex-none">
									<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#FFFFFF70]">
										<ArrowRight size={13} strokeWidth={1.5} />
									</span>

									<div>
										<p className="mb-1 text-[9px] font-medium uppercase tracking-widest text-[#FFFFFF45]">
											Next Project
										</p>
										<p className="text-xs text-[#FFFFFF70]">No next project</p>
									</div>
								</div>
							)}
						</div>
					</div> */}
				</aside>

				{/* RIGHT: project gallery */}
				<div ref={galleryRef} className="min-w-0 pt-2 pb-8 lg:py-10">
					{project.gallery.length > 0 && (
						<div className="flex flex-col gap-5 lg:gap-7">
							{project.gallery.map((img, index) => (
								<div
									key={`${img.src}-${index}`}
									className={`gallery-item relative isolate w-full overflow-hidden rounded-lg ${
										img.withBg
											? 'bg-[#0D100E] shadow-[0_24px_80px_rgba(0,0,0,0.28)]'
											: ''
									}`}
									style={{ aspectRatio: galleryAspect(img.aspect) }}
								>
									{img.withBg && (
										<>
											<div
												aria-hidden="true"
												className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_45%,rgba(0,222,81,0.10)_0%,rgba(0,222,81,0.035)_38%,transparent_72%)]"
											/>
											<div
												aria-hidden="true"
												className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_90%,rgba(255,255,255,0.045),transparent_45%)]"
											/>
										</>
									)}

									<Image
										src={img.src}
										alt={img.alt}
										fill
										sizes="(max-width: 900px) 100vw, 64vw"
										className={
											img.withBg
												? 'object-contain px-6 py-3 sm:px-10 sm:py-4 lg:px-12 lg:py-4'
												: 'object-contain'
										}
									/>
								</div>
							))}
						</div>
					)}
				</div>

				{/* Mobile — nav after the gallery */}
				{/* Mobile sticky bar — render once at page level, fixed to bottom */}
				<WorkDetailNav prev={prev} next={next} />
				{/* <div className="lg:hidden">
					<WorkDetailNav prev={prev} next={next} />
				</div> */}
			</div>
			<WorkDetailFooter />
		</main>
	);
}
// 'use client';

// import { useRef } from 'react';
// import Image from 'next/image';
// import Link from 'next/link';
// import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
// import { useGSAP } from '@gsap/react';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import type { Project } from '@/lib/projects';
// import { Separator } from '@/components/ui/separator';
// import { WorkTabs } from './WorkTabs';
// import { WorkDetailFooter } from './WorkDetailsFooter';
// import { Logo } from '@/components/atom/Logo';

// gsap.registerPlugin(ScrollTrigger);

// type WorkDetailProps = {
// 	project: Project;
// 	prev: Project | null;
// 	next: Project | null;
// };

// function galleryAspect(aspect: string): string {
// 	switch (aspect) {
// 		case 'portrait':
// 			return '3 / 4';
// 		case 'landscape':
// 			return '16 / 10';
// 		case 'square':
// 			return '1 / 1';
// 		case 'tall':
// 			return '2 / 3';
// 		case 'wide':
// 			return '21 / 9';
// 		default:
// 			return '4 / 3';
// 	}
// }

// export function WorkDetail({ project, prev, next }: WorkDetailProps) {
// 	const asideRef = useRef<HTMLElement>(null);
// 	const galleryRef = useRef<HTMLDivElement>(null);
// 	const headerRef = useRef<HTMLDivElement>(null);
// 	const identityRef = useRef<HTMLDivElement>(null);
// 	const roleRef = useRef<HTMLDivElement>(null);
// 	const stackRef = useRef<HTMLDivElement>(null);
// 	const tabsRef = useRef<HTMLDivElement>(null);
// 	const navRef = useRef<HTMLDivElement>(null);

// 	useGSAP(() => {
// 		const aside = asideRef.current;

//         console.log('GALLERY:', project.gallery);

// 		const gallery = galleryRef.current;
// 		if (!aside || !gallery) return;

// 		// ── Pin ──
// 		const mm = gsap.matchMedia();

// 		mm.add('(min-width: 901px)', () => {
// 			const st = ScrollTrigger.create({
// 				trigger: aside,
// 				start: 'bottom bottom',
// 				endTrigger: gallery,
// 				end: 'bottom bottom',
// 				pin: aside,
// 				pinSpacing: false,
// 				anticipatePin: 1,
// 				invalidateOnRefresh: true,
// 			});

// 			return () => {
// 				st.kill();
// 			};
// 		});

// 		// ── Entrance — aside blocks animate individually as they scroll into view ──
// 		const asideBlocks: Array<{
// 			ref: React.RefObject<HTMLElement | null>;
// 			y: number;
// 			duration: number;
// 		}> = [
// 			{ ref: headerRef, y: -12, duration: 0.5 },
// 			{ ref: identityRef, y: 16, duration: 0.6 },
// 			{ ref: roleRef, y: 14, duration: 0.5 },
// 			{ ref: stackRef, y: 14, duration: 0.5 },
// 			{ ref: tabsRef, y: 16, duration: 0.6 },
// 			{ ref: navRef, y: 14, duration: 0.5 },
// 		];

// 		asideBlocks.forEach(({ ref, y, duration }) => {
// 			const el = ref.current;
// 			if (!el) return;

// 			gsap.fromTo(
// 				el,
// 				{ opacity: 0, y },
// 				{
// 					opacity: 1,
// 					y: 0,
// 					duration,
// 					ease: 'power3.out',
// 					scrollTrigger: {
// 						trigger: el,
// 						start: 'top 96%',
// 						toggleActions: 'play none none reverse',
// 					},
// 				},
// 			);
// 		});

// 		// ── Entrance — each gallery image has its own ScrollTrigger ──
// 		const imageEls = gallery.querySelectorAll<HTMLElement>('.gallery-item');

// 		imageEls.forEach((el) => {
// 			gsap.fromTo(
// 				el,
// 				{ opacity: 0, y: 28, scale: 0.97 },
// 				{
// 					opacity: 1,
// 					y: 0,
// 					scale: 1,
// 					duration: 0.8,
// 					ease: 'power3.out',
// 					scrollTrigger: {
// 						trigger: el,
// 						start: 'top 96%',
// 						toggleActions: 'play none none reverse',
// 					},
// 				},
// 			);
// 		});

// 		return () => {
// 			mm.revert();
// 		};
// 	}, []);

// 	return (
// 		<main className="relative isolate min-h-screen w-full bg-[#090A09]">
// 			<div
// 				aria-hidden="true"
// 				className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
// 			>
// 				<div className="absolute top-[-12%] left-[-18%] h-212.5 w-212.5 rounded-full bg-[radial-gradient(circle,rgba(0,222,81,0.025)_0%,rgba(0,222,81,0.008)_42%,transparent_72%)] blur-[100px]" />

// 				<div className="absolute top-[42%] right-[-25%] h-225 w-225 rounded-full bg-[radial-gradient(circle,rgba(135,145,135,0.025)_0%,rgba(135,145,135,0.007)_45%,transparent_72%)] blur-[110px]" />

// 				<div className="absolute bottom-[-5%] left-[-20%] h-175 w-175 rounded-full bg-[radial-gradient(circle,rgba(0,222,81,0.015)_0%,transparent_70%)] blur-[100px]" />

// 				<div className="absolute inset-0 bg-linear-to-b from-transparent via-[#090A09]/6 to-[#090A09]/25" />
// 			</div>

// 			{/* Main two-column layout */}
// 			<div className="relative z-10 mx-auto grid w-full max-w-[1700px] grid-cols-[minmax(300px,0.36fr)_minmax(0,0.64fr)] items-start gap-10 px-8 max-[1100px]:gap-7 max-[900px]:grid-cols-1 max-[900px]:gap-10">
// 				<aside
// 					ref={asideRef}
// 					className="flex flex-col justify-between py-10 max-[900px]:static max-[900px]:h-auto max-[900px]:py-8"
// 				>
// 					<div className="pr-2">
// 						{/* Header */}
// 						<div ref={headerRef} className="flex flex-col items-start gap-8">
// 							<Link
// 								href="/"
// 								aria-label="Back to portfolio"
// 								className="inline-flex cursor__hoverable"
// 							>
// 								<Logo alt="logo"/>
// 							</Link>

// 							<Link
// 								href="/work"
// 								className="group inline-flex cursor__hoverable items-center gap-2 text-xs! font-normal uppercase tracking-[0.08em] text-[#FFFFFF70] transition-colors duration-300 hover:text-[#00de51]"
// 							>
// 								<ArrowLeft
// 									size={12}
// 									strokeWidth={1.5}
// 									className="transition-transform duration-300 group-hover:-translate-x-1"
// 								/>
// 								Back to work
// 							</Link>

// 							<Separator className="w-full bg-white/15" />
// 						</div>

// 						{/* Project identity */}
// 						<div ref={identityRef} className="mt-12">
// 							<h1 className="font-apfel text-[clamp(2rem,3.5vw,3rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#FFFFFFB8]">
// 								{project.title}
// 							</h1>

// 							{project.tagline && (
// 								<p className="mt-3 max-w-md text-sm leading-relaxed text-[#FFFFFF8F]">
// 									{project.tagline}
// 								</p>
// 							)}
// 						</div>

// 						{project.websiteUrl && (
// 							<a
// 								href={project.websiteUrl}
// 								target="_blank"
// 								rel="noopener noreferrer"
// 								className="group mt-6 inline-flex cursor__hoverable items-center gap-2 rounded-full border border-white/15 bg-white/3 px-4 py-2.5 text-xs font-medium text-[#FFFFFFB8] transition-all duration-300 hover:border-[#00de51]/40 hover:bg-[#00de51]/6 hover:text-white"
// 							>
// 								Visit Website
// 								<ArrowUpRight
// 									size={14}
// 									strokeWidth={1.5}
// 									className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
// 								/>
// 							</a>
// 						)}

// 						{/* Role and contributions */}
// 						{project.role.length > 0 && (
// 							<div ref={roleRef} className="mt-9">
// 								<p className="mb-3 text-[10px] font-medium uppercase tracking-[0.12em] text-[#FFFFFF50]">
// 									ROLE & CONTRIBUTIONS
// 								</p>

// 								<ul className="space-y-2">
// 									{project.role.map((role) => (
// 										<li
// 											key={role}
// 											className="cursor__hoverable flex items-center gap-2 text-xs text-[#FFFFFF8F]"
// 										>
// 											<span className="h-1 w-1 shrink-0 rounded-full bg-[#00de51]/60" />
// 											{role}
// 										</li>
// 									))}
// 								</ul>
// 							</div>
// 						)}

// 						{/* Technology stack */}
// 						{project.techStack.length > 0 && (
// 							<div ref={stackRef} className="mt-8">
// 								<p className="mb-3 text-[11px] font-medium uppercase tracking-[0.12em] text-[#FFFFFF50]">
// 									TECHNOLOGY STACK
// 								</p>

// 								<div className="flex flex-wrap gap-2">
// 									{project.techStack.map((technology) => (
// 										<span
// 											key={technology}
// 											className="rounded-md border border-white/10 bg-white/2.5 px-2.5 py-1.5 text-[11px] text-[#FFFFFF8F] transition-colors duration-300 hover:border-[#00de51]/30 hover:text-[#FFFFFFB8]"
// 										>
// 											{technology}
// 										</span>
// 									))}
// 								</div>
// 							</div>
// 						)}

// 						<Separator className="my-9 bg-white/15" />

// 						{/* Project breakdown */}
// 						{project.sections.length > 0 && (
// 							<div ref={tabsRef}>
// 								<WorkTabs sections={project.sections} />
// 							</div>
// 						)}
// 					</div>

// 					{/* Previous / Next navigation */}
// 					<div ref={navRef} className="mt-10 border-t border-[#FFFFFF14] pt-5">
// 						<p className="mb-5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#FFFFFF50]">
// 							Explore More Projects
// 						</p>

// 						<div className="flex flex-col gap-5">
// 							{/* Previous project */}
// 							{prev ? (
// 								<Link
// 									href={prev.href}
// 									className="group flex cursor__hoverable items-center justify-between gap-4"
// 								>
// 									<div className="flex min-w-0 items-center gap-3">
// 										<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#FFFFFF70] transition-all duration-300 group-hover:border-[#00de51]/40 group-hover:text-[#00de51]">
// 											<ArrowLeft
// 												size={13}
// 												strokeWidth={1.5}
// 												className="transition-transform duration-300 group-hover:-translate-x-0.5"
// 											/>
// 										</span>

// 										<div className="min-w-0">
// 											<p className="mb-1 text-[9px] font-medium uppercase tracking-widest text-[#FFFFFF45]">
// 												Previous Project
// 											</p>

// 											<p className="truncate text-xs text-[#FFFFFF8F] transition-colors duration-300 group-hover:text-[#FFFFFFC7]">
// 												{prev.title}
// 											</p>
// 										</div>
// 									</div>
// 								</Link>
// 							) : (
// 								<div className="flex items-center gap-3 opacity-30">
// 									<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#FFFFFF70]">
// 										<ArrowLeft size={13} strokeWidth={1.5} />
// 									</span>

// 									<div>
// 										<p className="mb-1 text-[9px] font-medium uppercase tracking-widest text-[#FFFFFF45]">
// 											Previous Project
// 										</p>
// 										<p className="text-xs text-[#FFFFFF70]">
// 											No previous project
// 										</p>
// 									</div>
// 								</div>
// 							)}

// 							{/* Next project */}
// 							{next ? (
// 								<Link
// 									href={next.href}
// 									className="group flex cursor__hoverable items-center justify-between gap-4"
// 								>
// 									<div className="flex min-w-0 items-center gap-3">
// 										<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#FFFFFF70] transition-all duration-300 group-hover:border-[#00de51]/40 group-hover:text-[#00de51]">
// 											<ArrowRight
// 												size={13}
// 												strokeWidth={1.5}
// 												className="transition-transform duration-300 group-hover:translate-x-0.5"
// 											/>
// 										</span>

// 										<div className="min-w-0">
// 											<p className="mb-1 text-[9px] font-medium uppercase tracking-widest text-[#FFFFFF45]">
// 												Next Project
// 											</p>

// 											<p className="truncate text-xs text-[#FFFFFF8F] transition-colors duration-300 group-hover:text-[#FFFFFFC7]">
// 												{next.title}
// 											</p>
// 										</div>
// 									</div>
// 								</Link>
// 							) : (
// 								<div className="flex items-center gap-3 opacity-30">
// 									<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#FFFFFF70]">
// 										<ArrowRight size={13} strokeWidth={1.5} />
// 									</span>

// 									<div>
// 										<p className="mb-1 text-[9px] font-medium uppercase tracking-widest text-[#FFFFFF45]">
// 											Next Project
// 										</p>
// 										<p className="text-xs text-[#FFFFFF70]">No next project</p>
// 									</div>
// 								</div>
// 							)}
// 						</div>
// 					</div>
// 				</aside>

// 				{/* RIGHT: project gallery */}
// 				<div ref={galleryRef} className="min-w-0 py-10 max-[900px]:py-4">
// 					{project.gallery.length > 0 && (
// 						<div className="flex flex-col">
// 							{project.gallery.map((img, index) => (
// 								<div
// 									key={`${img.src}-${index}`}
// 									className={`gallery-item relative isolate w-full overflow-hidden rounded-xs ${
// 										img.withBg
// 											? 'bg-[#0D100E] shadow-[0_24px_80px_rgba(0,0,0,0.28)]'
// 											: ''
// 									}`}
// 									style={{ aspectRatio: galleryAspect(img.aspect) }}
// 								>
// 									{img.withBg && (
// 										<>
// 											<div
// 												aria-hidden="true"
// 												className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_45%,rgba(0,222,81,0.10)_0%,rgba(0,222,81,0.035)_38%,transparent_72%)]"
// 											/>
// 											<div
// 												aria-hidden="true"
// 												className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_90%,rgba(255,255,255,0.045),transparent_45%)]"
// 											/>
// 										</>
// 									)}

// 									<Image
// 										src={img.src}
// 										alt={img.alt}
// 										fill
// 										sizes="(max-width: 900px) 100vw, 64vw"
// 										className={
// 											img.withBg
// 												? 'object-contain px-12 py-4 rounded-xl!'
// 												: 'object-contain rounded-xl!'
// 										}
// 									/>
// 								</div>
// 							))}
// 						</div>
// 					)}
// 				</div>
// 			</div>
// 			<WorkDetailFooter />
// 		</main>
// 	);
// }
