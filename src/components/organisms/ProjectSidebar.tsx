// 'use client';

// import Image from 'next/image';
// import { ArrowUpRight } from 'lucide-react';
// import { useWorkStore } from '@/stores/workStore';
// import { useEffect, useRef, useState } from 'react';
// import gsap from 'gsap';
// import { Separator } from '../ui/separator';

// export function ProjectSidebar() {
// 	const activeProject = useWorkStore((s) => s.activeProject);
// 	const containerRef = useRef<HTMLElement>(null);
// 	const imageRef = useRef<HTMLDivElement>(null);
// 	const contentRef = useRef<HTMLDivElement>(null);
// 	const [displayedProject, setDisplayedProject] = useState(activeProject);

// 	const hasInitializedRef = useRef(false);

// 	// Fade container in/out
// 	useEffect(() => {
// 		const el = containerRef.current;
// 		if (!el) return;

// 		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
// 			gsap.set(el, {
// 				opacity: activeProject ? 1 : 0,
// 				visibility: activeProject ? 'visible' : 'hidden',
// 			});
// 			return;
// 		}

// 		gsap.killTweensOf(el);

// 		if (activeProject) {
// 			gsap.to(el, {
// 				opacity: 1,
// 				visibility: 'visible',
// 				duration: 0.5,
// 				ease: 'power2.out',
// 			});
// 		} else {
// 			gsap.to(el, {
// 				opacity: 0,
// 				visibility: 'hidden',
// 				duration: 0.4,
// 				ease: 'power2.inOut',
// 			});
// 		}
// 	}, [activeProject]);

// 	// Swap animations
// 	useEffect(() => {
// 		if (!activeProject) {
// 			hasInitializedRef.current = false;

// 			const image = imageRef.current;
// 			const content = contentRef.current;

// 			if (
// 				image &&
// 				content &&
// 				!window.matchMedia('(prefers-reduced-motion: reduce)').matches
// 			) {
// 				gsap.killTweensOf([image, content]);

// 				gsap.to(image, {
// 					scale: 1.08,
// 					filter: 'blur(10px) brightness(0.65)',
// 					opacity: 0,
// 					duration: 0.45,
// 					ease: 'power2.in',
// 				});

// 				gsap.to(content, {
// 					opacity: 0,
// 					y: 30,
// 					duration: 0.4,
// 					ease: 'power2.in',
// 				});
// 			}

// 			const timer = setTimeout(() => setDisplayedProject(null), 500);
// 			return () => clearTimeout(timer);
// 		}

// 		if (activeProject.id === displayedProject?.id) return;

// 		const image = imageRef.current;
// 		const content = contentRef.current;

// 		// First time showing a project
// 		if (!displayedProject || !hasInitializedRef.current) {
// 			hasInitializedRef.current = true;

// 			let raf = 0;
// 			let raf2 = 0;

// 			raf = requestAnimationFrame(() => {
// 				setDisplayedProject(activeProject);

// 				raf2 = requestAnimationFrame(() => {
// 					const newImage = imageRef.current;
// 					const newContent = contentRef.current;

// 					if (!newImage || !newContent) return;

// 					if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
// 						return;
// 					}

// 					gsap.fromTo(
// 						newImage,
// 						{
// 							scale: 1.1,
// 							filter: 'blur(10px) brightness(0.7)',
// 							opacity: 0,
// 						},
// 						{
// 							scale: 1.02,
// 							filter: 'blur(0px) brightness(1)',
// 							opacity: 1,
// 							duration: 0.8,
// 							ease: 'power3.out',
// 						},
// 					);

// 					gsap.fromTo(
// 						newContent,
// 						{ opacity: 0, y: 30 },
// 						{
// 							opacity: 1,
// 							y: 0,
// 							duration: 0.65,
// 							ease: 'power3.out',
// 							delay: 0.15,
// 						},
// 					);
// 				});
// 			});

// 			return () => {
// 				cancelAnimationFrame(raf);
// 				cancelAnimationFrame(raf2);
// 			};
// 		}

