'use client';

import { useMountReveal } from '@/hooks/useMountReveal';
import { useTextReveal } from '@/hooks/useTextReveal';
import { useStaggerReveal } from '@/hooks/useStaggerReveal';

const highlights = [
	{ value: '7+ years', label: 'Building & shipping products' },
	{ value: 'Web & Mobile', label: 'Cross-platform development' },
	{ value: 'API & Data', label: 'Backend integrations' },
	{ value: 'Real-time', label: 'Live & streaming experiences' },
];

export function Hero() {
	const headlineRef = useTextReveal<HTMLHeadingElement>({
		trigger: 'mount',
		delay: 0.2,
	});

	const bioRef = useMountReveal<HTMLParagraphElement>({
		direction: 'top',
		delay: 0.6,
	});

	const cardsRef = useStaggerReveal<HTMLDivElement>({
		distance: 60,
		scale: 0.95,
		stagger: 0.12,
		delay: 1.0,
	});

	return (
		<section id="home" className="relative min-h-svh pt-18 max-[760px]:pt-8">
			<h1
				ref={headlineRef}
				className="mb-8 font-apfel text-[clamp(2.5rem,5vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#FFFFFFB8]"
			>
				I turn product ideas into dependable web &amp; mobile experiences.
			</h1>

			<p ref={bioRef} className="mb-16 max-w-2xl text-base leading-relaxed text-[#FFFFFF8F]">
				I bring interfaces, backend integrations, and real-time functionality together to
				build intuitive, reliable digital products.
			</p>

			<div ref={cardsRef} className="grid grid-cols-1 gap-4 min-[700px]:grid-cols-2">
				{highlights.map((item) => (
					<div
						key={item.value}
						className="rounded-[20px] bg-linear-to-b from-white/8 to-white/4 p-6 shadow-[0_0.5px_0.5px_rgba(0,0,0,0.06),0_1px_1px_-0.5px_rgba(0,0,0,0.06),0_3px_3px_-1.5px_rgba(0,0,0,0.06),0_5px_5px_-2.5px_rgba(0,0,0,0.12),inset_0_0.5px_0.5px_rgba(255,255,255,0.08),inset_0_1px_3px_rgba(255,255,255,0.03),inset_0_-4px_12px_rgba(255,255,255,0.04)] backdrop-blur-md"
					>
						<p className="mb-2 font-apfel text-lg font-medium tracking-[-0.01em] text-[#FFFFFFB8]">
							{item.value}
						</p>
						<p className="text-sm leading-relaxed text-[#FFFFFF8F]">{item.label}</p>
					</div>
				))}
			</div>
		</section>
	);
}
// 'use client';

// import { useTextReveal } from '@/hooks/useTextReveal';
// import { useScrollReveal } from '@/hooks/useScrollReveal';
// import { useStaggerReveal } from '@/hooks/useStaggerReveal';

// const highlights = [
// 	{ value: '7+ years', label: 'Building & shipping products' },
// 	{ value: 'Web & Mobile', label: 'Cross-platform development' },
// 	{ value: 'API & Data', label: 'Backend integrations' },
// 	{ value: 'Real-time', label: 'Live & streaming experiences' },
// ];

// export function Hero() {
// 	const headlineRef = useTextReveal<HTMLHeadingElement>({
// 		trigger: 'mount',
// 		delay: 0.2,
// 	});

// 	const bioRef = useScrollReveal<HTMLParagraphElement>({
// 		direction: 'top',
// 		delay: 0.3,
// 	});

// 	const cardsRef = useStaggerReveal<HTMLDivElement>({
// 		distance: 60,
// 		scale: 0.95,
// 		stagger: 0.12,
// 		delay: 0.5,
// 	});

// 	return (
// 		<section id="home" className="relative min-h-svh pt-18 max-[760px]:pt-8">
// 			<h1
// 				ref={headlineRef}
// 				className="mb-8 font-apfel text-[clamp(2.5rem,5vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#FFFFFFB8]"
// 			>
// 				I turn product ideas into dependable web &amp; mobile experiences.
// 			</h1>

