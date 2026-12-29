/** Campo di puntini: intensita' (0-1) in un punto, come somma di macchie morbide. Coordinate relative 0-1. */
export type Blob = { x: number; y: number; r: number; speed: number; phase: number };

/** Macchie fisse per l'apertura della home: a destra, dove non c'e' testo. */
export const HERO_BLOBS: Blob[] = [
	{ x: 0.86, y: 0.3, r: 0.3, speed: 0.21, phase: 0 },
	{ x: 0.66, y: 0.66, r: 0.24, speed: 0.27, phase: 2 },
	{ x: 0.98, y: 0.82, r: 0.26, speed: 0.17, phase: 4 },
	{ x: 0.52, y: 1.02, r: 0.2, speed: 0.23, phase: 1 },
];

/** Sotto i 1024px il testo occupa la larghezza: le macchie stanno in basso. */
export const HERO_BLOBS_NARROW: Blob[] = [
	{ x: 0.82, y: 0.86, r: 0.42, speed: 0.21, phase: 0 },
	{ x: 0.3, y: 0.98, r: 0.4, speed: 0.27, phase: 2 },
	{ x: 1, y: 1, r: 0.34, speed: 0.17, phase: 4 },
];

/** Lo stesso testo da' sempre le stesse macchie (FNV-1a), cosi' ogni pagina ha il suo disegno. */
export const blobsFor = (seed: string): Blob[] => {
	let hash = 2166136261;
	const next = () => {
		hash = Math.imul(hash ^ (hash >>> 15), 2246822519) + 0x9e3779b9;
		return ((hash ^ (hash >>> 13)) >>> 0) / 4294967296;
	};
	for (const char of seed) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
	return Array.from({ length: 4 }, (_, i) => ({
		x: 0.6 + next() * 0.45,
		y: next(),
		r: 0.12 + next() * 0.15,
		speed: 0,
		phase: i,
	}));
};

/** `aspect` = larghezza / altezza: le macchie restano tonde qualunque sia la forma del riquadro. */
export const intensity = (blobs: Blob[], x: number, y: number, time: number, aspect: number) => {
	let sum = 0;
	for (const { x: bx, y: by, r, speed, phase } of blobs) {
		const dx = x - bx - Math.sin(time * speed + phase) * 0.07 * (speed && 1);
		const dy = (y - by - Math.cos(time * speed * 1.3 + phase) * 0.12 * (speed && 1)) / aspect;
		sum += Math.exp(-(dx * dx + dy * dy) / (r * r * 0.36));
	}
	// Saturazione morbida: una macchia sola resta blu elettrico, l'azzurro esce solo dove si sommano
	return 1 - Math.exp(-1.25 * sum);
};
