'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import type { ProjectSection } from '@/lib/projects';

type WorkTabsProps = {
	sections: ProjectSection[];
};

export function WorkTabs({ sections }: WorkTabsProps) {
	const [activeTab, setActiveTab] = useState(sections[0]?.id ?? '');
	const activeSection = sections.find((s) => s.id === activeTab);

	const contentRef = useRef<HTMLDivElement>(null);
	const firstRender = useRef(true);

	// Animate content on tab change — skip on first render
	useEffect(() => {
		if (firstRender.current) {
			firstRender.current = false;
			return;
		}
		if (!contentRef.current) return;

		const el = contentRef.current;
		gsap.killTweensOf(el);
		gsap.fromTo(
			el,
			{ opacity: 0, filter: 'blur(8px)' },
			{ opacity: 1, filter: 'blur(0px)', duration: 0.5, ease: 'power3.out' },
		);

		return () => {
			gsap.killTweensOf(el);
		};
	}, [activeTab]);

	return (
		<div className="mt-9">
			<div className="mb-5 flex items-center justify-between">
				<p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#FFFFFF50]">
					PROJECT BREAKDOWN
				</p>

				<p className="text-[10px] tabular-nums text-[#FFFFFF50]">
					{String(
						Math.max(sections.findIndex((section) => section.id === activeTab) + 1, 1),
					).padStart(2, '0')}
					{' / '}
					{String(sections.length).padStart(2, '0')}
				</p>
			</div>

			{/* Section tabs */}
			<div className="flex items-end gap-7 border-b border-[#FFFFFF14]">
				{sections.map((section) => {
					const isActive = activeTab === section.id;

					return (
						<button
							key={section.id}
							type="button"
							onClick={() => setActiveTab(section.id)}
							aria-pressed={isActive}
							className="group cursor__hoverable relative inline-flex flex-col items-start pb-3 text-left"
						>
							<span
								className={`whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.04em] transition-colors duration-300 ${
									isActive
										? 'text-[#FFFFFFB8]'
										: 'text-[#FFFFFF50] group-hover:text-[#FFFFFF8F]'
								}`}
							>
								{section.label}
							</span>

							{/* Active underline — sized to the text width,
							    slides left → right via scaleX on origin-left */}
							<span
								className={`absolute -bottom-px left-0 h-0.5 w-full origin-left rounded-full bg-[#00de51] transition-transform duration-300 ease-out ${
									isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
								}`}
							/>
						</button>
					);
				})}
			</div>

			{/* Active section content */}
			{activeSection && (
				<div ref={contentRef} className="mt-6">
					<p className="mb-3 font-apfel text-lg font-medium tracking-[-0.02em] text-[#FFFFFFB8]">
						{activeSection.label}
					</p>

					<p className="max-w-lg text-[13px] leading-[1.85] text-[#FFFFFF8F]">
						{activeSection.content}
					</p>
				</div>
			)}
		</div>
	);
}
// 'use client';

// import { useEffect, useRef, useState } from 'react';
// import gsap from 'gsap';
// import type { ProjectSection } from '@/lib/projects';

// type WorkTabsProps = {
// 	sections: ProjectSection[];
// };

// export function WorkTabs({ sections }: WorkTabsProps) {
// 	const [activeTab, setActiveTab] = useState(sections[0]?.id ?? '');
// 	const activeSection = sections.find((s) => s.id === activeTab);

// 	const contentRef = useRef<HTMLDivElement>(null);
// 	const firstRender = useRef(true);

// 	// Animate content on tab change — skip on first render
// 	useEffect(() => {
// 		if (firstRender.current) {
// 			firstRender.current = false;
// 			return;
// 		}
// 		if (!contentRef.current) return;

// 		const el = contentRef.current;
// 		gsap.killTweensOf(el);
// 		gsap.fromTo(
// 			el,
// 			{ opacity: 0, y: 10 },
// 			{ opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' },
// 		);

// 		return () => {
// 			gsap.killTweensOf(el);
// 		};
// 	}, [activeTab]);

// 	return (
// 		<div className="mt-9">
// 			<div className="mb-5 flex items-center justify-between">
// 				<p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#FFFFFF50]">
// 					PROJECT BREAKDOWN
// 				</p>

// 				<p className="text-[10px] tabular-nums text-[#FFFFFF50]">
// 					{String(
// 						Math.max(sections.findIndex((section) => section.id === activeTab) + 1, 1),
// 					).padStart(2, '0')}
// 					{' / '}
// 					{String(sections.length).padStart(2, '0')}
// 				</p>
// 			</div>

// 			{/* Section tabs */}
// 			<div className="grid grid-cols-4 gap-3 border-b border-[#FFFFFF14]">
// 				{sections.map((section) => {
// 					const isActive = activeTab === section.id;

// 					return (
// 						<button
// 							key={section.id}
// 							type="button"
// 							onClick={() => setActiveTab(section.id)}
// 							aria-pressed={isActive}
// 							className="group cursor__hoverable relative flex min-w-0 items-start pb-3 text-left"
// 						>
// 							<span
// 								className={`whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.04em] transition-colors duration-300 ${
// 									isActive
// 										? 'text-[#FFFFFFB8]'
// 										: 'text-[#FFFFFF50] group-hover:text-[#FFFFFF8F]'
// 								}`}
// 							>
// 								{section.label}
// 							</span>

// 							<span
// 								className={`absolute bottom-0 left-0 h-0.5 w-full origin-left rounded-full transition-transform duration-300 ${
// 									isActive
// 										? 'scale-x-100 bg-[#00de51]'
// 										: 'scale-x-0 bg-[#00de51] group-hover:scale-x-100'
// 								}`}
// 							/>
// 						</button>
// 					);
// 				})}
// 			</div>

// 			{/* Active section content */}
// 			{activeSection && (
// 				<div ref={contentRef} className="mt-6">
// 					<p className="mb-3 font-apfel text-lg font-medium tracking-[-0.02em] text-[#FFFFFFB8]">
// 						{activeSection.label}
// 					</p>

// 					<p className="max-w-lg text-[13px] leading-[1.85] text-[#FFFFFF8F]">
// 						{activeSection.content}
// 					</p>
// 				</div>
// 			)}
// 		</div>
// 	);
// }
