// import * as THREE from 'three';
// import { VERTEX_SHADER, FRAGMENT_SHADER } from './shaders';

// export type Stage = {
// 	renderer: THREE.WebGLRenderer;
// 	scene: THREE.Scene;
// 	camera: THREE.PerspectiveCamera;
// 	canvas: HTMLCanvasElement;
// };

// function easeInOutCubic(x: number) {
// 	return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
// }

// export class CardWave {
// 	private cardEl: HTMLElement;
// 	private stage: Stage;
// 	private thumb: HTMLElement | null;
// 	private img: HTMLImageElement | null;

// 	mesh: THREE.Mesh | null = null;
// 	restX: Float32Array | null = null;
// 	restY: Float32Array | null = null;
// 	lastW = 0; // current box width (container)
// 	lastH = 0; // current box height (container)
// 	planeW = 0; // actual plane width (image aspect-fitted)
// 	planeH = 0; // actual plane height (image aspect-fitted)
// 	texAspect = 0; // natural aspect of the image (w/h)
// 	texReady = false;

// 	// state machine
// 	running = false;
// 	hover = false;
// 	pointerInside = false;
// 	hoverQueued = false;
// 	settling = false;
// 	settleFrom = 0;
// 	settleT = 0;
// 	settleStart = 0;
// 	startTime = 0;
// 	curWAmt = 0;
// 	curWaveT = 0;

// 	// ──line-driven reveal ──
// 	revealed = false;
// 	alphaCurrent = 0;
// 	alphaTarget = 0;

// 	private _onEnter: () => void;
// 	private _onLeave: () => void;

// 	constructor(cardEl: HTMLElement, stage: Stage) {
// 		this.cardEl = cardEl;
// 		this.stage = stage;
// 		this.thumb = cardEl.querySelector<HTMLElement>('.card-thumb');
// 		this.img = this.thumb?.querySelector<HTMLImageElement>('img') ?? null;

// 		this._onEnter = () => this.startHover();
// 		this._onLeave = () => this.stopHover();

// 		this.build();
// 		this.bindHover();
// 	}

// 	build() {
// 		if (!this.thumb || !this.img) return;
// 		const rect = this.thumb.getBoundingClientRect();
// 		const w = rect.width;
// 		const h = rect.height;
// 		if (w < 2 || h < 2) return;

// 		this.lastW = w;
// 		this.lastH = h;

// 		// Start with a plane matching the container. We'll shrink it to the
// 		// texture's aspect ratio once the texture loads.
// 		const geo = new THREE.PlaneGeometry(w, h, 32, 24);
// 		const pos = geo.attributes.position as THREE.BufferAttribute;
// 		this.restX = new Float32Array(pos.count);
// 		this.restY = new Float32Array(pos.count);
// 		for (let i = 0; i < pos.count; i++) {
// 			this.restX[i] = pos.getX(i);
// 			this.restY[i] = pos.getY(i);
// 		}

// 		const loader = new THREE.TextureLoader();
// 		const texture = loader.load(this.img.currentSrc || this.img.src, () => {
// 			this.texReady = true;
// 			this.img!.style.visibility = 'hidden';
// 			// Once we know the image's natural dimensions, resize the plane
// 			// to match its aspect ratio (letterboxed inside the card box).
// 			const image = texture.image as HTMLImageElement | undefined;
// 			if (image && image.width && image.height) {
// 				this.texAspect = image.width / image.height;
// 				this.rebuild(this.lastW, this.lastH);
// 			}
// 		});
// 		texture.minFilter = THREE.LinearFilter;
// 		texture.magFilter = THREE.LinearFilter;
// 		texture.generateMipmaps = false;

// 		const material = new THREE.ShaderMaterial({
// 			uniforms: {
// 				map: { value: texture },
// 				alpha: { value: 0 },
// 				uSize: { value: new THREE.Vector2(w, h) },
// 				uRadius: { value: 8 },
// 			},
// 			vertexShader: VERTEX_SHADER,
// 			fragmentShader: FRAGMENT_SHADER,
// 			transparent: true,
// 			side: THREE.DoubleSide,
// 			depthTest: false,
// 			depthWrite: false,
// 		});

