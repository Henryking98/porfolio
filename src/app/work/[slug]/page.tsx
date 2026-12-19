import { notFound } from 'next/navigation';
import { projects } from '@/lib/projects';
import { WorkDetail } from '@/components/organisms/work/WorkDetail';

export default async function WorkDetailPage({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	const project = projects.find((p) => p.id === slug);
	if (!project) notFound();

	const index = projects.findIndex((p) => p.id === slug);
	const prev = projects[index - 1] ?? null;
	const next = projects[index + 1] ?? null;

	return <WorkDetail project={project} prev={prev} next={next} />;
}
