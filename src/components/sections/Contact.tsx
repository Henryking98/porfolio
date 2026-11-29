'use client';

import { useState, type FormEvent } from 'react';
import { Send, Mail, Sparkle } from 'lucide-react';
import { SectionBadge } from '../atom/SectionBadge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export function Contact() {
	const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

	async function handleSubmit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault();
		const form = e.currentTarget;
		const data = new FormData(form);
		setStatus('sending');

		// Replace this with your real endpoint — e.g. Formspree, Resend, your API
		try {
			// await fetch('/api/contact', { method: 'POST', body: data });
			await new Promise((r) => setTimeout(r, 800)); // fake delay for now
			setStatus('sent');
			form.reset();
		} catch {
			setStatus('error');
		}
	}

	return (
		<section id="contact" className="relative isolate pt-18">
			{/* Ambient glow — bottom-right, same family as About/Work */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -right-40 -top-20 -z-10 size-[480px] rounded-full max-[760px]:-right-24 max-[760px]:size-[280px]"
				style={{
					background:
						'radial-gradient(circle, rgba(0, 222, 81, 0.08) 0%, transparent 72%)',
					filter: 'blur(90px)',
					animation: 'aboutGlowBreathe 24s ease-in-out infinite',
				}}
			/>

			<div className="relative">
				<SectionBadge label="Contact" icon={Sparkle} iconClassName="text-[#00de51]" />

				<h2 className="font-apfel font-normal tracking-[-0.02em] leading-[1.2] mb-12 text-[#FFFFFFB8] text-[clamp(1.5rem,3vw,2rem)] max-w-2xl text-balance">
					If you have a general or project enquiry, please drop me an email or fill the
					form — available now.
				</h2>

				<form onSubmit={handleSubmit} className="flex flex-col gap-8">
					{/* Name */}
					<div className="flex flex-col gap-2">
						<label
							htmlFor="contact-name"
							className="text-xs uppercase tracking-[0.12em] text-[#FFFFFF5C]"
						>
							Your name
						</label>
						<Input
							id="contact-name"
							name="name"
							type="text"
							required
							placeholder="Jane Doe"
							className="h-11 rounded-none border-0 border-b border-white/15 bg-transparent px-0 text-base text-[#FFFFFFB8] placeholder:text-[#FFFFFF5C] shadow-none transition-colors duration-200 focus-visible:border-b-[#00de51] focus-visible:ring-0 focus-visible:ring-offset-0"
						/>
					</div>

					{/* Email */}
					<div className="flex flex-col gap-2">
						<label
							htmlFor="contact-email"
							className="text-xs uppercase tracking-[0.12em] text-[#FFFFFF5C]"
						>
							Email address
						</label>
						<Input
							id="contact-email"
							name="email"
							type="email"
							required
							placeholder="jane@company.com"
							className="h-11 rounded-none border-0 border-b border-white/15 bg-transparent px-0 text-base text-[#FFFFFFB8] placeholder:text-[#FFFFFF5C] shadow-none transition-colors duration-200 focus-visible:border-b-[#00de51] focus-visible:ring-0 focus-visible:ring-offset-0"
						/>
					</div>

					{/* Project description */}
					<div className="flex flex-col gap-2">
						<label
							htmlFor="contact-message"
							className="text-xs uppercase tracking-[0.12em] text-[#FFFFFF5C]"
						>
							Project description
						</label>
						<Textarea
							id="contact-message"
							name="message"
							required
							rows={4}
							placeholder="What are you building, and what's the timeline?"
							className="min-h-32 resize-none rounded-none border-0 border-b border-white/15 bg-transparent px-0 py-2 text-base text-[#FFFFFFB8] placeholder:text-[#FFFFFF5C] shadow-none transition-colors duration-200 focus-visible:border-b-[#00de51] focus-visible:ring-0 focus-visible:ring-offset-0"
						/>
					</div>

					{/* Footer — button (left) + email (right) */}
					<div className="mt-4 flex flex-col gap-6 border-t border-white/10 pt-8 min-[600px]:flex-row min-[600px]:items-center min-[600px]:justify-between">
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

					{/* Status messages */}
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
