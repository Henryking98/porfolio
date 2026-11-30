'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const cards = [
	{ src: '/assets/images/flip-1.webp', alt: '' },
	{ src: '/assets/images/flip-2.webp', alt: '' },
	{ src: '/assets/images/flip-3.webp', alt: '' },
	{ src: '/assets/images/flip-4.webp', alt: '' },
	{ src: '/assets/images/flip-5.webp', alt: '' },
	{ src: '/assets/images/flip-6.webp', alt: '' },
];

export function FlipShowcase() {
	const sectionRef = useRef<HTMLDivElement>(null);
	const containerRef = useRef<HTMLDivElement>(null);
	const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

	useEffect(() => {
		const section = sectionRef.current;
		const container = containerRef.current;
		const cardEls = cardRefs.current.filter(Boolean) as HTMLDivElement[];

		if (!section || !container || cardEls.length === 0) return;

		// Use gsap.context for easy cleanup
		const ctx = gsap.context(() => {
			const buildTimeline = () => {
				const isMobile = window.innerWidth < 575;
				const cardW = 150;
				const cardH = 150;

				const centerX = container.clientWidth / 2 - cardW / 2;
				const centerY = container.clientHeight / 2 - cardH / 2;

				// Position all cards absolutely, stacked
				cardEls.forEach((el, i) => {
					el.style.position = 'absolute';
					el.style.zIndex = String(i + 1);
				});

				const tl = gsap.timeline({
					defaults: { ease: 'power3.out' },
					scrollTrigger: {
						trigger: section,
						start: 'top 80%',
						toggleActions: 'play none none reverse',
					},
				});

				// Phase 1: Converge to center, fade in
				tl.to(cardEls, {
					x: centerX,
					y: centerY,
					opacity: 1,
					duration: 1,
					stagger: 0.1,
				});

				// Phase 2: Fan out into diagonal formation
				tl.to(cardEls, {
					x: (i) => {
						const offsets = isMobile
							? [-150, -90, -30, 30, 90, 150]
							: [-225, -135, -45, 45, 135, 225];
						return centerX + offsets[i];
					},
					y: (i) => {
						const offsets = isMobile
							? [-150, -90, -30, 30, 90, 150]
							: [-150, -90, -30, 30, 90, 150];
						return centerY + offsets[i];
					},
					rotation: -10,
					rotateX: 4,
					rotateY: 10,
					duration: 1,
					ease: 'power2.out',
					delay: 0.3,
				});
			};

			buildTimeline();

			// Rebuild on resize
			const handleResize = () => {
				gsap.killTweensOf(cardEls);
				ScrollTrigger.getAll().forEach((st) => st.kill());
				buildTimeline();
			};

			window.addEventListener('resize', handleResize);

			return () => {
				window.removeEventListener('resize', handleResize);
			};
		}, section);

		return () => ctx.revert();
	}, []);

	return (
		<div
			ref={sectionRef}
			className="relative h-150 w-full overflow-hidden"
			style={{ perspective: '1000px' }}
		>
			<div ref={containerRef} className="relative h-full w-full">
				{cards.map((card, i) => (
					<div
						key={card.src}
						ref={(el) => {
							cardRefs.current[i] = el;
						}}
						className="absolute left-0 top-0 h-37.5 w-37.5 overflow-hidden rounded-[16px] opacity-0 will-change-transform"
					>
						<Image
							src={card.src}
							alt={card.alt}
							fill
							sizes="150px"
							className="object-cover"
						/>
					</div>
				))}
			</div>
		</div>
	);
}
