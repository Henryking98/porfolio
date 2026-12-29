import { notFound } from 'next/navigation';
import { getProjectBySlug, getProjects } from '@/sanity/lib/content';
import { WorkDetail } from '@/components/organisms/work/WorkDetail';

export default async function WorkDetailPage({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;

	// Fetch the current project AND the full list from Sanity in parallel.
	const [project, allProjects] = await Promise.all([getProjectBySlug(slug), getProjects()]);

	if (!project) notFound();

	// Find the current project in the ordered Sanity list.
	// `getProjects()` returns projects sorted by title
	const index = allProjects.findIndex((p) => p.id === slug);

	const prev = index > 0 ? allProjects[index - 1] : null;
	const next = index >= 0 && index < allProjects.length - 1 ? allProjects[index + 1] : null;

	return (
		<>
			<style>{`
				@media (min-width: 1280px) {
					html { font-size: clamp(16px, 1.041667vw, 64px); }
				}
			`}</style>
			<WorkDetail project={project} prev={prev} next={next} />
		</>
	);
}
