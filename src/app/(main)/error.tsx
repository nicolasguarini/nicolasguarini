"use client";

import Button from '@/src/components/button';

export default function Error({ reset }: { error: Error; reset: () => void }) {
	return (
		<div className="wrap flex min-h-[70svh] flex-col items-start justify-center gap-6 py-20">
			<h1 className="text-display">This page failed to load</h1>
			<p className="max-w-[50ch] text-lg">
				An unexpected error occurred. Trying again usually helps.
			</p>
			<div className="flex flex-wrap gap-3">
				<button type="button" onClick={reset} className="btn bg-ink text-white hover:bg-transparent hover:text-ink">
					Try again
				</button>
				<Button href="/" variant="outline">Back home</Button>
			</div>
		</div>
	);
}