// 		// Swap between projects
// 		if (!image || !content) return;

// 		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
// 			const raf = requestAnimationFrame(() => setDisplayedProject(activeProject));
// 			return () => cancelAnimationFrame(raf);
// 		}

// 		gsap.killTweensOf([image, content]);

// 		// Image transitions out, then the next project enters
// 		gsap.to(image, {
// 			scale: 1.08,
// 			filter: 'blur(10px) brightness(0.65)',
// 			opacity: 0,
// 			duration: 0.4,
// 			ease: 'power2.in',
// 			onComplete: () => {
// 				setDisplayedProject(activeProject);

// 				requestAnimationFrame(() => {
// 					const newImage = imageRef.current;
// 					if (!newImage) return;

// 					gsap.fromTo(
// 						newImage,
// 						{
// 							scale: 1.1,
// 							filter: 'blur(10px) brightness(0.7)',
// 							opacity: 0,
// 						},
// 						{
// 							scale: 1.02,
// 							filter: 'blur(0px) brightness(1)',
// 							opacity: 1,
// 							duration: 0.8,
// 							ease: 'power3.out',
// 						},
// 					);
// 				});
// 			},
// 		});

// 		// Content transitions out and back in
// 		gsap.to(content, {
// 			opacity: 0,
// 			y: 20,
// 			duration: 0.3,
// 			ease: 'power2.in',
// 			onComplete: () => {
// 				requestAnimationFrame(() => {
// 					const newContent = contentRef.current;
// 					if (!newContent) return;

// 					gsap.fromTo(
// 						newContent,
// 						{ opacity: 0, y: -20 },
// 						{
// 							opacity: 1,
// 							y: 0,
// 							duration: 0.6,
// 							ease: 'power2.out',
// 							delay: 0.1,
// 						},
// 					);
// 				});
// 			},
// 		});
// 	}, [activeProject, displayedProject]);

// 	const project = displayedProject;

// 	// Project order matches the WorkHighLights section
// 	const projectIndex = project
// 		? ['property-rental', 'course-platform', 'business-advisor'].indexOf(project.id) + 1
// 		: 0;

// 	const projectNumber = String(projectIndex).padStart(2, '0');

// 	return (
// 		<aside
// 			ref={containerRef}
// 			className="fixed left-0 top-0 z-40 h-svh w-[min(40vw,520px)] p-5 py-7.5 max-[1200px]:w-[42vw] max-[760px]:hidden opacity-0 invisible"
// 		>
// 			<div className="relative flex h-full flex-col overflow-hidden rounded-[24px] bg-linear-to-b from-white/8 to-white/4 p-1.5 shadow-[0_0.5px_0.5px_0_rgba(0,0,0,0.0588),0_1px_1px_-0.5px_rgba(0,0,0,0.0588),0_3px_3px_-1.5px_rgba(0,0,0,0.0588),0_5px_5px_-2.5px_rgba(0,0,0,0.1216),inset_0_0.5px_0.5px_0_rgba(255,255,255,0.0784),inset_0_1px_3px_0_rgba(255,255,255,0.0314),inset_0_-4px_12px_0_rgba(255,255,255,0.0392)] backdrop-blur-md">
// 				<div className="relative z-0 flex-1 min-h-0 w-full overflow-hidden rounded-[18px] bg-[#0f0f0f]">
// 					{project && (
// 						<>
// 							{/* Image layer */}
// 							<div
// 								ref={imageRef}
// 								className="absolute inset-0 will-change-transform"
// 								style={{
// 									filter: 'blur(0px)',
// 								}}
// 							>
// 								<Image
// 									src={project.image}
// 									alt={project.title}
// 									fill
// 									priority
// 									sizes="(max-width: 760px) 100vw, 36vw"
// 									className="object-cover"
// 								/>
// 							</div>

// 							{/* Image gradient */}
// 							<div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0b0d0b] via-[#0b0d0b]/65 via-45% to-[#0b0d0b]/10" />

