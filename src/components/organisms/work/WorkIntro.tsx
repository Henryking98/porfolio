'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useFloatImages } from '@/hooks/useFloatImages';
import { useLogoBands } from '@/hooks/useLogoBands';
import { WorkLogo } from './WorkLogo';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

const projects = [
	'/assets/images/work-1.webp',
	'/assets/images/work-2.webp',
	'/assets/images/work-3.png',
	'/assets/images/work-1.webp',
	'/assets/images/work-2.webp',
	'/assets/images/work-3.png',
	'/assets/images/work-1.webp',
	'/assets/images/work-2.webp',
];

export function WorkIntro() {
	const stageRef = useRef<HTMLDivElement>(null);
	const arrowRef = useRef<HTMLDivElement>(null);
	const progressRef = useRef(0);

	useFloatImages(stageRef, progressRef);
	useLogoBands(progressRef);

	useGSAP(
		() => {
			const stage = stageRef.current;
			if (!stage) return;

			// SVG entrance slide-in ──
			const t1 = stage.querySelector<SVGElement>('[data-logo="t1"]');
			const t2 = stage.querySelector<SVGElement>('[data-logo="t2"]');
			const t3 = stage.querySelector<SVGElement>('[data-logo="t3"]');

			if (t1 && t2 && t3) {
				const entrance = [
					{ el: t3, x: -120, y: 0, rotX: 0, rotY: -60, rotZ: 28, delay: 0 },
					{ el: t1, x: 120, y: 0, rotX: 0, rotY: 60, rotZ: -32, delay: 200 },
					{ el: t2, x: 0, y: 80, rotX: -50, rotY: 0, rotZ: -24, delay: 400 },
				];

				entrance.forEach(({ el, x, y, rotX, rotY, rotZ, delay }) => {
					gsap.set(el, {
						x,
						y,
						rotationX: rotX,
						rotationY: rotY,
						rotation: rotZ,
						scale: 1.5,
						autoAlpha: 0,
						transformOrigin: '50% 50%',
					});

					gsap.to(el, {
						x: 0,
						y: 0,
						rotationX: 0,
						rotationY: 0,
						rotation: 0,
						scale: 1,
						autoAlpha: 1,
						duration: 0.7,
						delay: delay / 1000,
						ease: 'power3.out',
					});
				});
			}

			// ── Stroke draw-in ──
			const drawPaths = stage.querySelectorAll<SVGPathElement>('path[data-draw]');
			drawPaths.forEach((path, i) => {
				const len = path.getTotalLength();
				if (!len || !isFinite(len)) return;

				gsap.set(path, {
					strokeDasharray: len,
					strokeDashoffset: len,
				});

				gsap.to(path, {
					strokeDashoffset: 0,
					duration: 0.9,
					delay: i * 0.2,
					ease: 'power2.inOut',
				});
			});

			// ── Arrow fade on scroll progress ──
			// Fades out as images start converging (progress > 0.05)
			// Fades back in only when images are fully back (progress < 0.05)
			const arrow = arrowRef.current;
			if (arrow) {
				gsap.set(arrow, { opacity: 1 });

				const arrowTween = gsap.quickTo(arrow, 'opacity', {
					duration: 0.35,
					ease: 'power2.out',
				});

				ScrollTrigger.create({
					trigger: stage,
					start: 'top top',
					end: '+=100%',
					scrub: true,
					invalidateOnRefresh: true,
					onUpdate: (self) => {
						// Fade out as soon as convergence begins (progress > 0.02)
						// Fade back in only when progress is fully back to 0
						const p = self.progress;
						const targetOpacity = p < 0.02 ? 1 : 0;
						arrowTween(targetOpacity);
					},
				});
			}

			// ── Pin / progress ScrollTrigger ──
			const st = ScrollTrigger.create({
				trigger: stage,
				start: 'top top',
				end: '+=100%',
				pin: true,
				pinSpacing: true,
				scrub: true,
				invalidateOnRefresh: true,
				onUpdate: (self) => {
					progressRef.current = self.progress;
				},
			});

			return () => {
				st.kill();
			};
		},
		{ scope: stageRef },
	);

	return (
		<div
			ref={stageRef}
			id="page-header-pin"
			className="relative flex h-svh w-full flex-col items-center justify-center overflow-hidden px-6 text-center"
		>
			<div id="header-dot" />

			<div className="pointer-events-none absolute inset-0 overflow-hidden">
				{projects.map((src, i) => (
					<div
						key={i}
						className="ft absolute left-0 top-0 h-28.5 w-42.5 overflow-hidden rounded-lg will-change-transform"
						style={{ opacity: 0 }}
					>
						<Image
							src={src}
							alt=""
							width={170}
							height={114}
							className="h-full w-full object-cover"
						/>
					</div>
				))}
			</div>

			<div className="relative z-20">
				<WorkLogo />
			</div>

			<h1 className="relative z-30 mt-6 mb-3 font-apfel text-[clamp(2.5rem,5vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#FFFFFFB8]">
				My Work
			</h1>

			<p className="relative z-30 max-w-md text-sm leading-relaxed text-[#FFFFFF8F]">
				A collection of projects I&apos;ve designed and built end to end. love the work i
				did here it make the porfolio to look clean and modern
			</p>

			<div ref={arrowRef} className="absolute bottom-12 left-1/2 z-30 -translate-x-1/2">
				<div className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-linear-to-b from-white/6 to-white/3 backdrop-blur-md">
					<ArrowDown size={14} className="animate-bounce text-[#FFFFFF7A]" />
				</div>
			</div>

			<p
				// ref={descriptionRef}
				className="mb-9 max-w-lg text-[15px] leading-[1.85] tracking-[0.005em] text-[#FFFFFF8F]"
			>
				Explore the archive — shipped products, technical deep-dives, and the work behind
				each decision.
			</p>

			<Link
				// ref={ctaRef}
				href="/work"
				className="magnetic cursor__hoverable group inline-flex items-center gap-3 rounded-full border border-[#00de51]/30 bg-[#00de51]/10 py-2 pl-6 pr-2 text-sm font-medium text-[#00de51] transition-all duration-300 hover:border-[#00de51]/60 hover:bg-[#00de51]/15"
			>
				Explore all projects
				<span className="flex size-9 items-center justify-center rounded-full bg-[#00de51] text-[#0f0f0f] transition-transform duration-300 group-hover:rotate-45">
					<ArrowUpRight size={18} />
				</span>
			</Link>
		</div>
	);
}
// 'use client';

