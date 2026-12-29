'use client';

import { useEffect, useRef, useState } from 'react';
import { blobsFor, HERO_BLOBS, HERO_BLOBS_NARROW, intensity } from '@/src/lib/dots';
import { addDot, fillPaths, GAP, newPaths, REACH, trail } from '@/src/lib/trail';

/**
 * Le macchie blu del sito, disegnate a puntini su canvas 2D.
 * Con `seed` il disegno e' proprio di quella pagina e si muove solo col mouse vicino; senza, e' quello animato della home.
 */
export default function DotField({ seed, className = '' }: { seed?: string; className?: string }) {
	const canvas = useRef<HTMLCanvasElement>(null);
	const [paused, setPaused] = useState(false);
	const animated = seed === undefined;

	useEffect(() => {
		const el = canvas.current!;
		const ctx = el.getContext('2d')!;
		let blobs = seed === undefined ? HERO_BLOBS : blobsFor(seed);
		const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let width = 0, height = 0, frame = 0, time = 0, last = 0, visible = false, touched = false;

		const draw = () => {
			const box = el.getBoundingClientRect();
			const paths = newPaths();
			const aspect = width / height;
			for (let y = GAP / 2; y < height; y += GAP) {
				for (let x = GAP / 2; x < width; x += GAP) {
					addDot(paths, x, y, intensity(blobs, x / width, y / height, time, aspect), box.left, box.top);
				}
			}
			ctx.clearRect(0, 0, width, height);
			fillPaths(ctx, paths);
		};

		const loop = (now: number) => {
			frame = requestAnimationFrame(loop);
			// Il movimento lento sta bene a 30 fotogrammi al secondo; l'inseguimento li usa tutti
			if (!trail.force && (trail.paused || now - last < 32)) return;
			if (!trail.paused) time += Math.min(0.1, (now - last) / 1000);
			last = now;
			draw();
		};
		const stop = () => {
			cancelAnimationFrame(frame);
			frame = 0;
		};

		// I disegni fermi si aggiornano solo con la scia vicina, piu' una volta quando se ne va
		const follow = () => {
			if (!visible) return;
			const box = el.getBoundingClientRect();
			const near = trail.force > 0 && [trail.head, trail.tail].some(({ x, y }) =>
				x > box.left - REACH && x < box.right + REACH && y > box.top - REACH && y < box.bottom + REACH);
			if (near || touched) draw();
			touched = near;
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
			if (seed !== undefined || still) return;
			stop();
			if (visible) frame = requestAnimationFrame(loop);
		});

		resize.observe(el);
		seen.observe(el);
		if (seed !== undefined) trail.listeners.add(follow);
		return () => {
			stop();
			resize.disconnect();
			seen.disconnect();
			trail.listeners.delete(follow);
			// Il pulsante di pausa sta in home: cambiando pagina la scia riparte
			if (seed === undefined) trail.paused = false;
		};
	}, [seed]);

	const toggle = () => {
		trail.paused = !paused;
		setPaused(!paused);
	};

	return (
		<>
			<canvas ref={canvas} data-dots aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />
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
