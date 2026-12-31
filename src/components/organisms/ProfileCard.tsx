'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { Separator } from '../ui/separator';
import { FileText } from 'lucide-react';
import { StatusLine } from '../atom/StatusLine';
import { useWorkStore } from '@/stores/workStore';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { PillButton } from '../atom/PillButton';
import { Logo } from '../atom/Logo';

type ProfileCardProps = {
	availabilityText?: string | null;
};

const socialLinks = [
	{ name: 'LinkedIn', url: 'https://linkedin.com/in/your-handle', icon: FaLinkedinIn },
	{ name: 'GitHub', url: 'https://github.com/your-handle', icon: FaGithub },
];

export function ProfileCard({ availabilityText }: ProfileCardProps) {
	const activeProject = useWorkStore((s) => s.activeProject);
	const containerRef = useRef<HTMLElement>(null);

	// Fade out when a project becomes active
	useEffect(() => {
		const el = containerRef.current;
		if (!el) return;

		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			gsap.set(el, {
				opacity: activeProject ? 0 : 1,
				visibility: activeProject ? 'hidden' : 'visible',
			});
			return;
		}

		gsap.killTweensOf(el);

		if (activeProject) {
			gsap.to(el, {
				opacity: 0,
				visibility: 'hidden',
				duration: 0.4,
				ease: 'power2.inOut',
			});
		} else {
			gsap.to(el, {
				opacity: 1,
				visibility: 'visible',
				duration: 0.5,
				ease: 'power2.out',
			});
		}
	}, [activeProject]);

	return (
		<aside
			ref={containerRef}
			className="relative flex h-full flex-col rounded-2xl bg-white/5 p-1.5 backdrop-blur-md"
		>
			<div className="relative z-0 min-h-0 w-full flex-1 overflow-hidden rounded-xl bg-[#0f0f0f]">
				<div className="relative h-full w-full overflow-hidden rounded-xl">
					<Image
						src="/assets/images/avatar.webp"
						alt="Portrait of Senior Frontend Engineer"
						fill
						priority
						sizes="(max-width: 760px) 100vw, 36vw"
						className="scale-100 object-cover grayscale transition-transform duration-300"
					/>

					{/* Subtle fade behind the profile content */}
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-x-0 bottom-0 z-1 h-[55%] bg-linear-to-t from-[#0f0f0f]/95 via-[#0f0f0f]/55 to-transparent"
					/>
				</div>

				{/* Vertical availability status */}
				<div className="absolute top-1/2 left-0 z-2 flex -translate-y-1/2 items-center">
					<StatusLine height={280} width={32} className="grayscale" />

					<p className="pointer-events-none absolute inset-0 z-3 inline-flex flex-col items-center justify-center gap-2 text-[rgba(255,255,255,0.72)]">
						<span
							className="text-sm font-medium tracking-normal"
							style={{ writingMode: 'vertical-lr', transform: 'rotate(180deg)' }}
						>
							{availabilityText?.trim() || 'Open to Opportunities'}
						</span>

						<span className="relative size-2 rounded-full bg-[#00de51] after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:bg-[#00de51] after:animate-[rippleFade_1.8s_ease-out_infinite]" />
					</p>
				</div>

				{/* Logo */}
				<div className="absolute top-9.5 left-9.5">
					<Link href="/" aria-label="Home" className="cursor__hoverable">
						<Logo alt="logo" className="h-10 w-10" />
					</Link>
				</div>

				{/* Social links */}
				<ul className="absolute top-9.5 right-9.5 z-10 grid items-center gap-2">
					{socialLinks.map(({ name, url, icon: Icon }) => (
						<li key={name}>
							<a
								href={url}
								target="_blank"
								rel="noopener noreferrer"
								aria-label={name}
								className="cursor__hoverable flex size-10 items-center justify-center rounded-full bg-white/5 transition-colors hover:bg-white/10"
							>
								<Icon className="size-5" />
							</a>
						</li>
					))}
				</ul>

				{/* Profile introduction */}
				<div className="absolute right-9.5 bottom-9.5 left-9.5 z-10">
					<h2 className="pb-4 font-apfel text-[2rem] leading-tight font-medium tracking-[-0.02em] text-[#FFFFFFB8]">
						Senior Frontend Engineer
					</h2>

					<p className="text-sm tracking-[0.005em] text-[#FFFFFF8F]">
						I build and ship web and mobile products, combining thoughtful interfaces,
						solid engineering and reliable integrations to bring ideas into reality.
					</p>

					<Separator className="my-8 h-px bg-[#FFFFFF14]" />

					<div className="flex items-center gap-2">
						<PillButton href="#contact">Let&apos;s talk</PillButton>
						<a
							className="cursor__hoverable ml-3.5 flex items-center gap-3 text-sm text-[#b8c5cf] transition-colors hover:text-white"
							href="/resume.pdf"
							target="_blank"
							rel="noopener noreferrer"
						>
							<FileText className="size-4.25" />
							View Resume
						</a>
					</div>
				</div>
			</div>
		</aside>
	);
}
// 'use client';

// import Image from 'next/image';
// import Link from 'next/link';
// import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
// import { Separator } from '../ui/separator';
// import { FileText } from 'lucide-react';
// import { StatusLine } from '../atom/StatusLine';
// import { useWorkStore } from '@/stores/workStore';
// import { useEffect, useRef } from 'react';
// import gsap from 'gsap';
// import { PillButton } from '../atom/PillButton';
// import { Logo } from '../atom/Logo';

