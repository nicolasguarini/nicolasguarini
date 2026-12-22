/**
 * Un cubo di Rubik visto come sviluppo piano. Ogni faccia e' una sezione del sito:
 * i centri non si muovono mai, quindi il colore di una sezione e' sempre il suo.
 */
export const FACES = ['U', 'L', 'F', 'R', 'B', 'D'] as const;

/** Colonna e riga di ogni faccia nello sviluppo 12x9, nell'ordine di FACES. */
export const NET = [[3, 0], [0, 3], [3, 3], [6, 3], [9, 3], [3, 6]] as const;

/** [indice della faccia, quarti di giro in senso orario] */
export type Move = readonly [face: number, quarters: number];

type Vec = [number, number, number];

// Ogni sticker e' un punto: la posizione del cubetto piu' la normale della faccia
const NORMALS: Vec[] = [[0, 1, 0], [-1, 0, 0], [0, 0, 1], [1, 0, 0], [0, 0, -1], [0, -1, 0]];
const POINTS: Vec[] = Array.from({ length: 54 }, (_, slot) => {
	const r = Math.floor((slot % 9) / 3) - 1;
	const c = (slot % 3) - 1;
	return ([[c, 2, r], [-2, -r, c], [c, -r, 2], [2, -r, -c], [-c, -r, -2], [c, -2, -r]] as Vec[])[Math.floor(slot / 9)];
});

const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const slotAt = new Map(POINTS.map((p, slot) => [p.map((n) => n + 0).join(), slot]));

/** DEST[faccia][slot]: dove finisce lo sticker in `slot` con un quarto di giro orario. */
const DEST = NORMALS.map((n) =>
	POINTS.map((v, slot) => {
		const d = dot(v, n);
		if (d < 1) return slot;
		const rotated = [
			d * n[0] - (n[1] * v[2] - n[2] * v[1]) + 0,
			d * n[1] - (n[2] * v[0] - n[0] * v[2]) + 0,
			d * n[2] - (n[0] * v[1] - n[1] * v[0]) + 0,
		];
		return slotAt.get(rotated.join())!;
	}),
);

/** `positions[sticker]` = slot occupato. Lo sticker i ha il colore della faccia floor(i / 9). */
export const SOLVED = POINTS.map((_, slot) => slot);

export const applyMoves = (positions: number[], moves: readonly Move[]) =>
	moves.reduce((pos, [face, quarters]) => {
		for (let i = 0; i < quarters; i++) pos = pos.map((slot) => DEST[face][slot]);
		return pos;
	}, positions);

export const invert = (moves: readonly Move[]): Move[] =>
	moves.map(([face, quarters]) => [face, 4 - quarters] as const).reverse();

/** Accoda una mossa fondendola con la precedente se gira la stessa faccia. */
export const pushMove = (moves: readonly Move[], move: Move): Move[] => {
	const last = moves.at(-1);
	if (last?.[0] !== move[0]) return [...moves, move];
	const quarters = (last[1] + move[1]) % 4;
	return quarters ? [...moves.slice(0, -1), [move[0], quarters]] : moves.slice(0, -1);
};

export const notation = (moves: readonly Move[]) =>
	moves.map(([face, quarters]) => FACES[face] + ['', '', '2', "'"][quarters]).join(' ');

/** 20 mosse, mai due di fila sulla stessa faccia. */
export const scramble = (random: () => number = Math.random): Move[] => {
	const moves: Move[] = [];
	while (moves.length < 20) {
		const face = Math.floor(random() * 6);
		if (face !== moves.at(-1)?.[0]) moves.push([face, 1 + Math.floor(random() * 3)]);
	}
	return moves;
};

/** Lo stesso percorso da' sempre lo stesso scramble (FNV-1a + mulberry32). */
export const scrambleFor = (path: string) => {
	let seed = 2166136261;
	for (const char of path) seed = Math.imul(seed ^ char.charCodeAt(0), 16777619);
	return scramble(() => {
		seed = (seed + 0x6d2b79f5) | 0;
		let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	});
};

/** La faccia (indice in FACES) che appartiene a un percorso del sito. */
export const faceIndexFor = (path: string) => {
	const index = [/^\/about/, /^\/projects\/personal/, /^\/projects\/client/, /^\/contact/, /^\/blog/]
		.findIndex((section) => section.test(path));
	return index + 1;
};

/** I nove colori della faccia di `path` dopo il suo scramble; il centro e' il colore della sezione. */
export const faceFor = (path: string) => {
	const start = faceIndexFor(path) * 9;
	const colors: number[] = [];
	applyMoves(SOLVED, scrambleFor(path)).forEach((slot, sticker) => {
		if (slot >= start && slot < start + 9) colors[slot - start] = Math.floor(sticker / 9);
	});
	return colors;
};
