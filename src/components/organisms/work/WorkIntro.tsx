'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { ArrowDown, BriefcaseBusiness } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useFloatImages } from '@/hooks/useFloatImages';
import { useLogoBands } from '@/hooks/useLogoBands';
import { WorkLogo } from './WorkLogo';
import { SectionBadge } from '@/components/atom/SectionBadge';
import type { WorkPageContent } from '@/sanity/lib/content';

gsap.registerPlugin(ScrollTrigger);

const FALLBACK_IMAGES = [
	'/assets/images/work-1.webp',
	'/assets/images/work-2.webp',
	'/assets/images/work-3.png',
	'/assets/images/work-1.webp',
	'/assets/images/work-2.webp',
	'/assets/images/work-3.png',
	'/assets/images/work-1.webp',
	'/assets/images/work-2.webp',
];

type WorkIntroProps = {
	intro?: WorkPageContent['intro'] | null;
	images?: string[];
};

export function WorkIntro({ intro, images }: WorkIntroProps) {
	const stageRef = useRef<HTMLDivElement>(null);
	const arrowRef = useRef<HTMLDivElement>(null);
	const progressRef = useRef(0);
	const heading = intro?.heading.trim() ? intro.heading : 'Built to Be Used.';
	const supportingText = intro?.supportingText.trim()
		? intro.supportingText
		: 'A curated set of projects where product thinking meets real engineering — interfaces, integrations, and everything in between.';

	const floatingImages = images && images.length > 0 ? images : FALLBACK_IMAGES;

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
				{floatingImages.map((src, i) => (
					<div
						key={i}
						className="ft absolute left-0 top-0 h-33.5 w-53.5 overflow-hidden rounded-md will-change-transform"
						style={{ opacity: 0 }}
					>
						<Image
							src={src}
							alt=""
							width={800}
							height={500}
							sizes="(max-width: 768px) 50vw, 214px"
							className="h-full w-full rounded-md object-cover"
						/>
					</div>
				))}
				{/* {floatingImages.map((src, i) => (
					<div
						key={i}
						className="ft absolute left-0 top-0 flex h-33.5 w-50 items-center justify-center overflow-hidden rounded-sm will-change-transform"
						style={{ opacity: 0 }}
					>
						<Image
							src={src}
							alt=""
							width={800}
							height={536}
							sizes="(max-width: 768px) 50vw, 200px"
							className="max-h-full max-w-full rounded-md object-contain"
						/>
					</div>
				))} */}
			</div>

			<div className="relative z-20">
				<WorkLogo />
			</div>

			<div className="relative z-30 mt-6 flex justify-center">
				<SectionBadge
					label="Selected work"
					icon={BriefcaseBusiness}
					iconClassName="text-[#00de51]"
				/>
			</div>

			<h1 className="relative z-30 mt-4 mb-5 font-apfel text-[clamp(2.25rem,4vw,3rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#FFFFFFB8]">
				{heading}
			</h1>

			<p className="relative z-30 max-w-lg text-base leading-relaxed text-[#FFFFFF8F]">
				{supportingText}
			</p>

			<div ref={arrowRef} className="absolute bottom-12 left-1/2 z-30 -translate-x-1/2">
				<div className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-linear-to-b from-white/6 to-white/3 backdrop-blur-md">
					<ArrowDown size={14} className="animate-bounce text-[#FFFFFF7A]" />
				</div>
			</div>
		</div>
	);
}