// 		this.mesh = new THREE.Mesh(geo, material);
// 		this.stage.scene.add(this.mesh);
// 		this.updatePosition();
// 	}

// 	/**
// 	 * Compute the plane size so the image fits inside the container box
// 	 * with its natural aspect ratio (contain / letterbox).
// 	 */
// 	private computePlaneSize(boxW: number, boxH: number): { w: number; h: number } {
// 		if (!this.texAspect) return { w: boxW, h: boxH };
// 		const boxAspect = boxW / boxH;
// 		if (this.texAspect > boxAspect) {
// 			// image wider than box → fit width
// 			return { w: boxW, h: boxW / this.texAspect };
// 		}
// 		// image taller than box → fit height
// 		return { w: boxH * this.texAspect, h: boxH };
// 	}

// 	/**
// 	 * Rebuild the plane geometry + rest arrays + uSize when the container
// 	 * resizes or when the texture loads. The plane is sized to the image's
// 	 * natural aspect ratio and letterboxed inside the container.
// 	 */
// 	private rebuild(boxW: number, boxH: number) {
// 		if (!this.mesh) return;

// 		this.lastW = boxW;
// 		this.lastH = boxH;

// 		const { w, h } = this.computePlaneSize(boxW, boxH);
// 		this.planeW = w;
// 		this.planeH = h;

// 		this.mesh.geometry.dispose();

// 		const geo = new THREE.PlaneGeometry(w, h, 32, 24);
// 		const pos = geo.attributes.position as THREE.BufferAttribute;
// 		this.restX = new Float32Array(pos.count);
// 		this.restY = new Float32Array(pos.count);
// 		for (let i = 0; i < pos.count; i++) {
// 			this.restX[i] = pos.getX(i);
// 			this.restY[i] = pos.getY(i);
// 		}
// 		this.mesh.geometry = geo;

// 		const mat = this.mesh.material as THREE.ShaderMaterial;
// 		// uSize drives the rounded-corner SDF — use the plane's size so the
// 		// rounded corners follow the visible image, not the empty box.
// 		mat.uniforms.uSize.value.set(w, h);
// 	}

// 	// ── called from LineCanvas when line reaches/retreats past dot ──
// 	setRevealed(value: boolean) {
// 		this.revealed = value;
// 		this.alphaTarget = value ? 1 : 0;

// 		if (value && this.texReady && !this.running && !this.hover) {
// 			this.runIntro();
// 		}
// 	}

// 	bindHover() {
// 		this.cardEl.addEventListener('mouseenter', this._onEnter);
// 		this.cardEl.addEventListener('mouseleave', this._onLeave);
// 	}

// 	unbindHover() {
// 		this.cardEl.removeEventListener('mouseenter', this._onEnter);
// 		this.cardEl.removeEventListener('mouseleave', this._onLeave);
// 	}

// 	updatePosition() {
// 		if (!this.mesh || !this.thumb) return;
// 		const rect = this.thumb.getBoundingClientRect();
// 		const w = rect.width;
// 		const h = rect.height;

// 		if (w > 2 && h > 2 && (Math.abs(w - this.lastW) > 1 || Math.abs(h - this.lastH) > 1)) {
// 			this.rebuild(w, h);
// 		}

// 		const worldX = rect.left + rect.width / 2 - window.innerWidth / 2;
// 		const worldY = window.innerHeight / 2 - (rect.top + rect.height / 2);
// 		this.mesh.position.set(worldX, worldY, 0);
// 	}

// 	applyWave(amt: number, time: number) {
// 		if (!this.mesh || !this.restX || !this.restY) return;
// 		const pos = this.mesh.geometry.attributes.position as THREE.BufferAttribute;
// 		const h = this.planeH || this.lastH;
// 		const w = this.planeW || this.lastW;

