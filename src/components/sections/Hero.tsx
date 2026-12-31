'use client';

import { useMountReveal } from '@/hooks/useMountReveal';
import { useTextReveal } from '@/hooks/useTextReveal';
import { useStaggerReveal } from '@/hooks/useStaggerReveal';
import type { HomePageContent } from '@/sanity/lib/content';

type HeroProps = {
	content?: HomePageContent['hero'] | null;
};

const fallbackHighlights = [
	{
		value: 'Product Engineering',
		label: 'Architecture, problem-solving and product delivery',
	},
	{
		value: 'Web & Mobile',
		label: 'Scalable applications and cross-platform experiences',
	},
	{
		value: 'Modern Systems',
		label: 'Emerging technologies, backend integrations and real-time experiences',
	},
];

export function Hero({ content }: HeroProps) {
	const highlights = content?.highlights.length
		? content.highlights.map((highlight, index) => {
				const fallback = fallbackHighlights[index];

				return {
					value: highlight.heading.trim() ? highlight.heading : (fallback?.value ?? ''),
					label: highlight.description.trim()
						? highlight.description
						: (fallback?.label ?? ''),
				};
			})
		: fallbackHighlights;

	const headlineRef = useTextReveal<HTMLHeadingElement>({
		trigger: 'mount',
		delay: 0.2,
	});

	const bioRef = useMountReveal<HTMLParagraphElement>({
		direction: 'top',
		delay: 0.6,
	});

	const highlightsRef = useStaggerReveal<HTMLDivElement>({
		distance: 24,
		scale: 0.98,
		stagger: 0.12,
		delay: 1,
	});

	return (
		<section id="home" className="relative pt-18 max-[760px]:pt-8">
			<h1
				ref={headlineRef}
				className="mb-8 max-w-4xl font-apfel text-[clamp(2.5rem,5vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#FFFFFFB8] max-[760px]:mb-5"
			>
				{content?.heading.trim()
					? content.heading
					: 'I turn product ideas into dependable web & mobile experiences.'}
			</h1>

			<p
				ref={bioRef}
				className="mb-14 max-w-2xl text-base leading-relaxed text-[#FFFFFF8F] max-[760px]:mb-8"
			>
				{content?.introduction.trim()
					? content.introduction
					: "I'm a software engineer focused on building and shipping digital products, working across frontend architecture, backend integrations, mobile development and real-time systems. I bring a practical approach to solving complex problems, continuously explore better ways to work, and adapt modern tools and technologies to deliver thoughtful, reliable solutions."}
			</p>

			<div
				ref={highlightsRef}
				className="grid grid-cols-1 border-t border-white/15 min-[760px]:grid-cols-3"
			>
				{highlights.map((item, index) => (
					<div
						key={item.value}
						className={`
              min-w-0 border-b border-white/10 py-6 max-[760px]:py-4
              min-[760px]:border-b-0 min-[760px]:px-5
              min-[760px]:first:pl-0
              ${index > 0 ? 'min-[760px]:border-l min-[760px]:border-white/10' : ''}
            `}
					>
						<span className="mb-4 block h-px w-6 bg-[#00de51]/70" />

						<p className="mb-2 font-apfel text-xl font-medium tracking-tight text-[#FFFFFFD9] min-[900px]:text-2xl">
							{item.value}
						</p>

						<p className="max-w-xs text-xs leading-relaxed text-[#FFFFFF80]">
							{item.label}
						</p>
					</div>
				))}
			</div>
		</section>
	);
}
