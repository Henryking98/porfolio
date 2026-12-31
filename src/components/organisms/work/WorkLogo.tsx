export function WorkLogo() {
	return (
		<div
			id="logo-circle"
			className="relative z-20 flex h-60 w-60 shrink-0 items-center justify-center pointer-events-none will-change-transform"
		>
			<div className="absolute inset-0 h-full w-full pointer-events-none">
				{/* H — left white stroke */}
				<svg
					className="logo-h-path absolute inset-0 h-full w-full"
					id="h1"
					data-logo="h1"
					viewBox="0 0 100 76"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
				>
					<defs>
						<clipPath id="clip-h1">
							<path d="M18 12 L39 1 L39 29 L28 35 L28 69 L18 74 Z" />
						</clipPath>
					</defs>

					<path
						data-draw
						d="M18 12 L39 1 L39 29 L28 35 L28 69 L18 74 Z"
						fill="none"
						stroke="#FFFFFF"
						strokeWidth="0.8"
						strokeOpacity="0.85"
						strokeLinejoin="round"
					/>

					<g clipPath="url(#clip-h1)">
						<g id="particles1" />
						<g id="lightning1" />
					</g>
				</svg>

				{/* H — right green stroke */}
				<svg
					className="logo-h-path absolute inset-0 h-full w-full"
					id="h2"
					data-logo="h2"
					viewBox="0 0 100 76"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
				>
					<defs>
						<clipPath id="clip-h2">
							<path d="M61 5 L82 16 L82 72 L61 61 L61 43 L72 49 L72 28 L61 22 Z" />
						</clipPath>
					</defs>

					<path
						data-draw
						d="M61 5 L82 16 L82 72 L61 61 L61 43 L72 49 L72 28 L61 22 Z"
						fill="none"
						stroke="#00DE51"
						strokeWidth="0.8"
						strokeOpacity="0.9"
						strokeLinejoin="round"
					/>

					<g clipPath="url(#clip-h2)">
						<g id="particles2" />
						<g id="lightning2" />
					</g>
				</svg>

				{/* H — connecting diagonal */}
				<svg
					className="logo-h-path absolute inset-0 h-full w-full"
					id="h3"
					data-logo="h3"
					viewBox="0 0 100 76"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
				>
					<defs>
						<clipPath id="clip-h3">
							<path d="M28 39 L61 22 L72 28 L39 46 Z" />
						</clipPath>
					</defs>

					<path
						data-draw
						d="M28 39 L61 22 L72 28 L39 46 Z"
						fill="none"
						stroke="#00DE51"
						strokeWidth="0.8"
						strokeOpacity="0.9"
						strokeLinejoin="round"
					/>

					<g clipPath="url(#clip-h3)">
						<g id="particles3" />
						<g id="lightning3" />
					</g>
				</svg>
			</div>
		</div>
	);
}
