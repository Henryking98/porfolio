'use server';

import { contactSchema } from '@/lib/schemas/contact';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export type ContactState = {
	success: boolean;
	errors?: Record<string, string[]>;
	message?: string;
};

export async function submitContact(
	prevState: ContactState,
	formData: FormData,
): Promise<ContactState> {
	const raw = {
		name: String(formData.get('name') ?? ''),
		email: String(formData.get('email') ?? ''),
		message: String(formData.get('message') ?? ''),
	};

	const parsed = contactSchema.safeParse(raw);
	if (!parsed.success) {
		return {
			success: false,
			errors: parsed.error.flatten().fieldErrors,
		};
	}

	const { name, email, message } = parsed.data;

	try {
		const { error } = await resend.emails.send({
			from: 'Portfolio Contact <onboarding@resend.dev>',
			to: 'henixtech@gmail.com',
			replyTo: email,
			subject: `Portfolio enquiry from ${name}`,
			text: `${message}\n\nReply to: ${email}`,
		});

		if (error) {
			console.error('Resend error:', error);
			return {
				success: false,
				message:
					"Your message couldn't be sent right now. Please try again in a moment, or email me directly at henixtech@gmail.com.",
			};
		}

		return {
			success: true,
			message: "Thanks for reaching out — I'll get back to you within 24 hours.",
		};
	} catch (err) {
		console.error('Contact form error:', err);
		return {
			success: false,
			message:
				'Something interrupted the send. Please try again, or email me directly at henixtech@gmail.com.',
		};
	}
}