// 							{/* Project content */}
// 							<div
// 								ref={contentRef}
// 								className="absolute inset-0 flex flex-col justify-between p-8 max-[1200px]:p-6"
// 							>
// 								{/* Editorial project information */}
// 								<div className="flex items-start justify-between gap-4">
// 									<div className="flex items-center gap-3">
// 										<span className="relative flex h-2 w-2 shrink-0">
// 											<span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00de51]/50" />
// 											<span className="relative inline-flex h-2 w-2 rounded-full bg-[#00de51]" />
// 										</span>

// 										<div className="flex flex-col gap-1">
// 											<p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#00de51]">
// 												Selected Project
// 											</p>
// 											<p className="text-xs uppercase tracking-[0.12em] text-white/55">
// 												{project.role}
// 											</p>
// 										</div>
// 									</div>

// 									<span className="font-apfel text-sm tracking-wider text-white/50">
// 										{projectNumber}
// 										<span className="mx-1.5 text-white/25">/</span>
// 										03
// 									</span>
// 								</div>

// 								{/* Project details */}
// 								<div>
// 									<h4 className="mb-3 font-apfel text-[clamp(1.75rem,2.5vw,2.25rem)] font-medium leading-[1.1] tracking-[-0.02em] text-white">
// 										{project.title}
// 									</h4>

// 									<p className="mb-5 text-sm leading-relaxed text-white/65">
// 										{project.description}
// 									</p>

// 									<div className="mb-6 flex flex-wrap gap-1.5">
// 										{project.tech.map((tech) => (
// 											<span
// 												key={tech}
// 												className="rounded-full border border-white/12 bg-white/8 px-2.5 py-1 text-xs text-white/75 backdrop-blur-sm"
// 											>
// 												{tech}
// 											</span>
// 										))}
// 									</div>

// 									<Separator className="my-8 h-px bg-white/10" />

// 									<div className="flex items-center gap-2">
// 										<a
// 											href={project.href}
// 											aria-label={`View ${project.title}`}
// 											className="group flex h-10 aspect-square items-center justify-center rounded-full bg-[#00de51] transition-transform duration-200 hover:scale-105"
// 										>
// 											<ArrowUpRight
// 												size={18}
// 												className="text-[#0f0f0f] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
// 											/>
// 										</a>

// 										<a
// 											href={project.href}
// 											className="flex h-10 items-center justify-center rounded-full bg-[#00de51] px-5 text-sm font-medium text-[#0f0f0f] transition-all duration-200 hover:bg-[#00de51]/90"
// 										>
// 											Read Case Study
// 										</a>

// 										<a
// 											href="#contact"
// 											className="ml-3.5 flex items-center gap-3 text-sm text-[#b8c5cf] transition-colors duration-200 hover:text-[#00de51]"
// 										>
// 											Let&apos;s talk
// 										</a>
// 									</div>
// 								</div>
// 							</div>
// 						</>
// 					)}
// 				</div>
// 			</div>
// 		</aside>
// 	);
// }

'use client';

import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { useWorkStore } from '@/stores/workStore';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Separator } from '../ui/separator';

