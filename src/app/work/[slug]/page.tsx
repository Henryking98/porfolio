import { notFound } from 'next/navigation';
import { projects } from '@/lib/projects';
import { getProjectBySlug } from '@/sanity/lib/content';
import { WorkDetail } from '@/components/organisms/work/WorkDetail';

export default async function WorkDetailPage({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	const project = await getProjectBySlug(slug);
	if (!project) notFound();

	const index = projects.findIndex((p) => p.id === slug);
	const prev = index > 0 ? projects[index - 1] : null;
	const next = index >= 0 ? projects[index + 1] ?? null : null;

	return <WorkDetail project={project} prev={prev} next={next} />;
}
