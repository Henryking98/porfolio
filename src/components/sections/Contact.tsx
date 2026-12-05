'use client';

import { useState, type SyntheticEvent } from 'react';
import { Send, Mail, Sparkle } from 'lucide-react';
import { SectionBadge } from '../atom/SectionBadge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export function Contact() {
	const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

	// Scroll reveal refs
	const badgeRef = useScrollReveal<HTMLDivElement>({
		mode: 'toggle',
		start: 'top 96%',
	});

	const headingRef = useScrollReveal<HTMLHeadingElement>({
		mode: 'toggle',
		start: 'top 96%',
		delay: 0.1,
	});

	const nameFieldRef = useScrollReveal<HTMLDivElement>({
		mode: 'toggle',
		start: 'top 92%',
		direction: 'bottom',
		delay: 0.15,
	});

	const emailFieldRef = useScrollReveal<HTMLDivElement>({
		mode: 'toggle',
		start: 'top 92%',
		direction: 'bottom',
		delay: 0.2,
	});

	const messageFieldRef = useScrollReveal<HTMLDivElement>({
		mode: 'toggle',
		start: 'top 92%',
		direction: 'bottom',
		delay: 0.25,
	});

	const ctaRef = useScrollReveal<HTMLDivElement>({
		mode: 'toggle',
		start: 'top 92%',
		direction: 'bottom',
		delay: 0.3,
	});

	async function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
		e.preventDefault();
		const form = e.currentTarget;
		setStatus('sending');

		try {
			await new Promise((r) => setTimeout(r, 800));
			setStatus('sent');
			form.reset();
		} catch {
			setStatus('error');
		}
	}

	return (
		<section id="contact" className="relative isolate pt-18">
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -right-40 -top-20 -z-10 size-120 rounded-full max-[760px]:-right-24 max-[760px]:size-70"
				style={{
					background:
						'radial-gradient(circle, rgba(0, 222, 81, 0.08) 0%, transparent 72%)',
					filter: 'blur(90px)',
					animation: 'aboutGlowBreathe 24s ease-in-out infinite',
				}}
			/>

			<div className="relative">
				<div ref={badgeRef}>
					<SectionBadge label="Contact" icon={Sparkle} iconClassName="text-[#00de51]" />
				</div>

				<h2
					ref={headingRef}
					className="font-apfel font-normal tracking-[-0.02em] leading-[1.2] mb-12 text-[#FFFFFFB8] text-[clamp(1.5rem,3vw,2rem)] max-w-2xl text-balance"
				>
					If you have a general or project enquiry, please drop me an email or fill the
					form — available now.
				</h2>

				<form onSubmit={handleSubmit} className="flex flex-col gap-6">
					<div ref={nameFieldRef}>
						<Input
							id="contact-name"
							name="name"
							type="text"
							required
							placeholder="Your name"
							className="h-12 rounded-none border-0 border-b border-white/15 bg-transparent px-0 text-base text-[#FFFFFFB8] placeholder:text-[#FFFFFF5C] shadow-none transition-colors duration-200 focus-visible:border-b-[#00de51] focus-visible:ring-0 focus-visible:ring-offset-0"
						/>
					</div>

					<div ref={emailFieldRef}>
						<Input
							id="contact-email"
							name="email"
							type="email"
							required
							placeholder="Email address"
							className="h-12 rounded-none border-0 border-b border-white/15 bg-transparent px-0 text-base text-[#FFFFFFB8] placeholder:text-[#FFFFFF5C] shadow-none transition-colors duration-200 focus-visible:border-b-[#00de51] focus-visible:ring-0 focus-visible:ring-offset-0"
						/>
					</div>

					<div ref={messageFieldRef}>
						<Textarea
							id="contact-message"
							name="message"
							required
							rows={2}
							placeholder="Tell me about your project — what you're building, the timeline, and anything else that matters."
							className="min-h-20 resize-none rounded-none border-0 border-b border-white/15 bg-transparent px-0 py-3 text-base leading-relaxed text-[#FFFFFFB8] placeholder:text-[#FFFFFF5C] shadow-none transition-colors duration-200 focus-visible:border-b-[#00de51] focus-visible:ring-0 focus-visible:ring-offset-0"
						/>
					</div>

					<div
						ref={ctaRef}
						className="flex flex-col gap-6 min-[600px]:flex-row min-[600px]:items-center min-[600px]:justify-between pt-5"
					>
						<button
							type="submit"
							disabled={status === 'sending'}
							className="group inline-flex items-center gap-2 rounded-full border border-[#00de51]/40 bg-[#00de51]/15 px-6 py-3 text-sm font-medium text-[#00de51] transition-all duration-200 hover:bg-[#00de51]/25 hover:border-[#00de51]/60 disabled:opacity-50 disabled:cursor-not-allowed"
						>
							{status === 'sending'
								? 'Sending…'
								: status === 'sent'
									? 'Sent ✓'
									: 'Send message'}
							<Send
								size={15}
								className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
							/>
						</button>

						<div className="flex flex-col gap-1 min-[600px]:items-end min-[600px]:text-right">
							<span className="text-xs uppercase tracking-[0.12em] text-[#FFFFFF5C]">
								Or email me directly
							</span>
							<a
								href="mailto:henixtech@gmail.com"
								className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#FFFFFFB8] transition-colors duration-200 hover:text-[#00de51]"
							>
								<Mail size={15} />
								<span className="border-b border-current pb-0.5">
									henixtech@gmail.com
								</span>
							</a>
						</div>
					</div>

					{status === 'sent' && (
						<p className="text-sm text-[#00de51]">
							Thanks — I&apos;ll get back to you within 1–2 business days.
						</p>
					)}
					{status === 'error' && (
						<p className="text-sm text-red-400">
							Something went wrong. Try emailing me directly instead.
						</p>
					)}
				</form>
			</div>
		</section>
	);
}
// 'use client';

