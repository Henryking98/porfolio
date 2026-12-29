'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Project } from '@/lib/projects';

type WorkDetailNavProps = {
	prev: Project | null;
	next: Project | null;
};

export function WorkDetailNav({ prev, next }: WorkDetailNavProps) {
	return (
		<>
			{/* ── Desktop inline nav (unchanged) ── */}
			<div className="hidden border-t border-[#FFFFFF14] pt-5 lg:block">
				<p className="mb-5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#FFFFFF50]">
					Explore More Projects
				</p>

				<div className="flex flex-col gap-5">
					{prev ? (
						<Link
							href={prev.href}
							className="group flex cursor__hoverable items-center justify-between gap-4"
						>
							<div className="flex min-w-0 items-center gap-3">
								<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#FFFFFF70] transition-all duration-300 group-hover:border-[#00de51]/40 group-hover:text-[#00de51]">
									<ArrowLeft
										size={13}
										strokeWidth={1.5}
										className="transition-transform duration-300 group-hover:-translate-x-0.5"
									/>
								</span>

								<div className="min-w-0">
									<p className="mb-1 text-[9px] font-medium uppercase tracking-widest text-[#FFFFFF45]">
										Previous Project
									</p>
									<p className="truncate text-xs text-[#FFFFFF8F] transition-colors duration-300 group-hover:text-[#FFFFFFC7]">
										{prev.title}
									</p>
								</div>
							</div>
						</Link>
					) : (
						<div className="flex items-center gap-3 opacity-30">
							<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#FFFFFF70]">
								<ArrowLeft size={13} strokeWidth={1.5} />
							</span>
							<div>
								<p className="mb-1 text-[9px] font-medium uppercase tracking-widest text-[#FFFFFF45]">
									Previous Project
								</p>
								<p className="text-xs text-[#FFFFFF70]">No previous project</p>
							</div>
						</div>
					)}

					{next ? (
						<Link
							href={next.href}
							className="group flex cursor__hoverable items-center justify-between gap-4"
						>
							<div className="flex min-w-0 items-center gap-3">
								<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#FFFFFF70] transition-all duration-300 group-hover:border-[#00de51]/40 group-hover:text-[#00de51]">
									<ArrowRight
										size={13}
										strokeWidth={1.5}
										className="transition-transform duration-300 group-hover:translate-x-0.5"
									/>
								</span>
								<div className="min-w-0">
									<p className="mb-1 text-[9px] font-medium uppercase tracking-widest text-[#FFFFFF45]">
										Next Project
									</p>
									<p className="truncate text-xs text-[#FFFFFF8F] transition-colors duration-300 group-hover:text-[#FFFFFFC7]">
										{next.title}
									</p>
								</div>
							</div>
						</Link>
					) : (
						<div className="flex items-center gap-3 opacity-30">
							<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#FFFFFF70]">
								<ArrowRight size={13} strokeWidth={1.5} />
							</span>
							<div>
								<p className="mb-1 text-[9px] font-medium uppercase tracking-widest text-[#FFFFFF45]">
									Next Project
								</p>
								<p className="text-xs text-[#FFFFFF70]">No next project</p>
							</div>
						</div>
					)}
				</div>
			</div>

			{/* ── Mobile sticky bottom bar ── */}
			<nav
				aria-label="Project navigation"
				className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#090A09] shadow-[0_-12px_40px_rgba(0,0,0,0.6)] lg:hidden"
				style={{
					paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))',
				}}
			>
				<div className="mx-auto flex max-w-[1700px] items-center justify-between gap-3 px-4 pt-3 sm:px-6">
					{prev ? (
						<Link
							href={prev.href}
							className="group flex min-w-0 flex-1 items-center gap-2 text-left"
						>
							<span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#FFFFFF70] transition-all duration-300 group-hover:border-[#00de51]/40 group-hover:text-[#00de51]">
								<ArrowLeft size={12} strokeWidth={1.5} />
							</span>
							<span className="min-w-0">
								<span className="block text-[9px] font-medium uppercase tracking-widest text-[#FFFFFF45]">
									Previous
								</span>
								<span className="block truncate text-xs text-[#FFFFFF8F] transition-colors duration-300 group-hover:text-white">
									{prev.title}
								</span>
							</span>
						</Link>
					) : (
						<div className="flex min-w-0 flex-1 items-center gap-2 opacity-30">
							<span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#FFFFFF70]">
								<ArrowLeft size={12} strokeWidth={1.5} />
							</span>
							<span className="min-w-0">
								<span className="block text-[9px] font-medium uppercase tracking-widest text-[#FFFFFF45]">
									Previous
								</span>
								<span className="block truncate text-xs text-[#FFFFFF70]">
									No previous
								</span>
							</span>
						</div>
					)}

					{next ? (
						<Link
							href={next.href}
							className="group flex min-w-0 flex-1 items-center justify-end gap-2 text-right"
						>
							<span className="min-w-0">
								<span className="block text-[9px] font-medium uppercase tracking-widest text-[#FFFFFF45]">
									Next
								</span>
								<span className="block truncate text-xs text-[#FFFFFF8F] transition-colors duration-300 group-hover:text-white">
									{next.title}
								</span>
							</span>
							<span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#FFFFFF70] transition-all duration-300 group-hover:border-[#00de51]/40 group-hover:text-[#00de51]">
								<ArrowRight size={12} strokeWidth={1.5} />
							</span>
						</Link>
					) : (
						<div className="flex min-w-0 flex-1 items-center justify-end gap-2 opacity-30">
							<span className="min-w-0 text-right">
								<span className="block text-[9px] font-medium uppercase tracking-widest text-[#FFFFFF45]">
									Next
								</span>
								<span className="block truncate text-xs text-[#FFFFFF70]">
									No next
								</span>
							</span>
							<span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#FFFFFF70]">
								<ArrowRight size={12} strokeWidth={1.5} />
							</span>
						</div>
					)}
				</div>
			</nav>
		</>
	);
}