// 		for (let i = 0; i < pos.count; i++) {
// 			const rx = this.restX[i];
// 			const ry = this.restY[i];
// 			const normalizedY = 1 - (ry / h + 0.5);
// 			const wave =
// 				amt * normalizedY * Math.sin(normalizedY * Math.PI * 1.2 - 1.8 * time) * w * 0.04;
// 			pos.setXYZ(i, rx, ry, wave);
// 		}
// 		pos.needsUpdate = true;
// 	}

// 	runIntro() {
// 		if (!this.texReady) return;
// 		this.hover = false;
// 		this.settling = false;
// 		this.running = true;
// 		this.startTime = performance.now();
// 	}

// 	startHover() {
// 		this.pointerInside = true;
// 		if (!this.texReady) return;
// 		if (this.running && !this.hover) {
// 			this.hoverQueued = true;
// 			return;
// 		}
// 		this.hoverQueued = false;
// 		this.hover = true;
// 		this.settling = false;
// 		this.running = true;
// 		this.startTime = performance.now();
// 	}

// 	stopHover() {
// 		this.pointerInside = false;
// 		this.hoverQueued = false;
// 		if (!this.mesh || !this.texReady) return;
// 		if (this.running && !this.hover) return;
// 		this.hover = false;
// 		this.running = false;
// 		this.settling = true;
// 		this.settleFrom = this.curWAmt;
// 		this.settleT = this.curWaveT;
// 		this.settleStart = performance.now();
// 	}

// 	tick(now: number): boolean {
// 		if (!this.mesh || !this.texReady) return false;

// 		let alphaChanged = false;
// 		if (Math.abs(this.alphaCurrent - this.alphaTarget) > 0.001) {
// 			this.alphaCurrent += (this.alphaTarget - this.alphaCurrent) * 0.08;
// 			if (Math.abs(this.alphaCurrent - this.alphaTarget) <= 0.001) {
// 				this.alphaCurrent = this.alphaTarget;
// 			}
// 			const mat = this.mesh.material as THREE.ShaderMaterial;
// 			mat.uniforms.alpha.value = this.alphaCurrent;
// 			alphaChanged = true;
// 		}

// 		if (this.running) {
// 			const elapsed = now - this.startTime;

// 			if (this.hover) {
// 				const p = (elapsed % 3000) / 3000;
// 				const amt = 0.18 * Math.sin(Math.PI * p);
// 				const phase = p * Math.PI * 2;
// 				this.curWAmt = amt;
// 				this.curWaveT = phase;
// 				this.applyWave(amt, phase);
// 				return true;
// 			}

// 			const p = Math.min(elapsed / 3000, 1);
// 			const amt = easeInOutCubic(Math.sin(Math.PI * p));
// 			const phase = p * Math.PI * 2.2;
// 			this.curWAmt = amt;
// 			this.curWaveT = phase;
// 			this.applyWave(amt, phase);

// 			if (elapsed >= 3000) {
// 				this.applyWave(0, 0);
// 				this.curWAmt = 0;
// 				this.curWaveT = 0;

// 				if (this.hoverQueued && this.pointerInside) {
// 					this.hoverQueued = false;
// 					this.hover = true;
// 					this.running = true;
// 					this.settling = false;
// 					this.startTime = now;
// 				} else {
// 					this.hoverQueued = false;
// 					this.running = false;
// 					this.settling = true;
// 					this.settleFrom = 0;
// 					this.settleT = 0;
// 					this.settleStart = now;
// 				}
// 			}
// 			return true;
// 		}

// 		if (this.settling) {
// 			const dur = this.hover ? 500 : 300;
// 			const p = Math.min((now - this.settleStart) / dur, 1);
// 			const amt = this.settleFrom * (1 - easeInOutCubic(p));
// 			this.curWAmt = amt;
// 			this.applyWave(amt, this.settleT);
// 			if (p >= 1) {
// 				this.settling = false;
// 				this.curWAmt = 0;
// 				this.applyWave(0, 0);
// 			}
// 			return true;
// 		}

// 		return alphaChanged;
// 	}

