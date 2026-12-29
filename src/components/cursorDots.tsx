'use client';

import { useEffect, useRef } from 'react';
import { addDot, fillPaths, GAP, newPaths, REACH, trail } from '@/src/lib/trail';

/** Come sotto ai testi dell'apertura (vedi .hero-mask) */
const ALPHA = 0.28;
const IDLE_MS = 2500;

/** I puntini che seguono il mouse su tutto il sito, dietro ai contenuti. */
export default function CursorDots() {
	const canvas = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const el = canvas.current!;
		const ctx = el.getContext('2d')!;
		const { head, tail } = trail;
		const mouse = { x: 0, y: 0, active: false, moved: 0 };
		let width = 0, height = 0, frame = 0, last = 0, awake = 1;

		const draw = () => {
			ctx.clearRect(0, 0, width, height);
			if (!trail.force) return;
			// Griglia ancorata alla pagina, non alla finestra: combacia con quella dei DotField in testata
			const first = (from: number, scroll: number) => Math.ceil((from + scroll - GAP / 2) / GAP) * GAP + GAP / 2 - scroll;
			const left = Math.max(0, Math.min(head.x, tail.x) - REACH), right = Math.min(width, Math.max(head.x, tail.x) + REACH);
			const top = Math.max(0, Math.min(head.y, tail.y) - REACH), bottom = Math.min(height, Math.max(head.y, tail.y) + REACH);
			// Dove c'e' un DotField ci pensa lui; sulle fasce blu i puntini sono scuri
			const boxes = (selector: string) => Array.from(document.querySelectorAll(selector), (node) => node.getBoundingClientRect());
			const fields = boxes('canvas[data-dots]'), bands = boxes('.band');
			const within = (list: DOMRect[], x: number, y: number) => list.some((b) => x >= b.left && x <= b.right && y >= b.top && y <= b.bottom);

			const paths = newPaths(), dark = newPaths();
			for (let y = first(top, window.scrollY); y < bottom; y += GAP) {
				for (let x = first(left, window.scrollX); x < right; x += GAP) {
					if (!within(fields, x, y)) addDot(within(bands, x, y) ? dark : paths, x, y, 0, 0, 0, 0);
				}
			}
			ctx.globalAlpha = ALPHA * awake;
			fillPaths(ctx, paths);
			fillPaths(ctx, dark, '#04060c');
		};

		const loop = (now: number) => {
			const delta = Math.min(0.1, (now - last) / 1000);
			last = now;
			const ease = (rate: number) => 1 - Math.exp(-delta * rate);
			const on = mouse.active && !trail.paused;
			const idle = now - mouse.moved > IDLE_MS;

			if (on) {
				if (!trail.force) {
					head.x = tail.x = mouse.x;
					head.y = tail.y = mouse.y;
				}
				head.x += (mouse.x - head.x) * ease(9);
				head.y += (mouse.y - head.y) * ease(9);
			}
			tail.x += (head.x - tail.x) * ease(3.5);
			tail.y += (head.y - tail.y) * ease(3.5);
			trail.force += ((on ? 1 : 0) - trail.force) * ease(on ? 4 : 2.5);
			if (!on && trail.force < 0.01) trail.force = 0;
			// A mouse fermo si spegne dietro ai contenuti: chi legge non ha niente sotto al testo
			awake += ((idle ? 0 : 1) - awake) * ease(idle ? 2 : 6);

			draw();
			trail.listeners.forEach((listener) => listener());

			const settled = on ? idle && awake < 0.01 : !trail.force;
			frame = settled ? 0 : requestAnimationFrame(loop);
		};
		const start = () => {
			if (frame) return;
			last = performance.now();
			frame = requestAnimationFrame(loop);
		};

		const move = (event: PointerEvent) => {
			if (event.pointerType !== 'mouse') return;
			mouse.x = event.clientX;
			mouse.y = event.clientY;
			mouse.active = true;
			mouse.moved = performance.now();
			start();
		};
		const leave = () => { mouse.active = false; start(); };
		// Scorrendo, la pagina passa sotto al mouse fermo
		const scroll = () => { if (mouse.active) start(); };
		const resize = () => {
			const ratio = Math.min(2, window.devicePixelRatio);
			width = el.clientWidth;
			height = el.clientHeight;
			el.width = width * ratio;
			el.height = height * ratio;
			ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
		};

		resize();
		const root = document.documentElement;
		window.addEventListener('resize', resize);
		window.addEventListener('scroll', scroll, { passive: true });
		window.addEventListener('pointermove', move, { passive: true });
		root.addEventListener('pointerleave', leave);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener('resize', resize);
			window.removeEventListener('scroll', scroll);
			window.removeEventListener('pointermove', move);
			root.removeEventListener('pointerleave', leave);
		};
	}, []);

	return <canvas ref={canvas} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-1 h-full w-full" />;
}
