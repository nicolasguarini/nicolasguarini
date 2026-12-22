'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Face, { toneFor } from '../face';
import { MENU } from '@/src/lib/links';

export default function Navbar() {
	const pathName = usePathname();
	const current = (href: string) => ((href === '/' ? pathName === '/' : pathName.startsWith(href)) ? ('page' as const) : undefined);

	return (
		<header className="wrap flex h-20 items-center justify-between">
			<Link href="/" className="flex items-center gap-3 text-xl font-semibold tracking-tight">
				<Face path={pathName} className="w-8" />
				Nicolas Guarini
			</Link>

			<nav aria-label="Main" className="hidden md:block">
				<ul className="flex">
					{MENU.map(({ href, label }) => (
						<li key={href}>
							<Link
								href={href}
								aria-current={current(href)}
								className={`flex h-11 items-center px-4 font-medium transition-colors ${current(href) ? toneFor(href) : 'hover:bg-cube-u'}`}
							>
								{label}
							</Link>
						</li>
					))}
				</ul>
			</nav>

			{/* Popover nativo: Escape, click fuori e top layer li gestisce il browser */}
			<button type="button" popoverTarget="menu" className="btn min-h-11 px-4 md:hidden">Menu</button>
			<nav
				id="menu"
				popover="auto"
				aria-label="Mobile"
				className="inset-0 m-0 h-dvh max-h-none w-full max-w-none flex-col bg-ink text-white open:flex"
			>
				{/* Stessa riga dell'intestazione: Close compare dov'era Menu */}
				<div className="wrap flex h-20 w-full shrink-0 items-center justify-between">
					<span className="text-xl font-semibold tracking-tight">Nicolas Guarini</span>
					<button type="button" popoverTarget="menu" popoverTargetAction="hide" className="btn min-h-11 border-white px-4">Close</button>
				</div>
				<ul className="grid min-h-0 flex-1 grid-cols-2 grid-rows-3 gap-1 p-1 pt-0">
					{MENU.map(({ href, label }) => (
						<li key={href}>
							<Link
								href={href}
								aria-current={current(href)}
								onClick={() => document.getElementById('menu')?.hidePopover()}
								className={`flex h-full items-end p-4 text-2xl font-semibold tracking-tight -outline-offset-4 aria-[current]:underline ${toneFor(href)}`}
							>
								{label}
							</Link>
						</li>
					))}
				</ul>
			</nav>
		</header>
	);
}
