'use client';

import { useEffect, useRef, useState } from 'react';
import { blobsFor, HERO_BLOBS, HERO_BLOBS_NARROW, intensity } from '@/src/lib/dots';

const GAP = 15;
const LEVELS = 16;

/** Dal blu notte al blu elettrico, fino a un azzurro chiaro nel punto piu' acceso. */
const COLORS = Array.from({ length: LEVELS }, (_, i) => {
	const t = i / (LEVELS - 1);
	const mix = (a: number, b: number, c: number) => Math.round(t < 0.75 ? a + ((b - a) * t) / 0.75 : b + ((c - b) * (t - 0.75)) / 0.25);
	return `rgb(${mix(20, 29, 150)} ${mix(28, 70, 178)} ${mix(58, 255, 255)})`;
});

/**
 * Le macchie blu del sito, disegnate a puntini su canvas 2D.
 * Con `seed` il disegno e' fermo e proprio di quella pagina; senza, e' quello animato della home.
 */
export default function DotField({ seed, className = '' }: { seed?: string; className?: string }) {
	const canvas = useRef<HTMLCanvasElement>(null);
	const [paused, setPaused] = useState(false);
	const pausedRef = useRef(false);
	const animated = seed === undefined;

	useEffect(() => {
		const el = canvas.current!;
		const ctx = el.getContext('2d')!;
		let blobs = seed === undefined ? HERO_BLOBS : blobsFor(seed);
		const still = seed !== undefined || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		// `glow` insegue il puntatore: posizione in px e forza 0-1
		const glow = { x: 0, y: 0, force: 0, tx: 0, ty: 0, target: 0 };
		let width = 0, height = 0, frame = 0, time = 0, last = 0, visible = true;

		const draw = () => {
			const paths = COLORS.map(() => new Path2D());
			const aspect = width / height;
			for (let y = GAP / 2; y < height; y += GAP) {
				for (let x = GAP / 2; x < width; x += GAP) {
					let value = intensity(blobs, x / width, y / height, time, aspect);
					if (glow.force > 0.01) {
						const d2 = (x - glow.x) ** 2 + (y - glow.y) ** 2;
						value = Math.min(1, value + glow.force * 0.75 * Math.exp(-d2 / 16000));
					}
					const radius = 0.7 + value * (GAP / 2 - 1.4);
					const path = paths[Math.round(value * (LEVELS - 1))];
					path.moveTo(x + radius, y);
					path.arc(x, y, radius, 0, Math.PI * 2);
				}
			}
			ctx.clearRect(0, 0, width, height);
			paths.forEach((path, i) => {
				ctx.fillStyle = COLORS[i];
				ctx.fill(path);
			});
		};

		const loop = (now: number) => {
			frame = requestAnimationFrame(loop);
			// 30 fotogrammi al secondo bastano per un movimento lento
			if (now - last < 32) return;
			const delta = Math.min(0.1, (now - last) / 1000);
			last = now;
			if (pausedRef.current) return;
			time += delta;
			glow.x += (glow.tx - glow.x) * 0.14;
			glow.y += (glow.ty - glow.y) * 0.14;
			glow.force += (glow.target - glow.force) * 0.08;
			draw();
		};

		const sync = () => {
			cancelAnimationFrame(frame);
			if (!still && visible) frame = requestAnimationFrame(loop);
		};

		const resize = new ResizeObserver(() => {
			const ratio = Math.min(2, window.devicePixelRatio);
			width = el.clientWidth;
			height = el.clientHeight;
			if (seed === undefined) blobs = window.innerWidth < 1024 ? HERO_BLOBS_NARROW : HERO_BLOBS;
			el.width = width * ratio;
			el.height = height * ratio;
			ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
			if (width && height) draw();
		});
		const seen = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			sync();
		});

		const move = (event: PointerEvent) => {
			if (event.pointerType !== 'mouse') return;
			const box = el.getBoundingClientRect();
			glow.tx = event.clientX - box.left;
			glow.ty = event.clientY - box.top;
			glow.target = glow.ty >= 0 && glow.ty <= height ? 1 : 0;
			if (glow.force < 0.02) [glow.x, glow.y] = [glow.tx, glow.ty];
		};

		resize.observe(el);
		seen.observe(el);
		if (!still) window.addEventListener('pointermove', move, { passive: true });
		return () => {
			cancelAnimationFrame(frame);
			resize.disconnect();
			seen.disconnect();
			window.removeEventListener('pointermove', move);
		};
	}, [seed]);

	const toggle = () => {
		pausedRef.current = !paused;
		setPaused(!paused);
	};

	return (
		<>
			<canvas ref={canvas} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />
			{animated && (
				<button
					type="button"
					onClick={toggle}
					className="absolute right-4 bottom-4 z-10 rounded-md bg-ground/80 px-3 py-2 text-sm text-muted hover:text-ink motion-reduce:hidden"
				>
					{paused ? 'Play background' : 'Pause background'}
				</button>
			)}
		</>
	);
}