export function ProjectSidebar() {
	const activeProject = useWorkStore((s) => s.activeProject);
	const containerRef = useRef<HTMLElement>(null);
	const imageRef = useRef<HTMLDivElement>(null);
	const contentRef = useRef<HTMLDivElement>(null);
	const [displayedProject, setDisplayedProject] = useState(activeProject);

	const hasInitializedRef = useRef(false);

	// Fade container in/out
	useEffect(() => {
		const el = containerRef.current;
		if (!el) return;

		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			gsap.set(el, {
				opacity: activeProject ? 1 : 0,
				visibility: activeProject ? 'visible' : 'hidden',
			});
			return;
		}

		gsap.killTweensOf(el);

		if (activeProject) {
			gsap.to(el, { opacity: 1, visibility: 'visible', duration: 0.5, ease: 'power2.out' });
		} else {
			gsap.to(el, { opacity: 0, visibility: 'hidden', duration: 0.4, ease: 'power2.inOut' });
		}
	}, [activeProject]);

	// Swap animations
	useEffect(() => {
		if (!activeProject) {
			hasInitializedRef.current = false;

			const image = imageRef.current;
			const content = contentRef.current;

			if (
				image &&
				content &&
				!window.matchMedia('(prefers-reduced-motion: reduce)').matches
			) {
				// Animate content out as profile card fades in
				gsap.killTweensOf([image, content]);

				gsap.to(image, {
					scale: 1.1,
					filter: 'blur(12px)',
					opacity: 0,
					duration: 0.5,
					ease: 'power2.in',
				});

				gsap.to(content, {
					opacity: 0,
					y: 30,
					duration: 0.4,
					ease: 'power2.in',
				});
			}

			// Clear displayedProject after the fade out completes
			const timer = setTimeout(() => setDisplayedProject(null), 500);
			return () => clearTimeout(timer);
		}
		if (activeProject.id === displayedProject?.id) return;

		const image = imageRef.current;
		const content = contentRef.current;

		// ── FIRST TIME SHOWING (no previous project to swap from) ──
		if (!displayedProject || !hasInitializedRef.current) {
			hasInitializedRef.current = true;

			// Set displayedProject so the JSX renders the new project
			const raf = requestAnimationFrame(() => {
				setDisplayedProject(activeProject);

				// After React commits the new project, animate it IN
				const raf2 = requestAnimationFrame(() => {
					const newImage = imageRef.current;
					const newContent = contentRef.current;
					if (!newImage || !newContent) return;

					if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

					// Image animates in from blur + slight scale up
					gsap.fromTo(
						newImage,
						{ scale: 1.1, filter: 'blur(12px)', opacity: 0 },
						{
							scale: 1,
							filter: 'blur(0px)',
							opacity: 1,
							duration: 0.7,
							ease: 'power2.out',
						},
					);

					// Content slides in from below
					gsap.fromTo(
						newContent,
						{ opacity: 0, y: 30 },
						{
							opacity: 1,
							y: 0,
							duration: 0.6,
							ease: 'power2.out',
							delay: 0.15,
						},
					);
				});
				requestAnimationFrame(() => cancelAnimationFrame(raf2));
			});
			return () => cancelAnimationFrame(raf);
		}

		// ── SWAPPING FROM ONE PROJECT TO ANOTHER ──
		if (!image || !content) return;

		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			const raf = requestAnimationFrame(() => setDisplayedProject(activeProject));
			return () => cancelAnimationFrame(raf);
		}

		gsap.killTweensOf([image, content]);

		// Image: scale up + blur + fade out, then swap, then fade in
		gsap.to(image, {
			scale: 1.1,
			filter: 'blur(12px)',
			opacity: 0,
			duration: 0.4,
			ease: 'power2.in',
			onComplete: () => {
				setDisplayedProject(activeProject);
				// After React commits, fade the new image in
				requestAnimationFrame(() => {
					const newImage = imageRef.current;
					if (!newImage) return;
					gsap.fromTo(
						newImage,
						{ scale: 1.1, filter: 'blur(12px)', opacity: 0, y: 20 },
						{
							scale: 1,
							filter: 'blur(0px)',
							opacity: 1,
							y: 0,
							duration: 0.6,
							ease: 'power2.out',
						},
					);
				});
			},
		});

		// Content: slide down + fade out, then slide in from above
		gsap.to(content, {
			opacity: 0,
			y: 20,
			duration: 0.3,
			ease: 'power2.in',
			onComplete: () => {
				requestAnimationFrame(() => {
					const newContent = contentRef.current;
					if (!newContent) return;
					gsap.fromTo(
						newContent,
						{ opacity: 0, y: -20 },
						{
							opacity: 1,
							y: 0,
							duration: 0.6,
							ease: 'power2.out',
							delay: 0.1,
						},
					);
				});
			},
		});
	}, [activeProject, displayedProject]);

	const project = displayedProject;

	return (
		<aside
			ref={containerRef}
			className="fixed left-0 top-0 z-40 h-svh w-[min(40vw,520px)] p-5 py-7.5 max-[1200px]:w-[42vw] max-[760px]:hidden opacity-0 invisible"
		>
			<div className="relative flex h-full flex-col rounded-[24px] bg-linear-to-b from-white/8 to-white/4 p-1.5 shadow-[0_0.5px_0.5px_0_rgba(0,0,0,0.0588),0_1px_1px_-0.5px_rgba(0,0,0,0.0588),0_3px_3px_-1.5px_rgba(0,0,0,0.0588),0_5px_5px_-2.5px_rgba(0,0,0,0.1216),inset_0_0.5px_0.5px_0_rgba(255,255,255,0.0784),inset_0_1px_3px_0_rgba(255,255,255,0.0314),inset_0_-4px_12px_0_rgba(255,255,255,0.0392)] backdrop-blur-md overflow-hidden">
				<div className="relative z-0 w-full flex-1 min-h-0 overflow-hidden rounded-[18px] bg-[#0f0f0f]">
					{project && (
						<>
							{/* Image layer */}
							<div
								ref={imageRef}
								className="absolute inset-0 will-change-transform"
								style={{ filter: 'blur(0px)' }}
							>
								<Image
									src={project.image}
									alt={project.title}
									fill
									priority
									sizes="(max-width: 760px) 100vw, 36vw"
									className="object-cover scale-105"
								/>
							</div>

							{/* gradient overlay */}
							<div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0f0f0f] from-5% via-[#0f0f0f]/85 via-40% to-transparent to-70%" />

							{/* Content */}
							<div
								ref={contentRef}
								className="absolute inset-0 flex flex-col justify-between p-8 max-[1200px]:p-6"
							>
								<div className="inline-flex w-fit flex-col gap-1 rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 px-4 py-3">
									<p className="text-[#00de51] text-xs font-semibold uppercase tracking-[0.15em]">
										Featured Project
									</p>
									<p className="text-[#FFFFFFB8] text-xs uppercase tracking-widest">
										{project.role}
									</p>
								</div>

								<div>
									<h4 className="font-apfel text-[clamp(1.75rem,2.5vw,2.25rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#FFFFFFB8] mb-3">
										{project.title}
									</h4>
									<p className="text-sm text-[#FFFFFF8F] leading-relaxed mb-5">
										{project.description}
									</p>
									<div className="flex flex-wrap gap-1.5 mb-6">
										{project.tech.map((tech) => (
											<span
												key={tech}
												className="rounded-full bg-white/8 border border-white/12 px-2.5 py-1 text-xs text-[#FFFFFFB8] backdrop-blur-sm"
											>
												{tech}
											</span>
										))}
									</div>
									<Separator className="bg-[#FFFFFF14] my-8 h-px" />

									<div className="flex items-center gap-2">
										<a
											href={project.href}
											aria-label={`View ${project.title}`}
											className="cursor__hoverable group flex h-10 aspect-[1] items-center justify-center rounded-full bg-[#00de51] transition-transform duration-200 hover:scale-105"
										>
											<ArrowUpRight
												size={18}
												className="text-[#0F0F0F] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
											/>
										</a>
										<a
											href={project.href}
											className="magnetic cursor__hoverable flex h-10 items-center justify-center rounded-[28px] px-5 text-sm bg-[#00de51] text-[#0F0F0F]! font-medium transition-all duration-200 hover:bg-[#00de51]/90"
										>
											Read Case Study
										</a>
										<a
											href="#contact"
											className="cursor__hoverable ml-3.5 flex items-center gap-3 text-sm text-[#b8c5cf] transition-colors duration-200 hover:text-[#00de51]"
										>
											Let&apos;s talk
										</a>
									</div>
								</div>
							</div>
						</>
					)}
				</div>
			</div>
		</aside>
	);
}
