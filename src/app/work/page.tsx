import type { Metadata } from 'next';
import { CardWaveCanvas } from '@/components/organisms/work/CardWaveCanvas';
import { ProjectCards } from '@/components/organisms/work/ProjectCards';
import { WorkIntro } from '@/components/organisms/work/WorkIntro';
import { LineCanvas } from '@/components/organisms/work/LineCanvas';
import { WorkOutro } from '@/components/organisms/work/WorkOutro';
import { projects as fallbackProjects } from '@/lib/projects';
import { getWorkPageContent } from '@/sanity/lib/content';

export const metadata: Metadata = {
	title: 'Work',
	description: 'Selected projects — web & mobile products I designed and built.',
};

export default async function WorksPage() {
	const workPage = await getWorkPageContent();
	const cardProjects = workPage?.projects.length
		? workPage.projects.map((project) => {
				const fallbackProject = fallbackProjects.find(({ id }) => id === project.id);

				return {
					...project,
					description: project.description?.trim()
						? project.description
						: (fallbackProject?.description ?? ''),
				};
			})
		: fallbackProjects;

	return (
		<main className="relative min-h-screen w-full overflow-x-clip bg-[#090A09]">
			{/* Work-page-only fluid root — scales rem with the viewport.
			    Scoped: this <style> is removed when navigating away from /work. */}
			<style>{`
				@media (min-width: 1280px) {
					html { font-size: clamp(16px, 1.041667vw, 64px); }
				}
			`}</style>

			{/* Work-specific ambient background */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
			>
				{/* Upper green ambient light */}
				<div className="absolute top-[-12%] left-[-18%] h-212.5 w-212.5 rounded-full bg-[radial-gradient(circle,rgba(0,222,81,0.025)_0%,rgba(0,222,81,0.008)_42%,transparent_72%)] blur-[100px]" />

				{/* Lower neutral ambient light */}
				<div className="absolute top-[42%] right-[-25%] h-225 w-225 rounded-full bg-[radial-gradient(circle,rgba(135,145,135,0.025)_0%,rgba(135,145,135,0.007)_45%,transparent_72%)] blur-[110px]" />

				{/* Subtle green light near the lower section */}
				<div className="absolute bottom-[-5%] left-[-20%] h-175 w-175 rounded-full bg-[radial-gradient(circle,rgba(0,222,81,0.015)_0%,transparent_70%)] blur-[100px]" />

				{/* Overall tonal depth */}
				<div className="absolute inset-0 bg-linear-to-b from-transparent via-[#090A09]/6 to-[#090A09]/25" />
			</div>

			<WorkIntro
				intro={workPage?.intro}
				images={cardProjects.map((project) => project.image).filter(Boolean)}
			/>
			<ProjectCards projects={cardProjects} />
			<WorkOutro closing={workPage?.closing} />

			<CardWaveCanvas />
			<LineCanvas />
		</main>
	);
}
