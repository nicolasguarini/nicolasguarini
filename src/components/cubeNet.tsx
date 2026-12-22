'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { applyMoves, invert, NET, pushMove, scramble, scrambleFor, SOLVED, type Move } from '@/src/lib/cube';
import { SECTIONS } from '@/src/lib/links';
import { STICKER, toneFor } from './face';

const SOLVE_SECONDS = 13;
const FACE_NAMES = ['top', 'left', 'front', 'right', 'back', 'bottom'];

// Lo scramble iniziale e' fisso, cosi' server e client disegnano lo stesso cubo
const INITIAL = scrambleFor('/');
const INITIAL_POSITIONS = applyMoves(SOLVED, INITIAL);

/** Posizione di uno slot in percentuale del lato di uno sticker. */
const place = (slot: number) => {
	const [col, row] = NET[Math.floor(slot / 9)];
	return { xPercent: (col + (slot % 3)) * 100, yPercent: (row + Math.floor((slot % 9) / 3)) * 100 };
};

const isSolved = (positions: number[]) => positions.every((slot, sticker) => slot === sticker);

export default function CubeNet() {
	const [status, setStatus] = useState<'idle' | 'solving' | 'solved'>('idle');
	const [result, setResult] = useState('');
	const stickers = useRef<(HTMLSpanElement | null)[]>([]);
	const clock = useRef<HTMLSpanElement>(null);
	const positions = useRef(INITIAL_POSITIONS);
	const history = useRef<Move[]>(INITIAL);
	const tween = useRef<gsap.core.Tween | null>(null);
	// Ogni nuova azione incrementa il numero di corsa e ferma la sequenza precedente
	const run = useRef(0);

	const turn = (move: Move, duration: number) => {
		tween.current?.progress(1);
		const next = applyMoves(positions.current, [move]);
		const moved = next.flatMap((slot, i) => (slot === positions.current[i] ? [] : [i]));
		positions.current = next;
		history.current = pushMove(history.current, move);
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		tween.current = gsap.to(moved.map((i) => stickers.current[i]), {
			xPercent: (i: number) => place(next[moved[i]]).xPercent,
			yPercent: (i: number) => place(next[moved[i]]).yPercent,
			duration: reduced ? 0 : duration,
			ease: 'power3.inOut',
		});
		return tween.current;
	};

	const play = async (moves: Move[], duration: number, id: number) => {
		for (const move of moves) {
			await turn(move, duration);
			if (run.current !== id) return false;
		}
		return true;
	};

	const showTime = (seconds: number) => {
		if (clock.current) clock.current.textContent = seconds.toFixed(2);
	};

	const stop = () => {
		run.current++;
		setStatus('idle');
	};

	const solve = async () => {
		const id = ++run.current;
		const moves = invert(history.current);
		setResult('');
		setStatus('solving');
		const start = gsap.globalTimeline.time();
		const elapsed = () => gsap.globalTimeline.time() - start;
		const tick = () => {
			if (run.current === id) showTime(elapsed());
			else gsap.ticker.remove(tick);
		};
		gsap.ticker.add(tick);
		const finished = await play(moves, Math.min(0.65, SOLVE_SECONDS / moves.length), id);
		gsap.ticker.remove(tick);
		if (!finished) return;
		showTime(elapsed());
		setResult(elapsed().toFixed(2));
		setStatus('solved');
	};

	const shuffle = async () => {
		const id = ++run.current;
		setStatus('idle');
		showTime(0);
		await play(scramble(), 0.07, id);
	};

	const turnFace = (face: number) => {
		run.current++;
		turn([face, 1], 0.35);
		setStatus(isSolved(positions.current) ? 'solved' : 'idle');
	};

	useEffect(() => {
		stickers.current.forEach((el, i) => gsap.set(el, { x: 0, y: 0, ...place(positions.current[i]) }));
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const autoplay = reduced ? undefined : setTimeout(solve, 1200);
		return () => {
			clearTimeout(autoplay);
			// eslint-disable-next-line react-hooks/exhaustive-deps -- contatore, non un nodo
			run.current++;
			tween.current?.kill();
		};
		// Solo al montaggio: `solve` lavora esclusivamente su ref
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	return (
		<>
			<div className="hero-net pointer-events-none relative aspect-[12/9] w-[calc(var(--cell)*12)] self-start">
				{INITIAL_POSITIONS.map((slot, i) => {
					const { xPercent, yPercent } = place(slot);
					return (
						<span
							key={i}
							ref={(el) => { stickers.current[i] = el; }}
							aria-hidden="true"
							className={`sticker ${STICKER[Math.floor(i / 9)]}`}
							style={{ transform: `translate(${xPercent}%, ${yPercent}%)` }}
						/>
					);
				})}

				{NET.map(([col, row], face) => (
					<div
						key={face}
						className="absolute grid h-1/3 w-1/4 place-items-center"
						style={{ left: `${(col / 12) * 100}%`, top: `${(row / 9) * 100}%` }}
					>
						<button
							type="button"
							onClick={() => turnFace(face)}
							aria-label={`Turn the ${FACE_NAMES[face]} face clockwise`}
							className="pointer-events-auto absolute inset-0 text-ink outline-ink transition-shadow hover:shadow-[inset_0_0_0_3px_var(--color-ink)]"
						/>
						{face === 0 ? (
							<Image
								src="/assets/nicolas-guarini-face.jpg"
								alt="Nicolas Guarini"
								width={240}
								height={240}
								priority
								className="relative h-1/3 w-1/3 object-cover p-[1.5px]"
							/>
						) : (
							// Su mobile uno sticker e' troppo piccolo per un'etichetta: li' c'e' il menu
							<Link
								href={SECTIONS[face - 1].href}
								className={`pointer-events-auto relative hidden h-[calc(100%/3-3px)] w-[calc(100%/3-3px)] items-center justify-center text-[clamp(0.875rem,calc(var(--cell)*0.17),1.125rem)] font-semibold hover:underline focus-visible:z-10 focus-visible:outline-ink lg:flex ${toneFor(SECTIONS[face - 1].href)}`}
							>
								{SECTIONS[face - 1].label}
							</Link>
						)}
					</div>
				))}
			</div>

			<div className="hero-clock flex flex-col items-start gap-3 lg:pt-4 lg:pr-6">
				<p className="text-[clamp(3rem,calc(var(--cell)*0.85),5rem)] leading-none font-semibold tracking-tight tabular-nums">
					<span ref={clock} aria-hidden="true">0.00</span>
				</p>
				<p className="max-w-[24ch] leading-snug text-muted">
					13 seconds is my average on a real one. Click a face to turn it.
				</p>
				<div className="flex gap-2">
					{status === 'solving' ? (
						<button type="button" onClick={stop} className="btn min-h-11 px-4 hover:bg-ink hover:text-white">Stop</button>
					) : (
						<button type="button" onClick={solve} disabled={status === 'solved'} className="btn min-h-11 px-4 hover:bg-ink hover:text-white">Solve</button>
					)}
					<button type="button" onClick={shuffle} className="btn min-h-11 px-4 hover:bg-ink hover:text-white">Scramble</button>
				</div>
				<p role="status" className="sr-only">{status === 'solved' && result ? `Solved in ${result} seconds` : ''}</p>
			</div>
		</>
	);
}
