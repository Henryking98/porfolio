'use client';

import { useRef, useState } from 'react';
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
import { useTextReveal } from '@/hooks/useTextReveal';
import { useMountReveal } from '@/hooks/useMountReveal';
import { usePageTransitionStore } from '@/stores/usePageTransitionStore';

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
	const [isTransitionEntry] = useState(
		() => usePageTransitionStore.getState().phase === 'cover',
	);
	const headingRef = useTextReveal<HTMLHeadingElement>({
		trigger: 'mount',
		delay: isTransitionEntry ? 0.1 : 0.5,
		stagger: isTransitionEntry ? 0.13 : 0.1,
		duration: isTransitionEntry ? 1.1 : 1,
		blur: isTransitionEntry ? 14 : 10,
		y: isTransitionEntry ? 34 : 20,
	});

	const supportRef = useMountReveal<HTMLParagraphElement>({
		direction: 'top',
		distance: isTransitionEntry ? 120 : undefined,
		duration: isTransitionEntry ? 1.05 : 0.8,
		delay: isTransitionEntry ? 0.14 : 0.8,
	});

	const badgeRef = useMountReveal<HTMLDivElement>({
		direction: 'top',
		distance: isTransitionEntry ? 110 : undefined,
		duration: isTransitionEntry ? 1 : 0.8,
		delay: isTransitionEntry ? 0.08 : 0.3,
	});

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

			const h1 = stage.querySelector<SVGElement>('[data-logo="h1"]');
			const h2 = stage.querySelector<SVGElement>('[data-logo="h2"]');
			const h3 = stage.querySelector<SVGElement>('[data-logo="h3"]');

			if (h1 && h2 && h3) {
				const entrance = [
					{
						el: h3,
						x: isTransitionEntry ? -140 : -100,
						y: isTransitionEntry ? 30 : 20,
						rotX: 0,
						rotY: isTransitionEntry ? -60 : -45,
						rotZ: isTransitionEntry ? 24 : 18,
						delay: 0,
					},
					{
						el: h1,
						x: isTransitionEntry ? 140 : 100,
						y: 0,
						rotX: 0,
						rotY: isTransitionEntry ? 60 : 45,
						rotZ: isTransitionEntry ? -24 : -18,
						delay: isTransitionEntry ? 180 : 200,
					},
					{
						el: h2,
						x: 0,
						y: isTransitionEntry ? 95 : 70,
						rotX: isTransitionEntry ? -48 : -35,
						rotY: 0,
						rotZ: isTransitionEntry ? -20 : -15,
						delay: isTransitionEntry ? 360 : 400,
					},
				];

				entrance.forEach(({ el, x, y, rotX, rotY, rotZ, delay }) => {
					gsap.set(el, {
						x,
						y,
						rotationX: rotX,
						rotationY: rotY,
						rotation: rotZ,
						scale: isTransitionEntry ? 1.7 : 1.5,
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
						duration: isTransitionEntry ? 1 : 0.7,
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
			className="relative flex h-svh w-full flex-col items-center justify-center overflow-hidden px-5 text-center sm:px-6"
		>
			<div id="header-dot" />

			<div className="pointer-events-none absolute inset-0 overflow-hidden">
				{floatingImages.map((src, i) => (
					<div
						key={i}
						className="ft absolute left-0 top-0 h-[96px] w-[152px] overflow-hidden rounded-md will-change-transform sm:h-[134px] sm:w-[214px]"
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
			</div>

			<div className="relative z-20">
				<WorkLogo />
			</div>

			<div className="relative z-30 mt-5 flex justify-center sm:mt-6">
				<SectionBadge
					ref={badgeRef}
					label="Selected work"
					icon={BriefcaseBusiness}
					iconClassName="text-[#00de51]"
				/>
			</div>

			<h1
				ref={headingRef}
				className="relative z-30 mt-3 mb-4 font-apfel text-[clamp(1.75rem,7vw,2.25rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#FFFFFFB8] sm:mt-4 sm:mb-5 sm:text-[clamp(2.25rem,4vw,3rem)]"
			>
				{heading}
			</h1>

			<p
				ref={supportRef}
				className="relative z-30 max-w-lg text-sm leading-relaxed text-[#FFFFFF8F] sm:text-base"
			>
				{supportingText}
			</p>

			<div
				ref={arrowRef}
				className="absolute bottom-10 left-1/2 z-30 -translate-x-1/2 sm:bottom-12"
			>
				<div className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-linear-to-b from-white/6 to-white/3 backdrop-blur-md">
					<ArrowDown className="size-3.5 animate-bounce text-[#FFFFFF7A]" />
				</div>
			</div>
		</div>
	);
}
