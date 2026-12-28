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
	const tabsScrollRef = useRef<HTMLDivElement>(null);
	const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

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
			{ opacity: 0, y: 12 },
			{ opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
		);

		return () => {
			gsap.killTweensOf(el);
		};
	}, [activeTab]);

	useEffect(() => {
		const scrollEl = tabsScrollRef.current;
		const tabEl = tabRefs.current[activeTab];
		if (!scrollEl || !tabEl) return;

		// Use getBoundingClientRect relative to the container — robust
		// regardless of offsetParent.
		const containerRect = scrollEl.getBoundingClientRect();
		const tabRect = tabEl.getBoundingClientRect();

		const tabCenterInScroll =
			tabRect.left - containerRect.left + scrollEl.scrollLeft + tabRect.width / 2;
		const targetLeft = tabCenterInScroll - containerRect.width / 2;
		const maxScroll = scrollEl.scrollWidth - containerRect.width;
		const clamped = Math.max(0, Math.min(targetLeft, maxScroll));

		scrollEl.scrollTo({ left: clamped, behavior: 'smooth' });
	}, [activeTab]);

	return (
		<div className="mt-7 w-full min-w-0 lg:mt-9">
			<div className="mb-4 flex items-center justify-between lg:mb-5">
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

			<div className="relative w-full min-w-0">
				<div
					ref={tabsScrollRef}
					className="flex w-full items-end gap-6 overflow-x-auto border-b border-[#FFFFFF14] scrollbar-none sm:gap-7"
					style={{
						scrollbarWidth: 'none',
						msOverflowStyle: 'none',
					}}
				>
					{sections.map((section) => {
						const isActive = activeTab === section.id;

						return (
							<button
								key={section.id}
								type="button"
								ref={(el) => {
									tabRefs.current[section.id] = el;
								}}
								onClick={() => setActiveTab(section.id)}
								aria-pressed={isActive}
								className="group cursor__hoverable relative inline-flex shrink-0 flex-col items-start pb-3 text-left"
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

								<span
									className={`absolute -bottom-px left-0 h-0.5 w-full origin-left rounded-full bg-[#00de51] transition-transform duration-300 ease-out ${
										isActive
											? 'scale-x-100'
											: 'scale-x-0 group-hover:scale-x-100'
									}`}
								/>
							</button>
						);
					})}
				</div>

				<div
					aria-hidden="true"
					className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-linear-to-l from-[#090A09] to-transparent sm:hidden"
				/>
			</div>

			{activeSection && (
				<div ref={contentRef} className="mt-5 w-full min-w-0 lg:mt-6">
					<p className="mb-2 font-apfel text-base font-medium tracking-[-0.02em] text-[#FFFFFFB8] lg:mb-3 lg:text-lg">
						{activeSection.label}
					</p>

					<p className="max-w-lg text-[13px] leading-[1.75] text-[#FFFFFF8F] lg:leading-[1.85]">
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
// 			{ opacity: 0, y: 12 },
// 			{ opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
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
// 			<div className="flex items-end gap-7 border-b border-[#FFFFFF14]">
// 				{sections.map((section) => {
// 					const isActive = activeTab === section.id;

// 					return (
// 						<button
// 							key={section.id}
// 							type="button"
// 							onClick={() => setActiveTab(section.id)}
// 							aria-pressed={isActive}
// 							className="group cursor__hoverable relative inline-flex flex-col items-start pb-3 text-left"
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
// 								className={`absolute -bottom-px left-0 h-0.5 w-full origin-left rounded-full bg-[#00de51] transition-transform duration-300 ease-out ${
// 									isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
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
