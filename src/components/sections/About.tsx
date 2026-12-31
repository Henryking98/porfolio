'use client';

import { MapPin, Target, CircleDot, UserCircle } from 'lucide-react';
import { SectionBadge } from '../atom/SectionBadge';
import { useTextReveal } from '@/hooks/useTextReveal';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import type { HomePageContent } from '@/sanity/lib/content';

const facts = [
	{
		term: 'Location',
		value: 'Nigeria — Remote worldwide',
		icon: MapPin,
	},
	{
		term: 'Current focus',
		value: 'Web & mobile product engineering',
		icon: Target,
	},
	{
		term: 'Availability',
		value: 'Open to new opportunities',
		icon: CircleDot,
	},
];

type AboutProps = {
	content?: HomePageContent['about'] | null;
};

const fallbackBiographyParagraphs = [
	"I see software engineering as more than writing code. It involves understanding problems, thinking through different possibilities, and making decisions that bring a system together in a meaningful way. I'm interested in how technology can be applied to solve practical problems and how good engineering can make software more useful and dependable.",
	"I've worked on products that involve different user roles, interconnected workflows and real-time interactions. From property rental experiences that bring multiple parties together to learning platforms with structured progression and business applications with contextual conversations, I enjoy working through the engineering challenges that make these products function as complete experiences.",
	'In building these products, I pay attention to maintainable architecture, thoughtful state management, reliable API integrations, asynchronous operations, error handling and performance. I also value clear communication, continuous learning and working with teams that care about writing good software and solving meaningful problems.',
];

const fallbackSupportingDescription =
	"I believe good engineering is about more than getting things working. It's about making thoughtful decisions, building with purpose and creating products people can depend on.";

export function About({ content }: AboutProps) {
	const contentBiographyParagraphs =
		content?.biographyParagraphs.filter((paragraph) => paragraph.trim()) ?? [];
	const biographyParagraphs = contentBiographyParagraphs.length
		? contentBiographyParagraphs
		: fallbackBiographyParagraphs;
	const contentSupportingDescriptions =
		content?.supportingDescriptions.filter((description) => description.trim()) ?? [];
	const supportingDescriptions = contentSupportingDescriptions.length
		? contentSupportingDescriptions
		: [fallbackSupportingDescription];

	const headingRef = useTextReveal<HTMLHeadingElement>();

	const badgeRef = useScrollReveal<HTMLDivElement>({
		mode: 'toggle',
		start: 'top 96%',
	});

	const leadRef = useScrollReveal<HTMLParagraphElement>({
		direction: 'bottom',
		delay: 0,
	});

	const p2Ref = useScrollReveal<HTMLParagraphElement>({
		direction: 'bottom',
		delay: 0.05,
	});

	const p3Ref = useScrollReveal<HTMLParagraphElement>({
		direction: 'bottom',
		delay: 0.1,
	});

	const closingRef = useScrollReveal<HTMLParagraphElement>({
		direction: 'bottom',
		delay: 0.15,
	});

	const dlRef = useScrollReveal<HTMLDListElement>({
		direction: 'bottom',
		delay: 0.2,
	});

	return (
		<div id="about" className="@container relative pt-16 max-[760px]:pt-12">
			<div ref={badgeRef}>
				<SectionBadge label="About" icon={UserCircle} iconClassName="text-[#00de51]" />
			</div>

			<h2
				ref={headingRef}
				className="mb-6 max-w-[17em] font-apfel text-[clamp(1.85rem,4.5vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#FFFFFFB8]"
			>
				{content?.heading.trim()
					? content.heading
					: 'I engineer digital experiences that work beyond the interface.'}
			</h2>

			<div className="space-y-6 text-base leading-relaxed text-[#FFFFFF8F]">
				{biographyParagraphs.map((paragraph, index) => (
					<p
						key={index}
						ref={
							index === 0
								? leadRef
								: index === 1
									? p2Ref
									: index === 2
										? p3Ref
										: undefined
						}
					>
						{paragraph}
					</p>
				))}
			</div>

			<p
				ref={closingRef}
				className="mt-8 border-t border-white/10 pt-6 text-base leading-relaxed text-[#FFFFFF8F] max-[760px]:mt-6"
			>
				{supportingDescriptions.map((description, index) => (
					<span key={index} className={index === 0 ? 'block' : 'mt-6 block'}>
						{description}
					</span>
				))}
			</p>

			<dl
				ref={dlRef}
				className="mt-8 grid gap-6 rounded-xl border border-white/10 bg-[#121412] p-5 max-[760px]:mt-6 max-[760px]:gap-4 @min-[560px]:grid-cols-3"
			>
				{facts.map(({ term, value, icon: Icon }) => (
					<div key={term} className="min-w-0">
						<dt className="mb-2 flex items-center gap-2 text-xs text-white/45">
							<Icon className="size-3.25" aria-hidden="true" />
							{term}
						</dt>

						<dd className="text-sm leading-relaxed text-white/85">{value}</dd>
					</div>
				))}
			</dl>
		</div>
	);
}
