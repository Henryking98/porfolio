'use client';

import { useWorkStore } from '@/stores/workStore';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ProfileCard } from './ProfileCard';
import { ProjectSidebar } from './ProjectSidebar';

export function SidebarShell() {
	const activeProject = useWorkStore((s) => s.activeProject);
	const profileWrapRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const el = profileWrapRef.current;
		if (!el) return;

		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			gsap.set(el, {
				opacity: activeProject ? 0 : 1,
				visibility: activeProject ? 'hidden' : 'visible',
			});
			return;
		}

		gsap.killTweensOf(el);

		if (activeProject) {
			gsap.to(el, { opacity: 0, visibility: 'hidden', duration: 0.4, ease: 'power2.inOut' });
		} else {
			gsap.to(el, { opacity: 1, visibility: 'visible', duration: 0.5, ease: 'power2.out' });
		}
	}, [activeProject]);

	return (
		<>
			{/* ProfileCard — Shell fades this out when project is active */}
			<div
				ref={profileWrapRef}
				className="fixed left-0 top-0 z-40 h-svh w-[min(40vw,520px)] p-5 py-7.5 max-[1200px]:w-[42vw] max-[760px]:static max-[760px]:h-150 max-[760px]:w-full max-[760px]:p-0 max-[760px]:mb-6"
			>
				<ProfileCard />
			</div>

			{/* ProjectSidebar — has its own fade */}
			<ProjectSidebar />
		</>
	);
}
