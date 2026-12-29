import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import sharp from 'sharp';
import { coverOf, getPosts, getProjects } from '@/src/lib/content';
import { blobsFor, intensity } from '@/src/lib/dots';

/**
 * Anteprime social (WhatsApp, LinkedIn...), una per pagina, create durante la build.
 * WhatsApp Desktop ritaglia il quadrato centrale: titolo e immagine devono reggere anche li'.
 * L'indirizzo e' quello della pagina: /blog/x -> /og/blog/x.jpg. Articoli e progetti nuovi ce l'hanno da soli.
 */
export const dynamic = 'force-static';
export const dynamicParams = false;

type Card = { title: string; label?: string; image?: string; portrait?: boolean };

const W = 1200, H = 630, GAP = 18;
/** Colonna del testo, dentro al quadrato centrale (285-915) */
const LEFT = 320, COLUMN = 560;

const cards = (): Record<string, Card> => ({
	home: { title: 'Nicolas Guarini', label: 'Software engineer' },
	about: { title: 'About me', image: '/assets/nicolas-guarini.jpg', portrait: true },
	projects: { title: 'Projects' },
	'projects/client': { title: 'Client projects' },
	'projects/personal': { title: 'Personal projects' },
	blog: { title: 'Blog' },
	contact: { title: 'Contact' },
	...Object.fromEntries(getPosts().map((p) => [`blog/${p.slug}`, { title: p.title, label: 'Blog' }])),
	...Object.fromEntries(getProjects().map((p) => [
		`projects/${p.type}/${p.slug}`,
		{ title: p.name, label: p.type === 'client' ? 'Client project' : 'Personal project', image: coverOf(p) },
	])),
});

export const generateStaticParams = () => Object.keys(cards()).map((key) => ({ path: `${key}.jpg`.split('/') }));

/** Gli stessi puntini del sito ai due lati, quasi spenti al centro dove sta il testo; `rise` li fa salire dal basso, come nel menu. */
const dots = (key: string, rise: boolean) => {
	const right = blobsFor(key), left = blobsFor(`${key} left`);
	let circles = '';
	for (let y = GAP / 2; y < H; y += GAP) {
		for (let x = GAP / 2; x < W; x += GAP) {
			// Il lato sinistro e' un altro disegno, specchiato
			const side = Math.max(x, W - x) / W;
			const sides = intensity(x > W / 2 ? right : left, side, y / H, 0, W / H) * Math.min(1, Math.max(0.08, (side - 0.7) / 0.14));
			const value = Math.max(sides, rise ? Math.min(0.9, (y / H - 0.8) * 4.5) : 0);
			const radius = 0.7 + value * (GAP / 2 - 1.6);
			circles += `<circle cx="${x}" cy="${y}" r="${radius.toFixed(1)}" fill="#1d46ff" opacity="${(0.12 + value * 0.88).toFixed(2)}"/>`;
		}
	}
	return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="100%" height="100%" fill="#04060c"/>${circles}</svg>`);
};

/** Il corpo piu' grande con cui il titolo sta nel suo spazio, senza spezzare le parole. */
const titleSize = (title: string, width: number, oneLine?: boolean) => {
	const longest = Math.max(...(oneLine ? [title] : title.split(/\s|(?<=-)/)).map((word) => word.length));
	return Math.floor(Math.min(132, width / longest / 0.6, Math.sqrt((width * 330) / (title.length * 0.66))));
};

export async function GET(_: Request, { params }: { params: Promise<{ path: string[] }> }) {
	const key = (await params).path.join('/').replace(/\.jpg$/, '');
	const card = cards()[key];
	if (!card) return new Response(null, { status: 404 });

	const { title, label, image, portrait } = card;
	const box = portrait ? { width: 315, height: H, left: 600, top: 0 } : { width: 860, height: 400, left: 170, top: 230 };
	const picture = image && await sharp(join(process.cwd(), 'public', image))
		.resize(box.width * 2, box.height * 2, { fit: 'cover', position: portrait ? 'centre' : 'top' })
		.jpeg({ quality: 90 })
		.toBuffer();
	const width = portrait ? 250 : COLUMN;
	const wide = !!picture && !portrait;

	const png = await new ImageResponse(
		(
			<div style={{ display: 'flex', width: '100%', height: '100%', color: '#ededed', fontFamily: 'Geist' }}>
				{picture && (
					// eslint-disable-next-line @next/next/no-img-element
					<img
						src={`data:image/jpeg;base64,${picture.toString('base64')}`}
						width={box.width}
						height={box.height}
						alt=""
						style={{ position: 'absolute', left: box.left, top: box.top, borderRadius: portrait ? 0 : '14px 14px 0 0' }}
					/>
				)}
				<div
					style={{
						position: 'absolute', left: LEFT, top: 0, width, height: wide ? box.top : H,
						display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: wide ? 'center' : 'flex-start',
					}}
				>
					<div style={{ display: 'flex', fontSize: 30, color: '#8fa8ff', marginBottom: wide ? 14 : 22 }}>{label ?? 'Nicolas Guarini'}</div>
					<div style={{ display: 'flex', fontSize: titleSize(title, width, wide), lineHeight: 1.04, letterSpacing: '-0.015em' }}>{title}</div>
				</div>
			</div>
		),
		{
			width: W,
			height: H,
			fonts: [{ name: 'Geist', data: await readFile(join(process.cwd(), 'src/assets/Geist-SemiBold.ttf')), weight: 600 }],
		},
	).arrayBuffer();

	// I puntini li disegna sharp: come SVG dentro ImageResponse costerebbero quasi due secondi a card.
	// JPEG: WhatsApp ignora le immagini troppo pesanti
	const jpeg = await sharp(dots(key, !wide)).composite([{ input: Buffer.from(png) }]).jpeg({ quality: 84, mozjpeg: true }).toBuffer();
	return new Response(new Uint8Array(jpeg), { headers: { 'Content-Type': 'image/jpeg' } });
}
