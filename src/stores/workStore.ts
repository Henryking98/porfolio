import { create } from 'zustand';

export interface ActiveProject {
	id: string;
	title: string;
	role: string;
	description: string;
	image: string;
	href: string;
	tech: string[];
}

interface WorkStore {
	activeProject: ActiveProject | null;
	setActiveProject: (project: ActiveProject | null) => void;
}

export const useWorkStore = create<WorkStore>((set) => ({
	activeProject: null,
	setActiveProject: (project) => set({ activeProject: project }),
}));
