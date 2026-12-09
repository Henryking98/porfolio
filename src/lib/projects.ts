export type ProjectPos = 'left' | 'right' | 'center';

export type Project = {
	id: string;
	title: string;
	description: string;
	image: string;
	href: string;
	pos: ProjectPos;
};

export const projects: Project[] = [
	{
		id: 'property-rental',
		title: 'Property Rental App',
		description:
			'A four-role rental workflow rebuilt as one mobile experience — tenants, landlords, agents, and lawyers operating on the same data with real-time chat and e-signing.',
		image: '/assets/images/work-1.webp',
		href: '/work/property-rental',
		pos: 'left',
	},
	{
		id: 'course-platform',
		title: 'AI Course Platform',
		description:
			'Lesson gating, AI-evaluated answers, and SSE-streamed responses that make learning feel immediate instead of waiting on a loading spinner.',
		image: '/assets/images/work-2.webp',
		href: '/work/course-platform',
		pos: 'right',
	},
	{
		id: 'business-advisor',
		title: 'AI Business Advisor',
		description:
			"A streaming chat that draws on each user's business context — closer to an ongoing conversation than a generic chatbot.",
		image: '/assets/images/work-3.png',
		href: '/work/business-advisor',
		pos: 'center',
	},
	{
		id: 'project-four',
		title: 'Project Four',
		description: 'Replace with your fourth project description.',
		image: '/assets/images/work-1.webp',
		href: '/work/project-four',
		pos: 'left',
	},
	{
		id: 'project-five',
		title: 'Project Five',
		description: 'Replace with your fifth project description.',
		image: '/assets/images/work-2.webp',
		href: '/work/project-five',
		pos: 'right',
	},
	{
		id: 'project-six',
		title: 'Project Six',
		description: 'Replace with your sixth project description.',
		image: '/assets/images/work-3.png',
		href: '/work/project-six',
		pos: 'center',
	},
];
