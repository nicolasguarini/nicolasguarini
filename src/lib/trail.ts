/**
 * La scia del mouse, unica per tutto il sito e in coordinate della finestra.
 * La muove CursorDots; la leggono anche i DotField, cosi' passando da uno all'altro non si vede stacco.
 * `head` insegue svelta, `tail` in ritardo: da ferme coincidono in un alone tondo, in movimento lo allungano.
 */
export const trail = {
	head: { x: 0, y: 0 },
	tail: { x: 0, y: 0 },
	/** 0 = spenta, 1 = piena */
	force: 0,
	/** "Pause background" ferma tutto */
	paused: false,
	listeners: new Set<() => void>(),
};

export const GAP = 15;
/** Oltre questa distanza dal cursore la scia non si vede */
export const REACH = 380;
const LEVELS = 16;

/** Dal blu notte al blu elettrico, fino a un azzurro chiaro nel punto piu' acceso. */
const COLORS = Array.from({ length: LEVELS }, (_, i) => {
	const t = i / (LEVELS - 1);
	const mix = (a: number, b: number, c: number) => Math.round(t < 0.75 ? a + ((b - a) * t) / 0.75 : b + ((c - b) * (t - 0.75)) / 0.25);
	return `rgb(${mix(20, 29, 150)} ${mix(28, 70, 178)} ${mix(58, 255, 255)})`;
});

export const newPaths = () => COLORS.map(() => new Path2D());

export const fillPaths = (ctx: CanvasRenderingContext2D, paths: Path2D[], color?: string) => paths.forEach((path, i) => {
	ctx.fillStyle = color ?? COLORS[i];
	ctx.fill(path);
});

/** Aggiunge un puntino: `base` e' la sua intensita' senza mouse, `ox`/`oy` l'origine del canvas nella finestra. */
export const addDot = (paths: Path2D[], x: number, y: number, base: number, ox: number, oy: number, min = 0.7) => {
	const { head, tail, force } = trail;
	let value = base, px = x, py = y;
	if (force > 0) {
		const hx = head.x - ox - x, hy = head.y - oy - y;
		const near = force * Math.exp(-(hx * hx + hy * hy) / 15000);
		const late = force * Math.exp(-((tail.x - ox - x) ** 2 + (tail.y - oy - y) ** 2) / 9000);
		// Al massimo blu elettrico (0.78): piu' chiaro darebbe fastidio al testo vicino
		value = Math.max(base, Math.min(0.78, base + near * 0.55 + late * 0.35));
		// I puntini si stringono verso il cursore
		px += hx * near * 0.13;
		py += hy * near * 0.13;
	}
	const radius = min + value * (GAP / 2 - 1.4);
	if (radius < 0.3) return;
	const path = paths[Math.round(value * (LEVELS - 1))];
	path.moveTo(px + radius, py);
	path.arc(px, py, radius, 0, Math.PI * 2);
};
