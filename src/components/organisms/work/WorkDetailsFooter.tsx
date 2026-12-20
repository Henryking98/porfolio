'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function WorkDetailFooter() {
	return (
		<footer className="relative mt-16 border-t border-white/10 py-7">
			<div className="mx-auto w-full max-w-[1700px] px-8 max-[900px]:px-5">
				<div className="flex flex-col gap-4 text-[11px] text-[#FFFFFF55] min-[560px]:flex-row min-[560px]:items-center min-[560px]:justify-between">
					<p>© {new Date().getFullYear()} Henry. All rights reserved.</p>

					<div className="flex items-center gap-5">
						<Link
							href="/work"
							className="cursor__hoverable transition-colors hover:text-white/80"
						>
							Back to work <span className="ml-1">↗</span>
						</Link>

						<button
							type="button"
							onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
							aria-label="Back to top"
							className="cursor__hoverable magnetic group grid size-9 place-items-center rounded-full border border-white/10 bg-white/3 text-[#FFFFFF80] transition-all duration-300 hover:border-[#00de51]/40 hover:bg-[#00de51]/10 hover:text-[#00de51]"
						>
							<ArrowUpRight
								size={15}
								className="-rotate-45 transition-transform duration-300 group-hover:-translate-y-0.5"
							/>
						</button>
					</div>
				</div>
			</div>
		</footer>
	);
}