// import { useRef } from 'react';
// import Image from 'next/image';
// import { ArrowDown } from 'lucide-react';
// import { useGSAP } from '@gsap/react';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import { useFloatImages } from '@/hooks/useFloatImages';
// import { useLogoBands } from '@/hooks/useLogoBands';
// import { WorkLogo } from './WorkLogo';

// gsap.registerPlugin(ScrollTrigger);

// const projects = [
// 	'/assets/images/work-1.webp',
// 	'/assets/images/work-2.webp',
// 	'/assets/images/work-3.png',
// 	'/assets/images/work-1.webp',
// 	'/assets/images/work-2.webp',
// 	'/assets/images/work-3.png',
// 	'/assets/images/work-1.webp',
// 	'/assets/images/work-2.webp',
// ];

// export function WorkIntro() {
// 	const stageRef = useRef<HTMLDivElement>(null);
// 	const progressRef = useRef(0);

// 	useFloatImages(stageRef, progressRef);
// 	useLogoBands(progressRef);

// 	useGSAP(
// 		() => {
// 			const stage = stageRef.current;
// 			if (!stage) return;

// 			// ── 8c-1: SVG entrance slide-in (page load) ──
// 			const t1 = stage.querySelector<SVGElement>('[data-logo="t1"]');
// 			const t2 = stage.querySelector<SVGElement>('[data-logo="t2"]');
// 			const t3 = stage.querySelector<SVGElement>('[data-logo="t3"]');