// import { useState, type SyntheticEvent } from 'react';
// import { Send, Mail, Sparkle } from 'lucide-react';
// import { SectionBadge } from '../atom/SectionBadge';
// import { Input } from '@/components/ui/input';
// import { Textarea } from '@/components/ui/textarea';

// export function Contact() {
// 	const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

// 	async function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
// 		e.preventDefault();
// 		const form = e.currentTarget;
// 		setStatus('sending');

// 		try {
// 			await new Promise((r) => setTimeout(r, 800));
// 			setStatus('sent');
// 			form.reset();
// 		} catch {
// 			setStatus('error');
// 		}
// 	}

// 	return (
// 		<section id="contact" className="relative isolate pt-18">
// 			{/* Ambient glow — top-right, same family as About/Work */}
// 			<div
// 				aria-hidden="true"
// 				className="pointer-events-none absolute -right-40 -top-20 -z-10 size-120 rounded-full max-[760px]:-right-24 max-[760px]:size-70"
// 				style={{
// 					background:
// 						'radial-gradient(circle, rgba(0, 222, 81, 0.08) 0%, transparent 72%)',
// 					filter: 'blur(90px)',
// 					animation: 'aboutGlowBreathe 24s ease-in-out infinite',
// 				}}
// 			/>

// 			<div className="relative">
// 				<SectionBadge label="Contact" icon={Sparkle} iconClassName="text-[#00de51]" />

// 				<h2 className="font-apfel font-normal tracking-[-0.02em] leading-[1.2] mb-12 text-[#FFFFFFB8] text-[clamp(1.5rem,3vw,2rem)] max-w-2xl text-balance">
// 					If you have a general or project enquiry, please drop me an email or fill the
// 					form — available now.
// 				</h2>

// 				<form onSubmit={handleSubmit} className="flex flex-col gap-6">
// 					{/* Name */}
// 					<Input
// 						id="contact-name"
// 						name="name"
// 						type="text"
// 						required
// 						placeholder="Your name"
// 						className="h-12 rounded-none border-0 border-b border-white/15 bg-transparent px-0 text-base text-[#FFFFFFB8] placeholder:text-[#FFFFFF5C] shadow-none transition-colors duration-200 focus-visible:border-b-[#00de51] focus-visible:ring-0 focus-visible:ring-offset-0"
// 					/>

// 					{/* Email */}
// 					<Input
// 						id="contact-email"
// 						name="email"
// 						type="email"
// 						required
// 						placeholder="Email address"
// 						className="h-12 rounded-none border-0 border-b border-white/15 bg-transparent px-0 text-base text-[#FFFFFFB8] placeholder:text-[#FFFFFF5C] shadow-none transition-colors duration-200 focus-visible:border-b-[#00de51] focus-visible:ring-0 focus-visible:ring-offset-0"
// 					/>

// 					{/* Message */}
// 					<Textarea
// 						id="contact-message"
// 						name="message"
// 						required
// 						rows={2}
// 						placeholder="Tell me about your project — what you're building, the timeline, and anything else that matters."
// 						className="min-h-20 resize-none rounded-none border-0 border-b border-white/15 bg-transparent px-0 py-3 text-base leading-relaxed text-[#FFFFFFB8] placeholder:text-[#FFFFFF5C] shadow-none transition-colors duration-200 focus-visible:border-b-[#00de51] focus-visible:ring-0 focus-visible:ring-offset-0"
// 					/>

// 					<div className="flex flex-col gap-6 min-[600px]:flex-row min-[600px]:items-center min-[600px]:justify-between pt-5">
// 						<button
// 							type="submit"
// 							disabled={status === 'sending'}
// 							className="group inline-flex items-center gap-2 rounded-full border border-[#00de51]/40 bg-[#00de51]/15 px-6 py-3 text-sm font-medium text-[#00de51] transition-all duration-200 hover:bg-[#00de51]/25 hover:border-[#00de51]/60 disabled:opacity-50 disabled:cursor-not-allowed"
// 						>
// 							{status === 'sending'
// 								? 'Sending…'
// 								: status === 'sent'
// 									? 'Sent ✓'
// 									: 'Send message'}
// 							<Send
// 								size={15}
// 								className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
// 							/>
// 						</button>

// 						<div className="flex flex-col gap-1 min-[600px]:items-end min-[600px]:text-right">
// 							<span className="text-xs uppercase tracking-[0.12em] text-[#FFFFFF5C]">
// 								Or email me directly
// 							</span>
// 							<a
// 								href="mailto:henixtech@gmail.com"
// 								className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#FFFFFFB8] transition-colors duration-200 hover:text-[#00de51]"
// 							>
// 								<Mail size={15} />
// 								<span className="border-b border-current pb-0.5">
// 									henixtech@gmail.com
// 								</span>
// 							</a>
// 						</div>
// 					</div>

// 					{/* Status messages */}
// 					{status === 'sent' && (
// 						<p className="text-sm text-[#00de51]">
// 							Thanks — I&apos;ll get back to you within 1–2 business days.
// 						</p>
// 					)}
// 					{status === 'error' && (
// 						<p className="text-sm text-red-400">
// 							Something went wrong. Try emailing me directly instead.
// 						</p>
// 					)}
// 				</form>
// 			</div>
// 		</section>
// 	);
// }
