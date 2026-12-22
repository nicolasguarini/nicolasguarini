import { faceFor, faceIndexFor } from '@/src/lib/cube';

/** Sfondo di ogni colore, nell'ordine di FACES. */
export const STICKER = ['bg-cube-u', 'bg-cube-l', 'bg-cube-f', 'bg-cube-r', 'bg-cube-b', 'bg-cube-d'];

/** Sfondo + testo leggibile della sezione a cui appartiene `path`. */
export const toneFor = (path: string) => {
	const index = faceIndexFor(path);
	return `${STICKER[index]} ${index === 3 || index === 4 ? 'text-white' : 'text-ink'}`;
};

/** La faccia di una pagina: ogni percorso ha il suo scramble, quindi il suo disegno. */
export default function Face({ path, className = '' }: { path: string; className?: string }) {
	return (
		<span aria-hidden="true" className={`grid aspect-square shrink-0 grid-cols-3 ${className}`}>
			{faceFor(path).map((color, i) => (
				<span key={i} className={STICKER[color]} />
			))}
		</span>
	);
}
