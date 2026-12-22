import { notFound } from 'next/navigation';

// Il root layout sta nel gruppo (main): senza questa rotta gli URL inesistenti
// finiscono sulla 404 di default di Next invece che sulla nostra.
export default function Rest() {
	notFound();
}
