'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

interface PreloaderProps {
	phase: 'idle' | 'cover' | 'reveal';
	onCovered?: () => void;
	onCurtainOpening?: () => void;
	onRevealed?: () => void;
}

export function Preloader({ phase, onCovered, onCurtainOpening, onRevealed }: PreloaderProps) {
	const containerRef = useRef<HTMLDivElement>(null);
	const leftPathRef = useRef<SVGPathElement>(null);
	const rightPathRef = useRef<SVGPathElement>(null);
	const bridgePathRef = useRef<SVGPathElement>(null);
	const wordmarkRef = useRef<HTMLDivElement>(null);
	const lineRef = useRef<HTMLDivElement>(null);

	const timelineRef = useRef<gsap.core.Timeline | null>(null);

	useGSAP(
		() => {
			const container = containerRef.current;

			if (!container) return;

			const paths = [leftPathRef.current, rightPathRef.current, bridgePathRef.current];

			if (phase === 'idle') {
				gsap.set(container, {
					yPercent: -100,
					autoAlpha: 0,
				});

				return;
			}

			if (phase === 'cover') {
				timelineRef.current?.kill();

				gsap.set(container, {
					yPercent: 100,
					autoAlpha: 1,
				});

				gsap.set(paths, { clearProps: 'all' });
				gsap.set([wordmarkRef.current, lineRef.current], {
					clearProps: 'all',
				});

				const timeline = gsap.timeline({
					onComplete: onCovered,
				});

				timelineRef.current = timeline;

				timeline
					.to(container, {
						yPercent: 0,
						duration: 0.8,
						ease: 'power4.inOut',
					})
					.fromTo(
						leftPathRef.current,
						{ x: -24, y: 10, rotation: -8, opacity: 0 },
						{
							x: 0,
							y: 0,
							rotation: 0,
							opacity: 1,
							duration: 0.8,
							ease: 'power3.out',
						},
						'-=0.1',
					)
					.fromTo(
						rightPathRef.current,
						{ x: 24, y: -10, rotation: 8, opacity: 0 },
						{
							x: 0,
							y: 0,
							rotation: 0,
							opacity: 1,
							duration: 0.8,
							ease: 'power3.out',
						},
						0.8,
					)
					.fromTo(
						bridgePathRef.current,
						{ y: 14, scaleX: 0.7, opacity: 0 },
						{
							y: 0,
							scaleX: 1,
							opacity: 1,
							duration: 0.65,
							ease: 'power3.out',
						},
						1,
					)
					.fromTo(
						lineRef.current,
						{ scaleX: 0 },
						{
							scaleX: 1,
							duration: 0.7,
							ease: 'power3.inOut',
						},
						1.35,
					)
					.fromTo(
						wordmarkRef.current,
						{ y: 12, opacity: 0 },
						{
							y: 0,
							opacity: 1,
							duration: 0.6,
							ease: 'power3.out',
						},
						1.45,
					);

				return () => {
					timeline.kill();
				};
			}

			if (phase === 'reveal') {
				timelineRef.current?.kill();

				const timeline = gsap.timeline({
					onComplete: onRevealed,
				});

				timelineRef.current = timeline;

				timeline
					.to([wordmarkRef.current, lineRef.current, ...paths], {
						y: -12,
						opacity: 0,
						duration: 0.35,
						ease: 'power2.in',
					})
					.addLabel('curtain-opening', '-=0.05')
					.to(
						container,
						{
							yPercent: -100,
							duration: 1.05,
							ease: 'power4.inOut',
						},
						'curtain-opening',
					);

				if (onCurtainOpening) {
					timeline.call(onCurtainOpening, [], 'curtain-opening');
				}

				return () => {
					timeline.kill();
				};
			}
		},
		{
			scope: containerRef,
			dependencies: [phase],
			revertOnUpdate: true,
		},
	);

	return (
		<div
			ref={containerRef}
			role="status"
			aria-label="Loading portfolio"
			aria-hidden={phase === 'idle'}
			className="pointer-events-none fixed inset-0 z-9999 grid min-h-screen place-items-center overflow-hidden bg-[#090A09]"
		>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 overflow-hidden"
			>
				<div className="absolute left-1/2 top-1/2 size-[min(80vw,650px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,222,81,0.02)_0%,rgba(0,222,81,0.008)_42%,transparent_72%)] blur-[6.25rem]" />
			</div>

			<div className="relative z-10 flex flex-col items-center">
				<svg viewBox="0 0 100 76" className="w-24 sm:w-28" fill="none" aria-hidden="true">
					<path
						ref={leftPathRef}
						d="M18 12 L39 1 L39 29 L28 35 L28 69 L18 74 Z"
						fill="#FFFFFF"
					/>

					<path
						ref={rightPathRef}
						d="M61 5 L82 16 L82 72 L61 61 L61 43 L72 49 L72 28 L61 22 Z"
						fill="#00DE51"
					/>

					<path ref={bridgePathRef} d="M28 39 L61 22 L72 28 L39 46 Z" fill="#00DE51" />
				</svg>

				<div ref={lineRef} className="mt-7 h-px w-16 origin-left bg-[#00DE51]" />

				<div ref={wordmarkRef} className="mt-5 flex flex-col items-center gap-2">
					<span className="font-apfel text-sm tracking-[0.28em] text-white">HENRY</span>

					<span className="text-[9px] font-medium tracking-[0.24em] text-white/35">
						SOFTWARE ENGINEER
					</span>
				</div>
			</div>
		</div>
	);
}

