'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import { useFloatImages } from '@/hooks/useFloatImages';

const projects = [
	'/assets/images/work-1.webp',
	'/assets/images/work-2.webp',
	'/assets/images/work-3.png',
	'/assets/images/work-1.webp',
	'/assets/images/work-2.webp',
	'/assets/images/work-3.png',
	// '/assets/images/work-1.webp',
	// '/assets/images/work-2.webp',
	// '/assets/images/work-3.png',
	// '/assets/images/work-1.webp',
	// '/assets/images/work-2.webp',
	// '/assets/images/work-3.png',
];

export function WorkIntro() {
	const stageRef = useRef<HTMLDivElement>(null);
	useFloatImages(stageRef);

	return (
		<div
			ref={stageRef}
			className="relative flex h-svh w-full flex-col items-center justify-center overflow-hidden px-6 text-center"
		>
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
				<h1 className="mb-6 font-apfel text-[clamp(2.5rem,5vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#FFFFFFB8]">
					My Work
				</h1>
				<p className="max-w-xl text-base leading-relaxed text-[#FFFFFF8F]">
					A collection of projects I&apos;ve designed and built end to end.
				</p>
			</div>

			<div className="absolute bottom-10 left-1/2 z-20 -translate-x-1/2">
				<div className="grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-linear-to-b from-white/8 to-white/4 backdrop-blur-md">
					<ArrowDown size={18} className="animate-bounce text-[#FFFFFF8F]" />
				</div>
			</div>
		</div>
	);
}
