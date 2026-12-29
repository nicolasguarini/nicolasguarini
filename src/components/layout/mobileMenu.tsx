'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { SECTIONS } from '@/src/lib/links';
import { GAP } from '@/src/lib/trail';

const DURATION = 520;
const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** Nove puntini; in "Close" restano accesi solo quelli che formano la X. */
const Dots = ({ cross = false }: { cross?: boolean }) => (
	<svg viewBox="0 0 18 18" className="w-4.5" fill="currentColor" aria-hidden="true">
		{Array.from({ length: 9 }, (_, i) => (
			<circle key={i} cx={3 + (i % 3) * 6} cy={3 + Math.floor(i / 3) * 6} r="2" className={cross && i % 2 ? 'menu-dot-off' : ''} />
		))}
	</svg>
);

/** I puntini crescono dal pulsante (in alto a destra): prima il nero copre la pagina, poi arriva il blu. */
const paint = (el: HTMLCanvasElement, progress: number) => {
	const ratio = Math.min(2, window.devicePixelRatio);
	const width = el.clientWidth, height = el.clientHeight;
	if (el.width !== Math.round(width * ratio) || el.height !== Math.round(height * ratio)) {
		el.width = Math.round(width * ratio);
		el.height = Math.round(height * ratio);
	}
	const ctx = el.getContext('2d')!;
	ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
	ctx.clearRect(0, 0, width, height);

	const far = Math.hypot(width, height);
	// Il blu resta pieno almeno fino all'ultima voce
	const solid = Math.max(0.56, (el.parentElement!.querySelector('ul')!.offsetHeight + 96) / height);
	for (const [color, delay] of [['#04060c', 0], ['#1d46ff', 0.2]] as const) {
		ctx.beginPath();
		for (let y = GAP / 2; y < height + GAP; y += GAP) {
			for (let x = GAP / 2; x < width + GAP; x += GAP) {
				const distance = Math.hypot(width - 40 - x, 48 - y) / far;
				const grown = clamp((progress - delay - distance * 0.5) / 0.3);
				// In basso il blu si scioglie in puntini sempre piu' piccoli
				const size = delay ? 1 - 0.9 * clamp((y / height + (x / width) * 0.12 - solid - 0.1) / 0.4) : 1;
				// 0.75 = i cerchi si sovrappongono e il colore diventa pieno
				const radius = grown * size * GAP * 0.75;
				if (radius < 0.3) continue;
				ctx.moveTo(x + radius, y);
				ctx.arc(x, y, radius, 0, Math.PI * 2);
			}
		}
		ctx.fillStyle = color;
		ctx.fill();
	}
};

export default function MobileMenu({ pathName }: { pathName: string }) {
	const dialog = useRef<HTMLDialogElement>(null);
	const canvas = useRef<HTMLCanvasElement>(null);
	const anim = useRef({ frame: 0, progress: 0 });

	const run = (target: 0 | 1) => {
		const state = anim.current;
		cancelAnimationFrame(state.frame);
		const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let last = performance.now();
		const step = (now: number) => {
			// Tetto al passo: se il cambio pagina blocca il browser, l'animazione riprende invece di saltare
			const delta = still ? 1 : Math.min(32, Math.max(0, now - last)) / DURATION;
			last = now;
			state.progress = clamp(state.progress + (target ? delta : -delta));
			if (canvas.current) paint(canvas.current, state.progress);
			if (state.progress !== target) state.frame = requestAnimationFrame(step);
			else if (!target) dialog.current?.close();
		};
		state.frame = requestAnimationFrame(step);
	};

	/** Il dialog si chiude davvero solo a puntini ritirati, cosi' l'uscita si vede in ogni browser. */
	const close = () => {
		const el = dialog.current;
		if (!el?.open || el.dataset.closing) return;
		el.dataset.closing = 'true';
		run(0);
	};

	// Anche col tasto indietro del telefono
	useEffect(() => close(), [pathName]); // eslint-disable-line react-hooks/exhaustive-deps

	useEffect(() => {
		const state = anim.current;
		const wide = window.matchMedia('(min-width: 40rem)');
		const resize = () => {
			if (wide.matches) dialog.current?.close();
			else if (dialog.current?.open && canvas.current) paint(canvas.current, state.progress);
		};
		window.addEventListener('resize', resize);
		return () => {
			window.removeEventListener('resize', resize);
			cancelAnimationFrame(state.frame);
		};
	}, []);

	const button = '-mr-3 flex min-h-11 items-center gap-2.5 px-3 font-medium';

	return (
		<div className="sm:hidden">
			<button
				type="button"
				aria-haspopup="dialog"
				className={button}
				onClick={() => {
					dialog.current?.showModal();
					run(1);
				}}
			>
				Menu <Dots />
			</button>

			{/* Dialog nativo: Escape, focus e pagina sotto disattivata li gestisce il browser */}
			<dialog
				ref={dialog}
				aria-label="Menu"
				className="menu text-white"
				onCancel={(e) => {
					e.preventDefault();
					close();
				}}
				onClose={(e) => {
					cancelAnimationFrame(anim.current.frame);
					anim.current.progress = 0;
					delete e.currentTarget.dataset.closing;
				}}
			>
				<canvas ref={canvas} aria-hidden="true" className="pointer-events-none fixed inset-0 h-full w-full" />
				<div className="menu-body relative">
					{/* Stessa riga dell'intestazione: Close compare dov'era Menu */}
					<div className="wrap flex min-h-24 items-center justify-between py-4">
						<Link href="/" onClick={close} className="py-2 text-xl font-semibold tracking-tight">Nicolas Guarini</Link>
						<button type="button" onClick={close} className={button}>Close <Dots cross /></button>
					</div>
					<nav aria-label="Main">
						<ul className="wrap pt-2 pb-10">
							{SECTIONS.map(({ href, label }, i) => (
								<li key={href} className="overflow-hidden">
									<Link
										href={href}
										onClick={close}
										aria-current={(href === '/' ? pathName === '/' : pathName.startsWith(href)) ? 'page' : undefined}
										style={{ '--i': i } as React.CSSProperties}
										className="menu-link"
									>
										{label}
									</Link>
								</li>
							))}
						</ul>
					</nav>
				</div>
			</dialog>
		</div>
	);
}