// 	dispose() {
// 		this.unbindHover();
// 		if (!this.mesh) return;
// 		this.stage.scene.remove(this.mesh);
// 		this.mesh.geometry.dispose();
// 		const mat = this.mesh.material as THREE.ShaderMaterial;
// 		const tex = mat.uniforms.map.value as THREE.Texture | null;
// 		tex?.dispose();
// 		mat.dispose();
// 		this.mesh = null;
// 	}
// }






import * as THREE from 'three';
import { VERTEX_SHADER, FRAGMENT_SHADER } from './shaders';

export type Stage = {
	renderer: THREE.WebGLRenderer;
	scene: THREE.Scene;
	camera: THREE.PerspectiveCamera;
	canvas: HTMLCanvasElement;
};

function easeInOutCubic(x: number) {
	return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export class CardWave {
	private cardEl: HTMLElement;
	private stage: Stage;
	private thumb: HTMLElement | null;
	private img: HTMLImageElement | null;

	mesh: THREE.Mesh | null = null;
	restX: Float32Array | null = null;
	restY: Float32Array | null = null;
	lastW = 0;
	lastH = 0;
	texReady = false;

	// state machine
	running = false;
	hover = false;
	pointerInside = false;
	hoverQueued = false;
	settling = false;
	settleFrom = 0;
	settleT = 0;
	settleStart = 0;
	startTime = 0;
	curWAmt = 0;
	curWaveT = 0;

	// ──line-driven reveal ──
	revealed = false;
	alphaCurrent = 0;
	alphaTarget = 0;

	private _onEnter: () => void;
	private _onLeave: () => void;

	constructor(cardEl: HTMLElement, stage: Stage) {
		this.cardEl = cardEl;
		this.stage = stage;
		this.thumb = cardEl.querySelector<HTMLElement>('.card-thumb');
		this.img = this.thumb?.querySelector<HTMLImageElement>('img') ?? null;

		this._onEnter = () => this.startHover();
		this._onLeave = () => this.stopHover();

		this.build();
		this.bindHover();
	}

	build() {
		if (!this.thumb || !this.img) return;
		const rect = this.thumb.getBoundingClientRect();
		const w = rect.width;
		const h = rect.height;
		if (w < 2 || h < 2) return;

		this.lastW = w;
		this.lastH = h;

		const geo = new THREE.PlaneGeometry(w, h, 32, 24);
		const pos = geo.attributes.position as THREE.BufferAttribute;
		this.restX = new Float32Array(pos.count);
		this.restY = new Float32Array(pos.count);
		for (let i = 0; i < pos.count; i++) {
			this.restX[i] = pos.getX(i);
			this.restY[i] = pos.getY(i);
		}

		const loader = new THREE.TextureLoader();
		const texture = loader.load(this.img.currentSrc || this.img.src, () => {
			this.texReady = true;
			this.img!.style.visibility = 'hidden';
		});
		texture.minFilter = THREE.LinearFilter;
		texture.magFilter = THREE.LinearFilter;
		texture.generateMipmaps = false;

		const material = new THREE.ShaderMaterial({
			uniforms: {
				map: { value: texture },
				alpha: { value: 0 }, // start invisible
				uSize: { value: new THREE.Vector2(w, h) },
				uRadius: { value: 8 },
			},
			vertexShader: VERTEX_SHADER,
			fragmentShader: FRAGMENT_SHADER,
			transparent: true,
			side: THREE.DoubleSide,
			depthTest: false,
			depthWrite: false,
		});

		this.mesh = new THREE.Mesh(geo, material);
		this.stage.scene.add(this.mesh);
		this.updatePosition();
	}

	/**
	 * Rebuild the plane geometry + rest arrays + uSize when the container
	 * changes size (aspect-ratio change, responsive resize, late content,
	 * font swap, etc.). Keeps the texture mapped 1:1 to the plane.
	 */
	private rebuild(w: number, h: number) {
		if (!this.mesh) return;

		this.lastW = w;
		this.lastH = h;

		this.mesh.geometry.dispose();

		const geo = new THREE.PlaneGeometry(w, h, 32, 24);
		const pos = geo.attributes.position as THREE.BufferAttribute;
		this.restX = new Float32Array(pos.count);
		this.restY = new Float32Array(pos.count);
		for (let i = 0; i < pos.count; i++) {
			this.restX[i] = pos.getX(i);
			this.restY[i] = pos.getY(i);
		}
		this.mesh.geometry = geo;

		const mat = this.mesh.material as THREE.ShaderMaterial;
		mat.uniforms.uSize.value.set(w, h);
	}

	// ── called from LineCanvas when line reaches/retreats past dot ──
	setRevealed(value: boolean) {
		this.revealed = value;
		this.alphaTarget = value ? 1 : 0;

		// When revealing (line arrives at dot), also start the intro wave.
		if (value && this.texReady && !this.running && !this.hover) {
			this.runIntro();
		}
	}

	bindHover() {
		this.cardEl.addEventListener('mouseenter', this._onEnter);
		this.cardEl.addEventListener('mouseleave', this._onLeave);
	}

	unbindHover() {
		this.cardEl.removeEventListener('mouseenter', this._onEnter);
		this.cardEl.removeEventListener('mouseleave', this._onLeave);
	}

	updatePosition() {
		if (!this.mesh || !this.thumb) return;
		const rect = this.thumb.getBoundingClientRect();
		const w = rect.width;
		const h = rect.height;

		// Container size changed since build → rebuild plane so it stays
		// edge-to-edge with the image (no crop / no stretch mismatch).
		if (w > 2 && h > 2 && (Math.abs(w - this.lastW) > 1 || Math.abs(h - this.lastH) > 1)) {
			this.rebuild(w, h);
		}

		const worldX = rect.left + rect.width / 2 - window.innerWidth / 2;
		const worldY = window.innerHeight / 2 - (rect.top + rect.height / 2);
		this.mesh.position.set(worldX, worldY, 0);
	}

	applyWave(amt: number, time: number) {
		if (!this.mesh || !this.restX || !this.restY) return;
		const pos = this.mesh.geometry.attributes.position as THREE.BufferAttribute;
		const h = this.lastH;
		const w = this.lastW;

		for (let i = 0; i < pos.count; i++) {
			const rx = this.restX[i];
			const ry = this.restY[i];
			const normalizedY = 1 - (ry / h + 0.5);
			const wave =
				amt * normalizedY * Math.sin(normalizedY * Math.PI * 1.2 - 1.8 * time) * w * 0.04;
			pos.setXYZ(i, rx, ry, wave);
		}
		pos.needsUpdate = true;
	}

	runIntro() {
		if (!this.texReady) return;
		this.hover = false;
		this.settling = false;
		this.running = true;
		this.startTime = performance.now();
	}

	startHover() {
		this.pointerInside = true;
		if (!this.texReady) return;
		if (this.running && !this.hover) {
			this.hoverQueued = true;
			return;
		}
		this.hoverQueued = false;
		this.hover = true;
		this.settling = false;
		this.running = true;
		this.startTime = performance.now();
	}

	stopHover() {
		this.pointerInside = false;
		this.hoverQueued = false;
		if (!this.mesh || !this.texReady) return;
		if (this.running && !this.hover) return;
		this.hover = false;
		this.running = false;
		this.settling = true;
		this.settleFrom = this.curWAmt;
		this.settleT = this.curWaveT;
		this.settleStart = performance.now();
	}

	tick(now: number): boolean {
		if (!this.mesh || !this.texReady) return false;

		// ── smoothly drive alpha toward target ──
		let alphaChanged = false;
		if (Math.abs(this.alphaCurrent - this.alphaTarget) > 0.001) {
			this.alphaCurrent += (this.alphaTarget - this.alphaCurrent) * 0.08;
			if (Math.abs(this.alphaCurrent - this.alphaTarget) <= 0.001) {
				this.alphaCurrent = this.alphaTarget;
			}
			const mat = this.mesh.material as THREE.ShaderMaterial;
			mat.uniforms.alpha.value = this.alphaCurrent;
			alphaChanged = true;
		}

		if (this.running) {
			const elapsed = now - this.startTime;

			if (this.hover) {
				const p = (elapsed % 3000) / 3000;
				const amt = 0.18 * Math.sin(Math.PI * p);
				const phase = p * Math.PI * 2;
				this.curWAmt = amt;
				this.curWaveT = phase;
				this.applyWave(amt, phase);
				return true;
			}

			const p = Math.min(elapsed / 3000, 1);
			const amt = easeInOutCubic(Math.sin(Math.PI * p));
			const phase = p * Math.PI * 2.2;
			this.curWAmt = amt;
			this.curWaveT = phase;
			this.applyWave(amt, phase);

			if (elapsed >= 3000) {
				this.applyWave(0, 0);
				this.curWAmt = 0;
				this.curWaveT = 0;

				if (this.hoverQueued && this.pointerInside) {
					this.hoverQueued = false;
					this.hover = true;
					this.running = true;
					this.settling = false;
					this.startTime = now;
				} else {
					this.hoverQueued = false;
					this.running = false;
					this.settling = true;
					this.settleFrom = 0;
					this.settleT = 0;
					this.settleStart = now;
				}
			}
			return true;
		}

		if (this.settling) {
			const dur = this.hover ? 500 : 300;
			const p = Math.min((now - this.settleStart) / dur, 1);
			const amt = this.settleFrom * (1 - easeInOutCubic(p));
			this.curWAmt = amt;
			this.applyWave(amt, this.settleT);
			if (p >= 1) {
				this.settling = false;
				this.curWAmt = 0;
				this.applyWave(0, 0);
			}
			return true;
		}

		return alphaChanged;
	}

	dispose() {
		this.unbindHover();
		if (!this.mesh) return;
		this.stage.scene.remove(this.mesh);
		this.mesh.geometry.dispose();
		const mat = this.mesh.material as THREE.ShaderMaterial;
		const tex = mat.uniforms.map.value as THREE.Texture | null;
		tex?.dispose();
		mat.dispose();
		this.mesh = null;
	}
}

// // import * as THREE from 'three';
// // import { VERTEX_SHADER, FRAGMENT_SHADER } from './shaders';

// // export type Stage = {
// // 	renderer: THREE.WebGLRenderer;
// // 	scene: THREE.Scene;
// // 	camera: THREE.PerspectiveCamera;
// // 	canvas: HTMLCanvasElement;
// // };

// // function easeInOutCubic(x: number) {
// // 	return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
// // }

// // export class CardWave {
// // 	private cardEl: HTMLElement;
// // 	private stage: Stage;
// // 	private thumb: HTMLElement | null;
// // 	private img: HTMLImageElement | null;

// // 	mesh: THREE.Mesh | null = null;
// // 	restX: Float32Array | null = null;
// // 	restY: Float32Array | null = null;
// // 	lastW = 0;
// // 	lastH = 0;
// // 	texReady = false;

// // 	// state machine
// // 	running = false;
// // 	hover = false;
// // 	pointerInside = false;
// // 	hoverQueued = false;
// // 	settling = false;
// // 	settleFrom = 0;
// // 	settleT = 0;
// // 	settleStart = 0;
// // 	startTime = 0;
// // 	curWAmt = 0;
// // 	curWaveT = 0;

// // 	// ──line-driven reveal ──
// // 	revealed = false;
// // 	alphaCurrent = 0;
// // 	alphaTarget = 0;

// // 	private _onEnter: () => void;
// // 	private _onLeave: () => void;

// // 	constructor(cardEl: HTMLElement, stage: Stage) {
// // 		this.cardEl = cardEl;
// // 		this.stage = stage;
// // 		this.thumb = cardEl.querySelector<HTMLElement>('.card-thumb');
// // 		this.img = this.thumb?.querySelector<HTMLImageElement>('img') ?? null;

// // 		this._onEnter = () => this.startHover();
// // 		this._onLeave = () => this.stopHover();

// // 		this.build();
// // 		this.bindHover();
// // 	}

// // 	build() {
// // 		if (!this.thumb || !this.img) return;
// // 		const rect = this.thumb.getBoundingClientRect();
// // 		const w = rect.width;
// // 		const h = rect.height;
// // 		if (w < 2 || h < 2) return;

// // 		this.lastW = w;
// // 		this.lastH = h;

// // 		const geo = new THREE.PlaneGeometry(w, h, 32, 24);
// // 		const pos = geo.attributes.position as THREE.BufferAttribute;
// // 		this.restX = new Float32Array(pos.count);
// // 		this.restY = new Float32Array(pos.count);
// // 		for (let i = 0; i < pos.count; i++) {
// // 			this.restX[i] = pos.getX(i);
// // 			this.restY[i] = pos.getY(i);
// // 		}

// // 		const loader = new THREE.TextureLoader();
// // 		const texture = loader.load(this.img.currentSrc || this.img.src, () => {
// // 			this.texReady = true;
// // 			this.img!.style.visibility = 'hidden';
// // 		});
// // 		texture.minFilter = THREE.LinearFilter;
// // 		texture.magFilter = THREE.LinearFilter;
// // 		texture.generateMipmaps = false;

// // 		const material = new THREE.ShaderMaterial({
// // 			uniforms: {
// // 				map: { value: texture },
// // 				alpha: { value: 0 }, // start invisible
// // 				uSize: { value: new THREE.Vector2(w, h) },
// // 				uRadius: { value: 8 },
// // 			},
// // 			vertexShader: VERTEX_SHADER,
// // 			fragmentShader: FRAGMENT_SHADER,
// // 			transparent: true,
// // 			side: THREE.DoubleSide,
// // 			depthTest: false,
// // 			depthWrite: false,
// // 		});

// // 		this.mesh = new THREE.Mesh(geo, material);
// // 		this.stage.scene.add(this.mesh);
// // 		this.updatePosition();
// // 	}

// // 	// ── called from LineCanvas when line reaches/retreats past dot ──
// // 	setRevealed(value: boolean) {
// // 		this.revealed = value;
// // 		this.alphaTarget = value ? 1 : 0;

// // 		// When revealing (line arrives at dot), also start the intro wave.
// // 		if (value && this.texReady && !this.running && !this.hover) {
// // 			this.runIntro();
// // 		}
// // 	}

// // 	bindHover() {
// // 		this.cardEl.addEventListener('mouseenter', this._onEnter);
// // 		this.cardEl.addEventListener('mouseleave', this._onLeave);
// // 	}

// // 	unbindHover() {
// // 		this.cardEl.removeEventListener('mouseenter', this._onEnter);
// // 		this.cardEl.removeEventListener('mouseleave', this._onLeave);
// // 	}

// // 	updatePosition() {
// // 		if (!this.mesh || !this.thumb) return;
// // 		const rect = this.thumb.getBoundingClientRect();
// // 		const worldX = rect.left + rect.width / 2 - window.innerWidth / 2;
// // 		const worldY = window.innerHeight / 2 - (rect.top + rect.height / 2);
// // 		this.mesh.position.set(worldX, worldY, 0);
// // 	}

// // 	applyWave(amt: number, time: number) {
// // 		if (!this.mesh || !this.restX || !this.restY) return;
// // 		const pos = this.mesh.geometry.attributes.position as THREE.BufferAttribute;
// // 		const h = this.lastH;
// // 		const w = this.lastW;

// // 		for (let i = 0; i < pos.count; i++) {
// // 			const rx = this.restX[i];
// // 			const ry = this.restY[i];
// // 			const normalizedY = 1 - (ry / h + 0.5);
// // 			const wave =
// // 				amt * normalizedY * Math.sin(normalizedY * Math.PI * 1.2 - 1.8 * time) * w * 0.04;
// // 			pos.setXYZ(i, rx, ry, wave);
// // 		}
// // 		pos.needsUpdate = true;
// // 	}

// // 	runIntro() {
// // 		if (!this.texReady) return;
// // 		this.hover = false;
// // 		this.settling = false;
// // 		this.running = true;
// // 		this.startTime = performance.now();
// // 	}

// // 	startHover() {
// // 		this.pointerInside = true;
// // 		if (!this.texReady) return;
// // 		if (this.running && !this.hover) {
// // 			this.hoverQueued = true;
// // 			return;
// // 		}
// // 		this.hoverQueued = false;
// // 		this.hover = true;
// // 		this.settling = false;
// // 		this.running = true;
// // 		this.startTime = performance.now();
// // 	}

// // 	stopHover() {
// // 		this.pointerInside = false;
// // 		this.hoverQueued = false;
// // 		if (!this.mesh || !this.texReady) return;
// // 		if (this.running && !this.hover) return;
// // 		this.hover = false;
// // 		this.running = false;
// // 		this.settling = true;
// // 		this.settleFrom = this.curWAmt;
// // 		this.settleT = this.curWaveT;
// // 		this.settleStart = performance.now();
// // 	}

// // 	tick(now: number): boolean {
// // 		if (!this.mesh || !this.texReady) return false;

// // 		// ── smoothly drive alpha toward target ──
// // 		let alphaChanged = false;
// // 		if (Math.abs(this.alphaCurrent - this.alphaTarget) > 0.001) {
// // 			this.alphaCurrent += (this.alphaTarget - this.alphaCurrent) * 0.08;
// // 			if (Math.abs(this.alphaCurrent - this.alphaTarget) <= 0.001) {
// // 				this.alphaCurrent = this.alphaTarget;
// // 			}
// // 			const mat = this.mesh.material as THREE.ShaderMaterial;
// // 			mat.uniforms.alpha.value = this.alphaCurrent;
// // 			alphaChanged = true;
// // 		}

// // 		if (this.running) {
// // 			const elapsed = now - this.startTime;

// // 			if (this.hover) {
// // 				const p = (elapsed % 3000) / 3000;
// // 				const amt = 0.18 * Math.sin(Math.PI * p);
// // 				const phase = p * Math.PI * 2;
// // 				this.curWAmt = amt;
// // 				this.curWaveT = phase;
// // 				this.applyWave(amt, phase);
// // 				return true;
// // 			}

// // 			const p = Math.min(elapsed / 3000, 1);
// // 			const amt = easeInOutCubic(Math.sin(Math.PI * p));
// // 			const phase = p * Math.PI * 2.2;
// // 			this.curWAmt = amt;
// // 			this.curWaveT = phase;
// // 			this.applyWave(amt, phase);

// // 			if (elapsed >= 3000) {
// // 				this.applyWave(0, 0);
// // 				this.curWAmt = 0;
// // 				this.curWaveT = 0;

// // 				if (this.hoverQueued && this.pointerInside) {
// // 					this.hoverQueued = false;
// // 					this.hover = true;
// // 					this.running = true;
// // 					this.settling = false;
// // 					this.startTime = now;
// // 				} else {
// // 					this.hoverQueued = false;
// // 					this.running = false;
// // 					this.settling = true;
// // 					this.settleFrom = 0;
// // 					this.settleT = 0;
// // 					this.settleStart = now;
// // 				}
// // 			}
// // 			return true;
// // 		}

// // 		if (this.settling) {
// // 			const dur = this.hover ? 500 : 300;
// // 			const p = Math.min((now - this.settleStart) / dur, 1);
// // 			const amt = this.settleFrom * (1 - easeInOutCubic(p));
// // 			this.curWAmt = amt;
// // 			this.applyWave(amt, this.settleT);
// // 			if (p >= 1) {
// // 				this.settling = false;
// // 				this.curWAmt = 0;
// // 				this.applyWave(0, 0);
// // 			}
// // 			return true;
// // 		}

// // 		return alphaChanged;
// // 	}

// // 	dispose() {
// // 		this.unbindHover();
// // 		if (!this.mesh) return;
// // 		this.stage.scene.remove(this.mesh);
// // 		this.mesh.geometry.dispose();
// // 		const mat = this.mesh.material as THREE.ShaderMaterial;
// // 		const tex = mat.uniforms.map.value as THREE.Texture | null;
// // 		tex?.dispose();
// // 		mat.dispose();
// // 		this.mesh = null;
// // 	}
// // }
