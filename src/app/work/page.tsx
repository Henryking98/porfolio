'use client';

import { CardWaveCanvas } from '@/components/organisms/work/CardWaveCanvas';
import { ProjectCards } from '@/components/organisms/work/ProjectCards';
import { WorkIntro } from '@/components/organisms/work/WorkIntro';
import { LineCanvas } from '@/components/organisms/work/LineCanvas';

export default function WorksPage() {
	return (
		<main className="relative min-h-screen w-full overflow-x-clip">
			<WorkIntro />
			<ProjectCards />
			<CardWaveCanvas />
			<LineCanvas />
		</main>
	);
}
