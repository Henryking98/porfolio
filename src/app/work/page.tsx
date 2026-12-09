'use client';

import { CardWaveCanvas } from '@/components/organisms/work/CardWaveCanvas';
import { ProjectCards } from '@/components/organisms/work/ProjectCards';
import { WorkIntro } from '@/components/organisms/work/WorkIntro';

export default function WorksPage() {
	return (
		<main className="relative min-h-screen w-full overflow-x-clip">
			<WorkIntro />
			<ProjectCards />
			<CardWaveCanvas />
		</main>
	);
}
