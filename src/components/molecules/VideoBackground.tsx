export function VideoBackground() {
	return (
		<div className="fixed inset-0 -z-10 h-full w-full overflow-hidden">
			<video
				autoPlay
				loop
				muted
				playsInline
				className="h-full w-full object-cover opacity-40" 
			>
				<source src="/assets/videos/background.mp4" type="video/mp4" />
				Your browser does not support the video tag.
			</video>
			{/* Optional overlay to ensure text readability */}
			<div className="absolute inset-0 bg-linear-to-b from-[#080808] via-transparent to-[#080808] opacity-80" />
		</div>
	);
}