// type ProfileCardProps = {
// 	availabilityText?: string | null;
// };

// const socialLinks = [
// 	{ name: 'LinkedIn', url: 'https://linkedin.com/in/your-handle', icon: FaLinkedinIn },
// 	{ name: 'GitHub', url: 'https://github.com/your-handle', icon: FaGithub },
// ];

// export function ProfileCard({ availabilityText }: ProfileCardProps) {
// 	const activeProject = useWorkStore((s) => s.activeProject);
// 	const containerRef = useRef<HTMLElement>(null);

// 	// Fade out when a project becomes active
// 	useEffect(() => {
// 		const el = containerRef.current;
// 		if (!el) return;

// 		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
// 			gsap.set(el, {
// 				opacity: activeProject ? 0 : 1,
// 				visibility: activeProject ? 'hidden' : 'visible',
// 			});
// 			return;
// 		}

// 		gsap.killTweensOf(el);

// 		if (activeProject) {
// 			gsap.to(el, {
// 				opacity: 0,
// 				visibility: 'hidden',
// 				duration: 0.4,
// 				ease: 'power2.inOut',
// 			});
// 		} else {
// 			gsap.to(el, {
// 				opacity: 1,
// 				visibility: 'visible',
// 				duration: 0.5,
// 				ease: 'power2.out',
// 			});
// 		}
// 	}, [activeProject]);

// 	return (
// 		<aside
// 			ref={containerRef}
// 			className="relative flex h-full flex-col rounded-2xl bg-white/5 p-1.5 backdrop-blur-md"
// 		>
// 			<div className="relative z-0 min-h-0 w-full flex-1 overflow-hidden rounded-xl bg-[#0f0f0f]">
// 				<div className="relative h-full w-full overflow-hidden rounded-xl">
// 					<Image
// 						src="/assets/images/avatar.webp"
// 						alt="Portrait of Senior Frontend Engineer"
// 						fill
// 						priority
// 						sizes="(max-width: 760px) 100vw, 36vw"
// 						className="scale-100 object-cover grayscale transition-transform duration-300"
// 					/>

// 					{/* Subtle fade behind the profile content */}
// 					<div
// 						aria-hidden="true"
// 						className="pointer-events-none absolute inset-x-0 bottom-0 z-1 h-[55%] bg-linear-to-t from-[#0f0f0f]/95 via-[#0f0f0f]/55 to-transparent"
// 					/>
// 				</div>

// 				{/* Vertical availability status */}
// 				<div className="absolute top-1/2 left-0 z-2 flex -translate-y-1/2 items-center">
// 					<StatusLine height={280} width={32} className="grayscale" />

// 					<p className="pointer-events-none absolute inset-0 z-3 inline-flex flex-col items-center justify-center gap-2 text-[rgba(255,255,255,0.72)]">
// 						<span
// 							className="text-sm font-medium tracking-normal"
// 							style={{ writingMode: 'vertical-lr', transform: 'rotate(180deg)' }}
// 						>
// 							{availabilityText?.trim() || 'Open to Opportunities'}
// 						</span>

// 						<span className="relative size-2 rounded-full bg-[#00de51] after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:bg-[#00de51] after:animate-[rippleFade_1.8s_ease-out_infinite]" />
// 					</p>
// 				</div>

// 				{/* Logo */}
// 				<div className="absolute top-9.5 left-9.5">
// 					<Link href="/" aria-label="Home" className="cursor__hoverable">
// 						<Logo alt="logo"/>
// 					</Link>
// 				</div>

// 				{/* Social links */}
// 				<ul className="absolute top-9.5 right-9.5 grid items-center gap-2 z-10">
// 					{socialLinks.map(({ name, url, icon: Icon }) => (
// 						<li key={name}>
// 							<a
// 								href={url}
// 								target="_blank"
// 								rel="noopener noreferrer"
// 								aria-label={name}
// 								className="cursor__hoverable flex size-10 items-center justify-center rounded-full bg-white/5 transition-colors hover:bg-white/10"
// 							>
// 								<Icon className="size-5" />
// 							</a>
// 						</li>
// 					))}
// 				</ul>

// 				{/* Profile introduction */}
// 				<div className="absolute right-9.5 bottom-9.5 left-9.5 z-10">
// 					<h2 className="pb-4 font-apfel text-[32px] leading-normal font-medium tracking-[-0.02em] text-[#FFFFFFB8]">
// 						Senior Frontend Engineer
// 					</h2>

// 					<p className="text-sm tracking-[0.005em] text-[#FFFFFF8F]">
// 						I build and ship web and mobile products, combining thoughtful interfaces,
// 						solid engineering and reliable integrations to bring ideas into reality.
// 					</p>

// 					<Separator className="my-8 h-px bg-[#FFFFFF14]" />

// 					<div className="flex items-center gap-2">
// 						<PillButton href="#contact">Let&apos;s talk</PillButton>
// 						<a
// 							className="cursor__hoverable ml-3.5 flex items-center gap-3 text-sm text-[#b8c5cf] transition-colors hover:text-white"
// 							href="/resume.pdf"
// 							target="_blank"
// 							rel="noopener noreferrer"
// 						>
// 							<FileText size={17} />
// 							View Resume
// 						</a>
// 					</div>
// 				</div>
// 			</div>
// 		</aside>
// 	);
// }
