import Button from '@/src/components/button';

// Next marca da se' le not-found come noindex: non serve ripeterlo
export const metadata = {
	title: 'Page not found',
};

export default function NotFound() {
	return (
		<div className="wrap flex min-h-[70svh] flex-col items-start justify-center gap-6 py-20">
			<h1 className="text-display">This page doesn&apos;t exist</h1>
			<p className="max-w-[50ch] text-lg">
				The link might be broken, or the page may have been moved or renamed.
			</p>
			<div className="flex flex-wrap gap-3">
				<Button href="/" className="btn-solid">Back home</Button>
				<Button href="/projects">Browse projects</Button>
			</div>
		</div>
	);
}