// 'use client';

// import Link from 'next/link';
// import { ArrowLeft, ArrowRight } from 'lucide-react';
// import type { Project } from '@/lib/projects';

// type WorkDetailNavProps = {
// 	prev: Project | null;
// 	next: Project | null;
// };

// export function WorkDetailNav({ prev, next }: WorkDetailNavProps) {
// 	return (
// 		<div className="border-t border-[#FFFFFF14] pt-5">
// 			<p className="mb-5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#FFFFFF50]">
// 				Explore More Projects
// 			</p>

// 			<div className="flex flex-col gap-5 sm:flex-row sm:gap-6 lg:flex-col lg:gap-5">
// 				{/* Previous project */}
// 				{prev ? (
// 					<Link
// 						href={prev.href}
// 						className="group flex cursor__hoverable items-center justify-between gap-4 sm:flex-1 lg:flex-none"
// 					>
// 						<div className="flex min-w-0 items-center gap-3">
// 							<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#FFFFFF70] transition-all duration-300 group-hover:border-[#00de51]/40 group-hover:text-[#00de51]">
// 								<ArrowLeft
// 									size={13}
// 									strokeWidth={1.5}
// 									className="transition-transform duration-300 group-hover:-translate-x-0.5"
// 								/>
// 							</span>

// 							<div className="min-w-0">
// 								<p className="mb-1 text-[9px] font-medium uppercase tracking-widest text-[#FFFFFF45]">
// 									Previous Project
// 								</p>

// 								<p className="truncate text-xs text-[#FFFFFF8F] transition-colors duration-300 group-hover:text-[#FFFFFFC7]">
// 									{prev.title}
// 								</p>
// 							</div>
// 						</div>
// 					</Link>
// 				) : (
// 					<div className="flex items-center gap-3 opacity-30 sm:flex-1 lg:flex-none">
// 						<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#FFFFFF70]">
// 							<ArrowLeft size={13} strokeWidth={1.5} />
// 						</span>

// 						<div>
// 							<p className="mb-1 text-[9px] font-medium uppercase tracking-widest text-[#FFFFFF45]">
// 								Previous Project
// 							</p>
// 							<p className="text-xs text-[#FFFFFF70]">No previous project</p>
// 						</div>
// 					</div>
// 				)}

// 				{/* Next project */}
// 				{next ? (
// 					<Link
// 						href={next.href}
// 						className="group flex cursor__hoverable items-center justify-between gap-4 sm:flex-1 lg:flex-none"
// 					>
// 						<div className="flex min-w-0 items-center gap-3">
// 							<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#FFFFFF70] transition-all duration-300 group-hover:border-[#00de51]/40 group-hover:text-[#00de51]">
// 								<ArrowRight
// 									size={13}
// 									strokeWidth={1.5}
// 									className="transition-transform duration-300 group-hover:translate-x-0.5"
// 								/>
// 							</span>

// 							<div className="min-w-0">
// 								<p className="mb-1 text-[9px] font-medium uppercase tracking-widest text-[#FFFFFF45]">
// 									Next Project
// 								</p>

// 								<p className="truncate text-xs text-[#FFFFFF8F] transition-colors duration-300 group-hover:text-[#FFFFFFC7]">
// 									{next.title}
// 								</p>
// 							</div>
// 						</div>
// 					</Link>
// 				) : (
// 					<div className="flex items-center gap-3 opacity-30 sm:flex-1 lg:flex-none">
// 						<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#FFFFFF70]">
// 							<ArrowRight size={13} strokeWidth={1.5} />
// 						</span>

// 						<div>
// 							<p className="mb-1 text-[9px] font-medium uppercase tracking-widest text-[#FFFFFF45]">
// 								Next Project
// 							</p>
// 							<p className="text-xs text-[#FFFFFF70]">No next project</p>
// 						</div>
// 					</div>
// 				)}
// 			</div>
// 		</div>
// 	);
// }