// 			<p
// 				ref={bioRef}
// 				className="mb-16 max-w-2xl text-base leading-relaxed text-[#FFFFFF8F]"
// 			>
// 				I bring interfaces, backend integrations, and real-time functionality together to
// 				build intuitive, reliable digital products.
// 			</p>

// 			<div
// 				ref={cardsRef}
// 				className="grid grid-cols-1 gap-4 min-[700px]:grid-cols-2"
// 			>
// 				{highlights.map((item) => (
// 					<div
// 						key={item.value}
// 						className="rounded-[20px] bg-linear-to-b from-white/8 to-white/4 p-6 shadow-[0_0.5px_0.5px_rgba(0,0,0,0.06),0_1px_1px_-0.5px_rgba(0,0,0,0.06),0_3px_3px_-1.5px_rgba(0,0,0,0.06),0_5px_5px_-2.5px_rgba(0,0,0,0.12),inset_0_0.5px_0.5px_rgba(255,255,255,0.08),inset_0_1px_3px_rgba(255,255,255,0.03),inset_0_-4px_12px_rgba(255,255,255,0.04)] backdrop-blur-md"
// 					>
// 						<p className="mb-2 font-apfel text-lg font-medium tracking-[-0.01em] text-[#FFFFFFB8]">
// 							{item.value}
// 						</p>
// 						<p className="text-sm leading-relaxed text-[#FFFFFF8F]">{item.label}</p>
// 					</div>
// 				))}
// 			</div>
// 		</section>
// 	);
// }
// 'use client';

// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import { useTextReveal } from '@/hooks/useTextReveal';

// gsap.registerPlugin(ScrollTrigger);

// const highlights = [
// 	{ value: '7+ years', label: 'Building & shipping products' },
// 	{ value: 'Web & Mobile', label: 'Cross-platform development' },
// 	{ value: 'API & Data', label: 'Backend integrations' },
// 	{ value: 'Real-time', label: 'Live & streaming experiences' },
// ];

// export function Hero() {
// 	const headlineRef = useTextReveal<HTMLHeadingElement>({
// 		trigger: 'mount',
// 		delay: 0.2,
// 	});

// 	return (
// 		<section id="home" className="relative min-h-svh pt-18 max-[760px]:pt-8">
// 			<h1
// 				ref={headlineRef}
// 				className="mb-8 font-apfel text-[clamp(2.5rem,5vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#FFFFFFB8]"
// 			>
// 				I turn product ideas into dependable web &amp; mobile experiences.
// 			</h1>

// 			<p className="mb-16 max-w-2xl text-base leading-relaxed text-[#FFFFFF8F]">
// 				I bring interfaces, backend integrations, and real-time functionality together to
// 				build intuitive, reliable digital products.
// 			</p>

// 			<div className="grid grid-cols-1 gap-4 min-[700px]:grid-cols-2">
// 				{highlights.map((item) => (
// 					<div
// 						key={item.value}
// 						className="rounded-[20px] bg-linear-to-b from-white/8 to-white/4 p-6 shadow-[0_0.5px_0.5px_rgba(0,0,0,0.06),0_1px_1px_-0.5px_rgba(0,0,0,0.06),0_3px_3px_-1.5px_rgba(0,0,0,0.06),0_5px_5px_-2.5px_rgba(0,0,0,0.12),inset_0_0.5px_0.5px_rgba(255,255,255,0.08),inset_0_1px_3px_rgba(255,255,255,0.03),inset_0_-4px_12px_rgba(255,255,255,0.04)] backdrop-blur-md"
// 					>
// 						<p className="mb-2 font-apfel text-lg font-medium tracking-[-0.01em] text-[#FFFFFFB8]">
// 							{item.value}
// 						</p>
// 						<p className="text-sm leading-relaxed text-[#FFFFFF8F]">{item.label}</p>
// 					</div>
// 				))}
// 			</div>
// 		</section>
// 	);
// }
