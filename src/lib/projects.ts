export type ProjectPos = 'left' | 'right' | 'center';

export type ProjectSection = {
	id: string;
	label: string;
	content: string;
};

export type ProjectGalleryImage = {
	src: string;
	alt: string;
	withBg: boolean;
	aspect: 'portrait' | 'landscape' | 'square' | 'tall' | 'wide';
};

export type Project = {
	id: string;
	title: string;
	description: string;
	image: string;
	href: string;
	pos: ProjectPos;

	// Detail page fields
	tagline: string;
	websiteUrl?: string;
	role: string[];
	techStack: string[];
	sections: ProjectSection[];
	gallery: ProjectGalleryImage[];
};

export const projects: Project[] = [
	{
		id: 'property-rental',
		title: 'Property Rental App',
		description:
			'A multi-role property rental platform connecting tenants, landlords, agents, and lawyers through shared property workflows, real-time communication, and digital document signing.',
		image: '/assets/images/work-1.webp',
		websiteUrl: 'https://your-project-website.com',
		href: '/work/property-rental',
		pos: 'left',
		tagline: 'One connected rental experience for everyone involved in the process.',
		role: [
			'Lead Frontend Engineering',
			'Mobile Development',
			'Real-time Architecture',
			'Product Engineering',
		],
		techStack: [
			'React Native',
			'TypeScript',
			'Server-Sent Events',
			'Socket.IO',
			'Mapbox',
			'DocuSign',
		],
		sections: [
			{
				id: 'context',
				label: 'THE CONTEXT',
				content:
					'Property rental involves several people, each with different responsibilities and expectations. Tenants, landlords, agents, and lawyers need to coordinate around the same properties and documents. The challenge was bringing these separate workflows together without making the experience complicated for any of the roles.',
			},
			{
				id: 'engineering',
				label: 'ENGINEERING',
				content:
					'The experience was structured around shared property information and role-specific workflows. Each user interacts with the parts of the rental process relevant to their responsibilities, while communication, property discovery, and document-related actions remain connected across the platform.',
			},
			{
				id: 'features',
				label: 'KEY FEATURES',
				content:
					'Role-based access · Real-time messaging · Property map discovery · Digital document signing · Shared rental timeline · Cross-role notifications.',
			},
			{
				id: 'result',
				label: 'THE RESULT',
				content:
					'A connected mobile experience that brings property discovery, rental coordination, communication, and document signing into one place. Each role can participate in the same rental journey without relying on disconnected processes.',
			},
		],
		gallery: [
			{
				src: '/assets/images/work-1.webp',
				alt: 'Property Rental App — home screen',
				withBg: true,
				aspect: 'landscape',
			},
			{
				src: '/assets/images/work-2.webp',
				alt: 'Property Rental App — map view',
				withBg: false,
				aspect: 'portrait',
			},
			{
				src: '/assets/images/work-3.png',
				alt: 'Property Rental App — chat view',
				withBg: true,
				aspect: 'square',
			},
			{
				src: '/assets/images/work-1.webp',
				alt: 'Property Rental App — signing flow',
				withBg: false,
				aspect: 'tall',
			},
		],
	},

	{
		id: 'course-platform',
		title: 'AI Course Platform',
		description:
			'An interactive learning platform combining structured lessons, gated progression, and AI-assisted answer evaluation with streamed feedback.',
		image: '/assets/images/work-2.webp',
		websiteUrl: 'https://your-project-website.com',
		href: '/work/course-platform',
		pos: 'right',
		tagline: 'An interactive learning experience where feedback keeps pace with the learner.',
		role: [
			'Frontend Engineering',
			'AI Integration',
			'Streaming Architecture',
			'Interaction Design',
		],
		techStack: ['Server-Sent Events'],
		sections: [
			{
				id: 'context',
				label: 'THE CONTEXT',
				content:
					'Learning platforms need to do more than present lessons. Learners should be able to demonstrate their understanding, receive useful feedback, and progress through content in a structured way. The challenge was making AI-assisted evaluation feel responsive while ensuring lesson progression remained tied to completion.',
			},
			{
				id: 'engineering',
				label: 'ENGINEERING',
				content:
					'The learning experience combines gated lesson progression with AI-assisted answer evaluation. Server-Sent Events are used to stream evaluation responses as they are generated, while application state keeps track of lesson completion and learner progress.',
			},
			{
				id: 'features',
				label: 'KEY FEATURES',
				content:
					'Lesson gating · AI-evaluated answers · Server-Sent Events streaming · Progress persistence · Real-time feedback · Adaptive difficulty.',
			},
			{
				id: 'result',
				label: 'THE RESULT',
				content:
					'Learners receive feedback progressively instead of waiting for a single completed response. Lesson progression remains structured, giving the platform a more interactive learning flow.',
			},
		],
		gallery: [
			{
				src: '/assets/images/work-2.webp',
				alt: 'AI Course Platform — lesson view',
				withBg: true,
				aspect: 'landscape',
			},
			{
				src: '/assets/images/work-3.png',
				alt: 'AI Course Platform — AI feedback',
				withBg: false,
				aspect: 'square',
			},
			{
				src: '/assets/images/work-1.webp',
				alt: 'AI Course Platform — progress',
				withBg: true,
				aspect: 'portrait',
			},
			{
				src: '/assets/images/work-2.webp',
				alt: 'AI Course Platform — dashboard',
				withBg: false,
				aspect: 'tall',
			},
		],
	},

	{
		id: 'business-advisor',
		title: 'AI Business Advisor',
		description:
			'A context-aware AI assistant that uses business information and conversation history to deliver more relevant, continuous guidance through a streaming chat experience.',
		image: '/assets/images/work-3.png',
		websiteUrl: 'https://your-project-website.com',
		href: '/work/business-advisor',
		pos: 'left',
		tagline: 'An AI advisor built around the context of the business it supports.',
		role: ['Frontend Engineering', 'AI Integration', 'Streaming UX', 'State Architecture'],
		techStack: ['Server-Sent Events'],
		sections: [
			{
				id: 'context',
				label: 'THE CONTEXT',
				content:
					'Generic AI chat experiences often lack the context needed to provide useful, continuous business guidance. Without access to relevant business information and previous conversations, users are left repeating themselves and rebuilding context with every interaction.',
			},
			{
				id: 'engineering',
				label: 'ENGINEERING',
				content:
					'The advisor uses business-specific context alongside conversation history to inform its responses. Server-Sent Events deliver responses progressively, while persisted conversation history helps maintain continuity between sessions.',
			},
			{
				id: 'features',
				label: 'KEY FEATURES',
				content:
					'Context-aware responses · Persistent conversation history · Streamed replies · Business-grounded advice · Continuous session state.',
			},
			{
				id: 'result',
				label: 'THE RESULT',
				content:
					'A more continuous advisory experience where responses are grounded in business context and users can follow conversations as they develop, rather than treating every interaction as a fresh exchange.',
			},
		],
		gallery: [
			{
				src: '/assets/images/work-3.png',
				alt: 'AI Business Advisor — chat',
				withBg: true,
				aspect: 'landscape',
			},
			{
				src: '/assets/images/work-1.webp',
				alt: 'AI Business Advisor — context panel',
				withBg: false,
				aspect: 'portrait',
			},
			{
				src: '/assets/images/work-2.webp',
				alt: 'AI Business Advisor — streaming response',
				withBg: true,
				aspect: 'square',
			},
			{
				src: '/assets/images/work-3.png',
				alt: 'AI Business Advisor — history view',
				withBg: false,
				aspect: 'tall',
			},
		],
	},

	// Placeholder projects — replace with real project information.
	{
		id: 'project-four',
		title: 'Project Four',
		description: 'Project description coming soon.',
		image: '/assets/images/work-1.webp',
		href: '/work/project-four',
		pos: 'center',
		tagline: 'Project introduction coming soon.',
		role: [],
		techStack: [],
		sections: [
			{
				id: 'context',
				label: 'THE CONTEXT',
				content: 'Project challenge details coming soon.',
			},
			{
				id: 'engineering',
				label: 'ENGINEERING',
				content: 'Project approach details coming soon.',
			},
			{
				id: 'features',
				label: 'KEY FEATURES',
				content: 'Project features coming soon.',
			},
			{
				id: 'result',
				label: 'THE RESULT',
				content: 'Project outcome details coming soon.',
			},
		],
		gallery: [
			{
				src: '/assets/images/work-1.webp',
				alt: 'Project Four — preview',
				withBg: true,
				aspect: 'landscape',
			},
			{
				src: '/assets/images/work-2.webp',
				alt: 'Project Four — project screen',
				withBg: false,
				aspect: 'portrait',
			},
			{
				src: '/assets/images/work-3.png',
				alt: 'Project Four — project screen',
				withBg: true,
				aspect: 'square',
			},
			{
				src: '/assets/images/work-1.webp',
				alt: 'Project Four — project screen',
				withBg: false,
				aspect: 'tall',
			},
		],
	},

	{
		id: 'project-five',
		title: 'Project Five',
		description: 'Project description coming soon.',
		image: '/assets/images/work-2.webp',
		href: '/work/project-five',
		pos: 'right',
		tagline: 'Project introduction coming soon.',
		role: [],
		techStack: [],
		sections: [
			{
				id: 'context',
				label: 'THE CONTEXT',
				content: 'Project challenge details coming soon.',
			},
			{
				id: 'engineering',
				label: 'ENGINEERING',
				content: 'Project approach details coming soon.',
			},
			{
				id: 'features',
				label: 'KEY FEATURES',
				content: 'Project features coming soon.',
			},
			{
				id: 'result',
				label: 'THE RESULT',
				content: 'Project outcome details coming soon.',
			},
		],
		gallery: [
			{
				src: '/assets/images/work-2.webp',
				alt: 'Project Five — preview',
				withBg: true,
				aspect: 'landscape',
			},
			{
				src: '/assets/images/work-3.png',
				alt: 'Project Five — project screen',
				withBg: false,
				aspect: 'square',
			},
			{
				src: '/assets/images/work-1.webp',
				alt: 'Project Five — project screen',
				withBg: true,
				aspect: 'portrait',
			},
			{
				src: '/assets/images/work-2.webp',
				alt: 'Project Five — project screen',
				withBg: false,
				aspect: 'tall',
			},
		],
	},

	{
		id: 'project-six',
		title: 'Project Six',
		description: 'Project description coming soon.',
		image: '/assets/images/work-3.png',
		href: '/work/project-six',
		pos: 'left',
		tagline: 'Project introduction coming soon.',
		role: [],
		techStack: [],
		sections: [
			{
				id: 'context',
				label: 'THE CONTEXT',
				content: 'Project challenge details coming soon.',
			},
			{
				id: 'engineering',
				label: 'ENGINEERING',
				content: 'Project approach details coming soon.',
			},
			{
				id: 'features',
				label: 'KEY FEATURES',
				content: 'Project features coming soon.',
			},
			{
				id: 'result',
				label: 'THE RESULT',
				content: 'Project outcome details coming soon.',
			},
		],
		gallery: [
			{
				src: '/assets/images/work-3.png',
				alt: 'Project Six — preview',
				withBg: true,
				aspect: 'landscape',
			},
			{
				src: '/assets/images/work-1.webp',
				alt: 'Project Six — project screen',
				withBg: false,
				aspect: 'portrait',
			},
			{
				src: '/assets/images/work-2.webp',
				alt: 'Project Six — project screen',
				withBg: true,
				aspect: 'square',
			},
			{
				src: '/assets/images/work-3.png',
				alt: 'Project Six — project screen',
				withBg: false,
				aspect: 'tall',
			},
		],
	},

	{
		id: 'project-seven',
		title: 'Project Seven',
		description: 'Project description coming soon.',
		image: '/assets/images/work-1.webp',
		href: '/work/project-seven',
		pos: 'center',
		tagline: 'Project introduction coming soon.',
		role: [],
		techStack: [],
		sections: [
			{
				id: 'context',
				label: 'THE CONTEXT',
				content: 'Project challenge details coming soon.',
			},
			{
				id: 'engineering',
				label: 'ENGINEERING',
				content: 'Project approach details coming soon.',
			},
			{
				id: 'features',
				label: 'KEY FEATURES',
				content: 'Project features coming soon.',
			},
			{
				id: 'result',
				label: 'THE RESULT',
				content: 'Project outcome details coming soon.',
			},
		],
		gallery: [
			{
				src: '/assets/images/work-1.webp',
				alt: 'Project Seven — preview',
				withBg: true,
				aspect: 'landscape',
			},
			{
				src: '/assets/images/work-2.webp',
				alt: 'Project Seven — project screen',
				withBg: false,
				aspect: 'portrait',
			},
			{
				src: '/assets/images/work-3.png',
				alt: 'Project Seven — project screen',
				withBg: true,
				aspect: 'square',
			},
			{
				src: '/assets/images/work-1.webp',
				alt: 'Project Seven — project screen',
				withBg: false,
				aspect: 'tall',
			},
		],
	},

	{
		id: 'project-eight',
		title: 'Project Eight',
		description: 'Project description coming soon.',
		image: '/assets/images/work-2.webp',
		href: '/work/project-eight',
		pos: 'right',
		tagline: 'Project introduction coming soon.',
		role: [],
		techStack: [],
		sections: [
			{
				id: 'context',
				label: 'THE CONTEXT',
				content: 'Project challenge details coming soon.',
			},
			{
				id: 'engineering',
				label: 'ENGINEERING',
				content: 'Project approach details coming soon.',
			},
			{
				id: 'features',
				label: 'KEY FEATURES',
				content: 'Project features coming soon.',
			},
			{
				id: 'result',
				label: 'THE RESULT',
				content: 'Project outcome details coming soon.',
			},
		],
		gallery: [
			{
				src: '/assets/images/work-2.webp',
				alt: 'Project Eight — preview',
				withBg: true,
				aspect: 'landscape',
			},
			{
				src: '/assets/images/work-3.png',
				alt: 'Project Eight — project screen',
				withBg: false,
				aspect: 'square',
			},
			{
				src: '/assets/images/work-1.webp',
				alt: 'Project Eight — project screen',
				withBg: true,
				aspect: 'portrait',
			},
			{
				src: '/assets/images/work-2.webp',
				alt: 'Project Eight — project screen',
				withBg: false,
				aspect: 'tall',
			},
		],
	},

	{
		id: 'project-nine',
		title: 'Project Nine',
		description: 'Project description coming soon.',
		image: '/assets/images/work-3.png',
		href: '/work/project-nine',
		pos: 'left',
		tagline: 'Project introduction coming soon.',
		role: [],
		techStack: [],
		sections: [
			{
				id: 'context',
				label: 'THE CONTEXT',
				content: 'Project challenge details coming soon.',
			},
			{
				id: 'engineering',
				label: 'ENGINEERING',
				content: 'Project approach details coming soon.',
			},
			{
				id: 'features',
				label: 'KEY FEATURES',
				content: 'Project features coming soon.',
			},
			{
				id: 'result',
				label: 'THE RESULT',
				content: 'Project outcome details coming soon.',
			},
		],
		gallery: [
			{
				src: '/assets/images/work-3.png',
				alt: 'Project Nine — preview',
				withBg: true,
				aspect: 'landscape',
			},
			{
				src: '/assets/images/work-1.webp',
				alt: 'Project Nine — project screen',
				withBg: false,
				aspect: 'portrait',
			},
			{
				src: '/assets/images/work-2.webp',
				alt: 'Project Nine — project screen',
				withBg: true,
				aspect: 'square',
			},
			{
				src: '/assets/images/work-3.png',
				alt: 'Project Nine — project screen',
				withBg: false,
				aspect: 'tall',
			},
		],
	},
];
