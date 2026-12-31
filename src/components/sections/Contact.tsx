'use client';

import { useActionState, useEffect } from 'react';
import { Send, Mail, Copy, Loader2 } from 'lucide-react';
import { SectionBadge } from '../atom/SectionBadge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import type { HomePageContent } from '@/sanity/lib/content';
import { ContactState, submitContact } from '@/actions/contact';
import { toast } from '@/components/ui/toast';

const EMAIL = 'henixtech@gmail.com';

type ContactProps = {
	content?: HomePageContent['contact'] | null;
};

const initialState: ContactState = { success: false };

export function Contact({ content }: ContactProps) {
	const [state, formAction, isPending] = useActionState(submitContact, initialState);

	useEffect(() => {
		if (!state.message) return;

		if (state.success) {
			toast.add({
				title: 'Message sent',
				description: state.message,
			});
		} else {
			toast.add({
				title: 'Something went wrong',
				description: state.message,
			});
		}
	}, [state]);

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

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(EMAIL);
			toast.add({
				title: 'Email copied',
				description: EMAIL,
			});
		} catch {
			toast.add({
				title: 'Copy failed',
				description: 'Could not copy the email address.',
			});
		}
	}

	return (
		<section id="contact" className="relative isolate pt-18 max-[760px]:pt-12">
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -right-40 -top-20 -z-10 size-120 rounded-full max-[760px]:-right-24 max-[760px]:size-70"
				style={{
					background:
						'radial-gradient(circle, rgba(0, 222, 81, 0.08) 0%, transparent 72%)',
					filter: 'blur(5.625rem)',
					animation: 'aboutGlowBreathe 24s ease-in-out infinite',
				}}
			/>

			<div className="relative">
				<div ref={badgeRef}>
					<SectionBadge label="Contact" icon={Send} iconClassName="text-[#00de51]" />
				</div>

				<h2
					ref={headingRef}
					className="mb-6 max-w-[17em] text-balance font-apfel text-[clamp(1.85rem,4.5vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#FFFFFFB8]"
				>
					{content?.heading.trim()
						? content.heading
						: "Have a project in mind? Let's talk."}
				</h2>

				<p className="mb-10 max-w-xl text-base leading-relaxed text-[#FFFFFF8F] max-[760px]:mb-7">
					{content?.paragraph.trim()
						? content.paragraph
						: "Whether you're building something new, improving an existing product, or exploring an opportunity to work together, I'd be glad to hear from you."}
				</p>

				<form action={formAction} className="flex flex-col gap-6 max-[760px]:gap-5">
					<div ref={nameFieldRef}>
						<label htmlFor="contact-name" className="sr-only">
							Your name
						</label>
						<Input
							id="contact-name"
							name="name"
							type="text"
							autoComplete="name"
							required
							placeholder="Your name"
							aria-invalid={!!state.errors?.name}
							className="h-12 rounded-none border-0 border-b border-white/15 bg-transparent px-0 text-base text-[#FFFFFFB8] placeholder:text-[#FFFFFF5C] shadow-none transition-colors duration-200 focus-visible:border-b-[#00de51] focus-visible:ring-0 focus-visible:ring-offset-0"
						/>
						{state.errors?.name && (
							<p className="mt-1.5 text-xs text-red-400">{state.errors.name[0]}</p>
						)}
					</div>

					<div ref={emailFieldRef}>
						<label htmlFor="contact-email" className="sr-only">
							Email address
						</label>
						<Input
							id="contact-email"
							name="email"
							type="email"
							autoComplete="email"
							required
							placeholder="Email address"
							aria-invalid={!!state.errors?.email}
							className="h-12 rounded-none border-0 border-b border-white/15 bg-transparent px-0 text-base text-[#FFFFFFB8] placeholder:text-[#FFFFFF5C] shadow-none transition-colors duration-200 focus-visible:border-b-[#00de51] focus-visible:ring-0 focus-visible:ring-offset-0"
						/>
						{state.errors?.email && (
							<p className="mt-1.5 text-xs text-red-400">{state.errors.email[0]}</p>
						)}
					</div>

					<div ref={messageFieldRef}>
						<label htmlFor="contact-message" className="sr-only">
							Your message
						</label>
						<Textarea
							id="contact-message"
							name="message"
							required
							rows={3}
							placeholder="Tell me about your project — what you're building, the timeline, and anything else that matters."
							aria-invalid={!!state.errors?.message}
							className="min-h-24 resize-y rounded-none border-0 border-b border-white/15 bg-transparent px-0 py-3 text-base leading-relaxed text-[#FFFFFFB8] placeholder:text-[#FFFFFF5C] shadow-none transition-colors duration-200 focus-visible:border-b-[#00de51] focus-visible:ring-0 focus-visible:ring-offset-0"
						/>
						{state.errors?.message && (
							<p className="mt-1.5 text-xs text-red-400">{state.errors.message[0]}</p>
						)}
					</div>

					<div
						ref={ctaRef}
						className="flex flex-col gap-6 pt-5 min-[600px]:flex-row min-[600px]:items-center min-[600px]:justify-between"
					>
						<div className="flex flex-col gap-3">
							<button
								type="submit"
								disabled={isPending}
								aria-busy={isPending}
								className="group magnetic cursor__hoverable inline-flex w-fit items-center gap-2 rounded-full border border-[#00de51]/40 bg-[#00de51]/15 px-6 py-3 text-sm font-medium text-[#00de51] transition-all duration-200 hover:border-[#00de51]/60 hover:bg-[#00de51]/25 disabled:opacity-50 disabled:cursor-not-allowed"
							>
								{isPending
									? 'Sending...'
									: content?.ctaText.trim()
										? content.ctaText
										: 'Write email'}
								{isPending ? (
									<Loader2 className="size-3.75 animate-spin" />
								) : (
									<Send className="size-3.75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
								)}
							</button>
						</div>

						<div className="flex flex-col gap-2 min-[600px]:items-end min-[600px]:text-right">
							<span className="text-xs uppercase tracking-[0.12em] text-[#FFFFFF5C]">
								Or email me directly
							</span>

							<div className="flex flex-wrap items-center gap-3">
								<a
									href={`mailto:${EMAIL}`}
									className="cursor__hoverable group inline-flex items-center gap-1.5 text-sm font-medium text-[#FFFFFFB8] transition-colors duration-200 hover:text-[#00de51] cursor-pointer"
								>
									<Mail className="size-3.75" />
									<span className="border-b border-current pb-0.5">{EMAIL}</span>
								</a>

								<button
									type="button"
									onClick={copyEmail}
									aria-label="Copy email address"
									className="cursor__hoverable inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/65 transition-colors duration-200 hover:border-white/30 hover:bg-white/5 hover:text-white cursor-pointer"
								>
									<Copy className="size-3.25" />
									Copy
								</button>
							</div>
						</div>
					</div>
				</form>
			</div>
		</section>
	);
}
