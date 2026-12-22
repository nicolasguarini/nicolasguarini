// node src/lib/dots.test.ts
import assert from 'node:assert/strict';
import { blobsFor, HERO_BLOBS, intensity } from './dots.ts';

assert.deepEqual(blobsFor('About'), blobsFor('About'));
assert.notDeepEqual(blobsFor('About'), blobsFor('Blog'));
for (const { x, y, r } of ['About', 'Blog', '', 'è'].flatMap(blobsFor)) {
	assert.ok(x >= 0.6 && x <= 1.05 && y >= 0 && y <= 1 && r >= 0.12 && r <= 0.27);
}
for (let i = 0; i <= 100; i++) {
	const value = intensity(HERO_BLOBS, i / 100, 0.5, i, 1.6);
	assert.ok(value >= 0 && value <= 1);
}
// I disegni con seed sono fermi: il tempo non conta
assert.equal(intensity(blobsFor('About'), 0.8, 0.5, 0, 3), intensity(blobsFor('About'), 0.8, 0.5, 99, 3));
console.log('dots ok');
