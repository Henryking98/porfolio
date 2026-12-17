export function Footer() {
	return (
		<footer className="relative mt-16 border-t border-white/10 py-7">
			<div className="flex flex-col gap-3 text-xs text-[#FFFFFF70] min-[560px]:flex-row min-[560px]:items-center min-[560px]:justify-between">
				<p>© {new Date().getFullYear()} Henry. All rights reserved.</p>

				<p className="text-[#FFFFFF55]">Designed & built with care.</p>
			</div>
		</footer>
	);
}
