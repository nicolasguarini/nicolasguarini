'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SECTIONS } from '@/src/lib/links';

/** Poche voci: stanno anche su un telefono, niente menu a scomparsa. */
export default function Navbar() {
	const pathName = usePathname();

	return (
		<header className="relative z-10">
			<div className="wrap flex min-h-24 flex-wrap items-center justify-between gap-x-8 py-4">
				<Link href="/" className="py-2 text-xl font-semibold tracking-tight">Nicolas Guarini</Link>
				<nav aria-label="Main">
					<ul className="-mx-3 flex items-center">
						{SECTIONS.map(({ href, label }) => (
							<li key={href}>
								<Link
									href={href}
									aria-current={pathName.startsWith(href) ? 'page' : undefined}
									className="block px-3 py-2 text-ink/80 decoration-bright decoration-2 underline-offset-8 transition-colors hover:text-white aria-[current]:text-white aria-[current]:underline"
								>
									{label}
								</Link>
							</li>
						))}
					</ul>
				</nav>
			</div>
		</header>
	);
}