// 'use client';

// import { useRef, useState } from 'react';
// import gsap from 'gsap';
// import { useGSAP } from '@gsap/react';

// export function Preloader() {
// 	const containerRef = useRef<HTMLDivElement>(null);
// 	const leftPathRef = useRef<SVGPathElement>(null);
// 	const rightPathRef = useRef<SVGPathElement>(null);
// 	const bridgePathRef = useRef<SVGPathElement>(null);
// 	const wordmarkRef = useRef<HTMLDivElement>(null);
// 	const lineRef = useRef<HTMLDivElement>(null);

// 	const [isVisible, setIsVisible] = useState(true);

// 	useGSAP(
// 		() => {
// 			const timeline = gsap.timeline({
// 				onComplete: () => setIsVisible(false),
// 			});

// 			timeline
// 				.fromTo(
// 					leftPathRef.current,
// 					{ x: -24, y: 10, rotation: -8, opacity: 0 },
// 					{
// 						x: 0,
// 						y: 0,
// 						rotation: 0,
// 						opacity: 1,
// 						duration: 0.8,
// 						ease: 'power3.out',
// 					},
// 					0,
// 				)
// 				.fromTo(
// 					rightPathRef.current,
// 					{ x: 24, y: -10, rotation: 8, opacity: 0 },
// 					{
// 						x: 0,
// 						y: 0,
// 						rotation: 0,
// 						opacity: 1,
// 						duration: 0.8,
// 						ease: 'power3.out',
// 					},
// 					0.12,
// 				)
// 				.fromTo(
// 					bridgePathRef.current,
// 					{ y: 14, scaleX: 0.7, opacity: 0 },
// 					{
// 						y: 0,
// 						scaleX: 1,
// 						opacity: 1,
// 						duration: 0.65,
// 						ease: 'power3.out',
// 					},
// 					0.3,
// 				)
// 				.fromTo(
// 					lineRef.current,
// 					{ scaleX: 0 },
// 					{
// 						scaleX: 1,
// 						duration: 0.7,
// 						ease: 'power3.inOut',
// 					},
// 					0.65,
// 				)
// 				.fromTo(
// 					wordmarkRef.current,
// 					{ y: 12, opacity: 0 },
// 					{
// 						y: 0,
// 						opacity: 1,
// 						duration: 0.6,
// 						ease: 'power3.out',
// 					},
// 					0.75,
// 				)
// 				.to({}, { duration: 0.7 })
// 				.to(
// 					[
// 						wordmarkRef.current,
// 						lineRef.current,
// 						leftPathRef.current,
// 						rightPathRef.current,
// 						bridgePathRef.current,
// 					],
// 					{
// 						y: -12,
// 						opacity: 0,
// 						duration: 0.35,
// 						ease: 'power2.in',
// 					},
// 				)
// 				.to(
// 					containerRef.current,
// 					{
// 						yPercent: -100,
// 						duration: 1.05,
// 						ease: 'power4.inOut',
// 					},
// 					'-=0.05',
// 				);
// 		},
// 		{ scope: containerRef },
// 	);

// 	if (!isVisible) return null;

// 	return (
// 		<div
// 			ref={containerRef}
// 			role="status"
// 			aria-label="Loading portfolio"
// 			className="fixed inset-0 z-9999 grid min-h-screen place-items-center overflow-hidden bg-[#090A09]"
// 		>
// 			{/* Ambient background */}
// 			<div
// 				aria-hidden="true"
// 				className="pointer-events-none absolute inset-0 overflow-hidden"
// 			>
// 				{/* Subtle green ambient light */}
// 				<div className="absolute left-1/2 top-1/2 size-[min(80vw,650px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,222,81,0.02)_0%,rgba(0,222,81,0.008)_42%,transparent_72%)] blur-[6.25rem]" />
// 			</div>
// 			{/* <div aria-hidden="true" className="pointer-events-none absolute inset-0">
// 				<div className="absolute left-1/2 top-1/2 size-[min(80vw,650px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00DE51]/[0.035] blur-[120px]" />

// 				<div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.025)_0%,transparent_65%)]" />
// 			</div> */}

// 			{/* Brand */}
// 			<div className="relative z-10 flex flex-col items-center">
// 				<svg viewBox="0 0 100 76" className="w-24 sm:w-28" fill="none" aria-hidden="true">
// 					<path
// 						ref={leftPathRef}
// 						d="M18 12 L39 1 L39 29 L28 35 L28 69 L18 74 Z"
// 						fill="#FFFFFF"
// 					/>

// 					<path
// 						ref={rightPathRef}
// 						d="M61 5 L82 16 L82 72 L61 61 L61 43 L72 49 L72 28 L61 22 Z"
// 						fill="#00DE51"
// 					/>

// 					<path ref={bridgePathRef} d="M28 39 L61 22 L72 28 L39 46 Z" fill="#00DE51" />
// 				</svg>

// 				<div ref={lineRef} className="mt-7 h-px w-16 origin-left bg-[#00DE51]" />

// 				<div ref={wordmarkRef} className="mt-5 flex flex-col items-center gap-2">
// 					<span className="font-apfel text-sm tracking-[0.28em] text-white">HENRY</span>

// 					<span className="text-[9px] font-medium tracking-[0.24em] text-white/35">
// 						SOFTWARE ENGINEER
// 					</span>
// 				</div>
// 			</div>
// 		</div>
// 	);
// }
