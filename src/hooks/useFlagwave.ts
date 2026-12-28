'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { CardWave, type Stage } from '@/lib/flagwave/CardWave';
import {
	registerCardWave,
	unregisterCardWave,
	clearAllCardWaves,
} from '@/lib/flagwave/cardWaveRegistry';

export function useFlagwave() {
	const canvasRef = useRef<HTMLCanvasElement | null>(null);
	const stageRef = useRef<Stage | null>(null);
	const cardsRef = useRef<CardWave[]>([]);
	const rafIdRef = useRef(0);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;

		const renderer = new THREE.WebGLRenderer({
			canvas,
			antialias: true,
			alpha: true,
			powerPreference: 'high-performance',
		});
		renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
		renderer.setClearColor(0x000000, 0);

		const scene = new THREE.Scene();
		const camera = new THREE.PerspectiveCamera(
			45,
			window.innerWidth / window.innerHeight,
			0.1,
			20000,
		);

		const resize = () => {
			const w = window.innerWidth;
			const h = window.innerHeight;
			const fovRad = (camera.fov * Math.PI) / 180;
			camera.aspect = w / h;
			camera.position.set(0, 0, (0.5 * h) / Math.tan(0.5 * fovRad));
			camera.updateProjectionMatrix();
			renderer.setSize(w, h, false);
		};
		resize();

		const stage: Stage = { renderer, scene, camera, canvas };
		stageRef.current = stage;

		// ── Build CardWave for each card, register in the shared map ──
		// Poll on rAF until the .project-card elements exist (Sanity content
		// may land after this effect fires). Once found, build each card once.
		let buildRaf = 0;
		const buildCards = () => {
			const cardEls = document.querySelectorAll<HTMLElement>('.project-card');
			if (cardEls.length === 0) {
				buildRaf = requestAnimationFrame(buildCards);
				return;
			}
			cardEls.forEach((el) => {
				const cw = new CardWave(el, stage);
				cardsRef.current.push(cw);
				registerCardWave(el, cw);
			});
		};
		buildCards();

		const loop = () => {
			const now = performance.now();
			for (const cw of cardsRef.current) {
				cw.updatePosition();
				cw.tick(now);
			}
			renderer.render(scene, camera);
			rafIdRef.current = requestAnimationFrame(loop);
		};
		rafIdRef.current = requestAnimationFrame(loop);

		const onResize = () => {
			resize();
			for (const cw of cardsRef.current) cw.updatePosition();
		};
		window.addEventListener('resize', onResize);

		return () => {
			window.removeEventListener('resize', onResize);
			cancelAnimationFrame(rafIdRef.current);
			cancelAnimationFrame(buildRaf);
			for (const cw of cardsRef.current) {
				unregisterCardWave(cw['cardEl'] as HTMLElement);
				cw.dispose();
			}
			cardsRef.current = [];
			clearAllCardWaves();
			renderer.dispose();
			stageRef.current = null;
		};
	}, []);

	return { canvasRef };
}

// 'use client';

// import { useEffect, useRef } from 'react';
// import * as THREE from 'three';
// import { CardWave, type Stage } from '@/lib/flagwave/CardWave';
// import {
// 	registerCardWave,
// 	unregisterCardWave,
// 	clearAllCardWaves,
// } from '@/lib/flagwave/cardWaveRegistry';

// export function useFlagwave() {
// 	const canvasRef = useRef<HTMLCanvasElement | null>(null);
// 	const stageRef = useRef<Stage | null>(null);
// 	const cardsRef = useRef<CardWave[]>([]);
// 	const rafIdRef = useRef(0);

// 	useEffect(() => {
// 		const canvas = canvasRef.current;
// 		if (!canvas) return;

// 		const renderer = new THREE.WebGLRenderer({
// 			canvas,
// 			antialias: true,
// 			alpha: true,
// 			powerPreference: 'high-performance',
// 		});
// 		renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
// 		renderer.setClearColor(0x000000, 0);

// 		const scene = new THREE.Scene();
// 		const camera = new THREE.PerspectiveCamera(
// 			45,
// 			window.innerWidth / window.innerHeight,
// 			0.1,
// 			20000,
// 		);

// 		const resize = () => {
// 			const w = window.innerWidth;
// 			const h = window.innerHeight;
// 			const fovRad = (camera.fov * Math.PI) / 180;
// 			camera.aspect = w / h;
// 			camera.position.set(0, 0, (0.5 * h) / Math.tan(0.5 * fovRad));
// 			camera.updateProjectionMatrix();
// 			renderer.setSize(w, h, false);
// 		};
// 		resize();

// 		const stage: Stage = { renderer, scene, camera, canvas };
// 		stageRef.current = stage;

// 		// ── Build CardWave for each card, register in the shared map ──
// 		const cardEls = document.querySelectorAll<HTMLElement>('.project-card');
// 		cardEls.forEach((el) => {
// 			const cw = new CardWave(el, stage);
// 			cardsRef.current.push(cw);
// 			registerCardWave(el, cw);
// 		});

// 		const loop = () => {
// 			const now = performance.now();
// 			for (const cw of cardsRef.current) {
// 				cw.updatePosition();
// 				cw.tick(now);
// 			}
// 			renderer.render(scene, camera);
// 			rafIdRef.current = requestAnimationFrame(loop);
// 		};
// 		rafIdRef.current = requestAnimationFrame(loop);

// 		const onResize = () => {
// 			resize();
// 			for (const cw of cardsRef.current) cw.updatePosition();
// 		};
// 		window.addEventListener('resize', onResize);

// 		return () => {
// 			window.removeEventListener('resize', onResize);
// 			cancelAnimationFrame(rafIdRef.current);
// 			for (const cw of cardsRef.current) {
// 				unregisterCardWave(cw['cardEl'] as HTMLElement);
// 				cw.dispose();
// 			}
// 			cardsRef.current = [];
// 			clearAllCardWaves();
// 			renderer.dispose();
// 			stageRef.current = null;
// 		};
// 	}, []);

// 	return { canvasRef };
// }