// 			if (t1 && t2 && t3) {
// 				const entrance = [
// 					{ el: t3, x: -120, y: 0, rotX: 0, rotY: -60, rotZ: 28, delay: 0 },
// 					{ el: t1, x: 120, y: 0, rotX: 0, rotY: 60, rotZ: -32, delay: 200 },
// 					{ el: t2, x: 0, y: 80, rotX: -50, rotY: 0, rotZ: -24, delay: 400 },
// 				];

// 				entrance.forEach(({ el, x, y, rotX, rotY, rotZ, delay }) => {
// 					gsap.set(el, {
// 						x,
// 						y,
// 						rotationX: rotX,
// 						rotationY: rotY,
// 						rotation: rotZ,
// 						scale: 1.5,
// 						autoAlpha: 0,
// 						transformOrigin: '50% 50%',
// 					});

// 					gsap.to(el, {
// 						x: 0,
// 						y: 0,
// 						rotationX: 0,
// 						rotationY: 0,
// 						rotation: 0,
// 						scale: 1,
// 						autoAlpha: 1,
// 						duration: 0.7,
// 						delay: delay / 1000,
// 						ease: 'power3.out',
// 					});
// 				});
// 			}

// 			// ── 8c-2: Stroke draw-in ──
// 			const drawPaths = stage.querySelectorAll<SVGPathElement>('path[data-draw]');
// 			drawPaths.forEach((path, i) => {
// 				const len = path.getTotalLength();
// 				if (!len || !isFinite(len)) return;

// 				gsap.set(path, {
// 					strokeDasharray: len,
// 					strokeDashoffset: len,
// 				});

// 				gsap.to(path, {
// 					strokeDashoffset: 0,
// 					duration: 0.9,
// 					delay: i * 0.2,
// 					ease: 'power2.inOut',
// 				});
// 			});

// 			// ── Existing pin / progress ScrollTrigger ──
// 			const st = ScrollTrigger.create({
// 				trigger: stage,
// 				start: 'top top',
// 				end: '+=100%',
// 				pin: true,
// 				pinSpacing: true,
// 				scrub: true,
// 				invalidateOnRefresh: true,
// 				onUpdate: (self) => {
// 					progressRef.current = self.progress;
// 				},
// 			});

// 			return () => {
// 				st.kill();
// 			};
// 		},
// 		{ scope: stageRef },
// 	);

// 	return (
// 		<div
// 			ref={stageRef}
// 			id="page-header-pin"
// 			className="relative flex h-svh w-full flex-col items-center justify-center overflow-hidden px-6 text-center"
// 		>
// 			<div id="header-dot" />

// 			<div className="pointer-events-none absolute inset-0 overflow-hidden">
// 				{projects.map((src, i) => (
// 					<div
// 						key={i}
// 						className="ft absolute left-0 top-0 h-28.5 w-42.5 overflow-hidden rounded-lg will-change-transform"
// 						style={{ opacity: 0 }}
// 					>
// 						<Image
// 							src={src}
// 							alt=""
// 							width={170}
// 							height={114}
// 							className="h-full w-full object-cover"
// 						/>
// 					</div>
// 				))}
// 			</div>

// 			<div className="relative z-20">
// 				<WorkLogo />
// 			</div>

// 			<h1 className="relative z-30 mt-4 mb-6 font-apfel text-[clamp(2.5rem,5vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#FFFFFFB8]">
// 				My Work
// 			</h1>

// 			<p className="relative z-30 max-w-xl text-base leading-relaxed text-[#FFFFFF8F]">
// 				A collection of projects I&apos;ve designed and built end to end.
// 			</p>

// 			<div className="absolute bottom-10 left-1/2 z-30 -translate-x-1/2">
// 				<div className="grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-linear-to-b from-white/8 to-white/4 backdrop-blur-md">
// 					<ArrowDown size={18} className="animate-bounce text-[#FFFFFF8F]" />
// 				</div>
// 			</div>
// 		</div>
// 	);
// }
