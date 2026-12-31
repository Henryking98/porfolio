'use client';

import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { useWorkStore } from '@/stores/workStore';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Separator } from '../ui/separator';
import { PillButton } from '../atom/PillButton';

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
			gsap.to(el, {
				opacity: 1,
				visibility: 'visible',
				duration: 0.5,
				ease: 'power2.out',
			});
		} else {
			gsap.to(el, {
				opacity: 0,
				visibility: 'hidden',
				duration: 0.4,
				ease: 'power2.inOut',
			});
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

			const timer = setTimeout(() => setDisplayedProject(null), 500);
			return () => clearTimeout(timer);
		}

		if (activeProject.id === displayedProject?.id) return;

		const image = imageRef.current;
		const content = contentRef.current;

		// First time showing a project
		if (!displayedProject || !hasInitializedRef.current) {
			hasInitializedRef.current = true;

			const raf = requestAnimationFrame(() => {
				setDisplayedProject(activeProject);

				requestAnimationFrame(() => {
					const newImage = imageRef.current;
					const newContent = contentRef.current;

					if (!newImage || !newContent) return;

					if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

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
			});

			return () => cancelAnimationFrame(raf);
		}

		// Swap between projects
		if (!image || !content) return;

		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			const raf = requestAnimationFrame(() => setDisplayedProject(activeProject));
			return () => cancelAnimationFrame(raf);
		}

		gsap.killTweensOf([image, content]);

		gsap.to(image, {
			scale: 1.1,
			filter: 'blur(12px)',
			opacity: 0,
			duration: 0.4,
			ease: 'power2.in',
			onComplete: () => {
				setDisplayedProject(activeProject);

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
			className="fixed left-0 top-0 z-40 h-svh w-[min(40vw,32.5rem)] p-5 py-7.5 opacity-0 invisible max-lg:hidden" 
		>
			<div className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-white/5 p-1.5 backdrop-blur-md">
				<div className="relative z-0 min-h-0 w-full flex-1 overflow-hidden rounded-xl bg-[#0f0f0f]">
					{project && (
						<>
							{/* Image layer */}
							<div
								ref={imageRef}
								className="absolute inset-0 will-change-transform"
								style={{ filter: 'blur(0px)' }}
							>
								{project.image && (
									<Image
										src={project.image}
										alt={project.title}
										fill
										priority
										sizes="(max-width: 760px) 100vw, 36vw"
										className="scale-110 object-cover blur-[0.1875rem]"
									/>
								)}
							</div>

							{/* Dark overlay for text readability */}
							<div
								aria-hidden="true"
								className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0f0f0f] via-[#0f0f0f]/80 to-[#0f0f0f]/25"
							/>

							{/* Project content */}
							<div
								ref={contentRef}
								className="absolute inset-0 flex flex-col justify-between p-8 max-[1200px]:p-6"
							>
								{/* Project role */}
								<div className="inline-flex w-fit flex-col gap-1 rounded-lg border border-white/10 bg-black/40 px-3.5 py-2.5 backdrop-blur-md">
									<span className="text-[0.5625rem] font-medium uppercase tracking-[0.18em] text-white/45">
										Your role
									</span>
									<p className="text-xs font-medium tracking-wide text-[#FFFFFFB8]">
										{project.role}
									</p>
								</div>

								{/* Project details */}
								<div>
									<h4 className="mb-3 font-apfel text-[clamp(1.75rem,2.5vw,2.25rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#FFFFFFD9]">
										{project.title}
									</h4>

									<p className="mb-5 text-sm leading-relaxed text-[#FFFFFFA6]">
										{project.description}
									</p>

									{/* Technologies */}
									<div className="mb-6 flex flex-wrap gap-1.5">
										{project.tech.map((tech) => (
											<span
												key={tech}
												className="rounded-full border border-white/12 bg-white/8 px-2.5 py-1 text-xs text-[#FFFFFFB8]"
											>
												{tech}
											</span>
										))}
									</div>

									<Separator className="my-6 h-px bg-[#FFFFFF20]" />

									{/* Actions */}
									<div className="flex flex-wrap items-center gap-5">
										<PillButton href={project.href}>View Projects</PillButton>

										<a
											href="#contact"
											className="cursor__hoverable group inline-flex items-center gap-2 text-sm text-[#b8c5cf] transition-colors duration-300 hover:text-white"
										>
											Let&apos;s talk
											<ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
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

// 'use client';

// import Image from 'next/image';
// import { ArrowUpRight } from 'lucide-react';
// import { useWorkStore } from '@/stores/workStore';
// import { useEffect, useRef, useState } from 'react';
// import gsap from 'gsap';
// import { Separator } from '../ui/separator';
// import { PillButton } from '../atom/PillButton';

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
// 					scale: 1.1,
// 					filter: 'blur(12px)',
// 					opacity: 0,
// 					duration: 0.5,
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

// 			const raf = requestAnimationFrame(() => {
// 				setDisplayedProject(activeProject);

// 				requestAnimationFrame(() => {
// 					const newImage = imageRef.current;
// 					const newContent = contentRef.current;

// 					if (!newImage || !newContent) return;

// 					if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

// 					gsap.fromTo(
// 						newImage,
// 						{ scale: 1.1, filter: 'blur(12px)', opacity: 0 },
// 						{
// 							scale: 1,
// 							filter: 'blur(0px)',
// 							opacity: 1,
// 							duration: 0.7,
// 							ease: 'power2.out',
// 						},
// 					);

// 					gsap.fromTo(
// 						newContent,
// 						{ opacity: 0, y: 30 },
// 						{
// 							opacity: 1,
// 							y: 0,
// 							duration: 0.6,
// 							ease: 'power2.out',
// 							delay: 0.15,
// 						},
// 					);
// 				});
// 			});

// 			return () => cancelAnimationFrame(raf);
// 		}

// 		// Swap between projects
// 		if (!image || !content) return;

// 		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
// 			const raf = requestAnimationFrame(() => setDisplayedProject(activeProject));
// 			return () => cancelAnimationFrame(raf);
// 		}

// 		gsap.killTweensOf([image, content]);

// 		gsap.to(image, {
// 			scale: 1.1,
// 			filter: 'blur(12px)',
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
// 						{ scale: 1.1, filter: 'blur(12px)', opacity: 0, y: 20 },
// 						{
// 							scale: 1,
// 							filter: 'blur(0px)',
// 							opacity: 1,
// 							y: 0,
// 							duration: 0.6,
// 							ease: 'power2.out',
// 						},
// 					);
// 				});
// 			},
// 		});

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

// 	return (
// 		<aside
// 			ref={containerRef}
// 			className="fixed left-0 top-0 z-40 h-svh w-[min(40vw,520px)] p-5 py-7.5 opacity-0 invisible max-[1200px]:w-[42vw] max-[760px]:hidden"
// 		>
// 			<div className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-white/5 p-1.5 backdrop-blur-md">
// 				<div className="relative z-0 min-h-0 w-full flex-1 overflow-hidden rounded-xl bg-[#0f0f0f]">
// 					{project && (
// 						<>
// 							{/* Image layer */}
// 							<div
// 								ref={imageRef}
// 								className="absolute inset-0 will-change-transform"
// 								style={{ filter: 'blur(0px)' }}
// 							>
// 								{project.image && (
// 									<Image
// 										src={project.image}
// 										alt={project.title}
// 										fill
// 										priority
// 										sizes="(max-width: 760px) 100vw, 36vw"
// 										className="scale-110 object-cover blur-[3px]"
// 									/>
// 								)}
// 							</div>

// 							{/* Dark overlay for text readability */}
// 							<div
// 								aria-hidden="true"
// 								className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0f0f0f] via-[#0f0f0f]/80 to-[#0f0f0f]/25"
// 							/>

// 							{/* Project content */}
// 							<div
// 								ref={contentRef}
// 								className="absolute inset-0 flex flex-col justify-between p-8 max-[1200px]:p-6"
// 							>
// 								{/* Project role */}
// 								<div className="inline-flex w-fit flex-col gap-1 rounded-lg border border-white/10 bg-black/40 px-3.5 py-2.5 backdrop-blur-md">
// 									<span className="text-[9px] font-medium uppercase tracking-[0.18em] text-white/45">
// 										Your role
// 									</span>
// 									<p className="text-xs font-medium tracking-wide text-[#FFFFFFB8]">
// 										{project.role}
// 									</p>
// 								</div>

// 								{/* Project details */}
// 								<div>
// 									<h4 className="mb-3 font-apfel text-[clamp(1.75rem,2.5vw,2.25rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#FFFFFFD9]">
// 										{project.title}
// 									</h4>

// 									<p className="mb-5 text-sm leading-relaxed text-[#FFFFFFA6]">
// 										{project.description}
// 									</p>

// 									{/* Technologies */}
// 									<div className="mb-6 flex flex-wrap gap-1.5">
// 										{project.tech.map((tech) => (
// 											<span
// 												key={tech}
// 												className="rounded-full border border-white/12 bg-white/8 px-2.5 py-1 text-xs text-[#FFFFFFB8]"
// 											>
// 												{tech}
// 											</span>
// 										))}
// 									</div>

// 									<Separator className="my-6 h-px bg-[#FFFFFF20]" />

// 									{/* Actions */}
// 									<div className="flex flex-wrap items-center gap-5">
// 										<PillButton href={project.href}>View Projects</PillButton>

// 										<a
// 											href="#contact"
// 											className="cursor__hoverable group inline-flex items-center gap-2 text-sm text-[#b8c5cf] transition-colors duration-300 hover:text-white"
// 										>
// 											Let&apos;s talk
// 											<ArrowUpRight
// 												size={14}
// 												className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
// 											/>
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
