'use client';

import { useState } from 'react';

export default function CopyLink({ url }: { url: string }) {
	const [copied, setCopied] = useState(false);

	const copy = async () => {
		try {
			await navigator.clipboard.writeText(url);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch {
			// clipboard negata (permessi o contesto non sicuro): non facciamo nulla
		}
	};

	return (
		<button type="button" onClick={copy} aria-live="polite" className="py-1.5 hover:underline">
			{copied ? 'Link copied' : 'Copy link'}
		</button>
	);
}
