// node src/lib/cube.test.ts
import assert from 'node:assert/strict';
import { applyMoves, faceFor, faceIndexFor, FACES, invert, notation, pushMove, scrambleFor, SOLVED, type Move } from './cube.ts';

const parse = (s: string): Move[] => s.split(' ').map((m) => [FACES.indexOf(m[0] as 'U'), m[1] === "'" ? 3 : m[1] === '2' ? 2 : 1]);
const order = (s: string) => {
	let pos = SOLVED, n = 0;
	do { pos = applyMoves(pos, parse(s)); n++; } while (pos.some((slot, i) => slot !== i));
	return n;
};

// Ordini noti: se la geometria dello sviluppo fosse sbagliata questi numeri non tornerebbero
for (const face of FACES) assert.equal(order(face), 4);
assert.equal(order("R U R' U'"), 6);
assert.equal(order('R U'), 105);
assert.equal(order("R U2 D' B D'"), 1260);
// T-perm: scambia due coppie di pezzi, quindi applicata due volte torna al risolto
assert.equal(order("R U R' U' R' F R2 U' R' U' R U R' F'"), 2);

const s = scrambleFor('/blog');
assert.deepEqual(applyMoves(applyMoves(SOLVED, s), invert(s)), SOLVED);
assert.deepEqual(scrambleFor('/blog'), s);
assert.deepEqual(parse(notation(s)), s);
assert.deepEqual(pushMove([[1, 3]], [1, 1]), []);
assert.deepEqual(pushMove([[1, 1]], [1, 1]), [[1, 2]]);
for (const p of ['/', '/about', '/projects', '/projects/personal/x', '/projects/client', '/contact', '/blog/y'])
	assert.equal(faceFor(p)[4], faceIndexFor(p));
assert.deepEqual(['/', '/about', '/projects/personal', '/projects/client', '/contact', '/blog'].map((p) => FACES[faceIndexFor(p)]), [...FACES]);
console.log('cube ok');
