import Link from 'next/link';
import ExternalLink from '../icons/externalLink';
import NewsletterContactForm from '../newsletterContactForm';
import { PRIVACY_POLICY_URL } from '@/src/lib/links';

const UNIVERSITY_NOTES_URL =
	'https://nicolasguarini.notion.site/Appunti-Universit-e5cefc29fff04a3283799023b7558337?pvs=74';

const INTERNAL = [
	{ href: '/about', label: 'About' },
	{ href: '/projects/personal', label: 'Personal projects' },
	{ href: '/projects/client', label: 'Client projects' },
	{ href: '/blog', label: 'Blog' },
	{ href: '/contact', label: 'Contact' },
];

const EXTERNAL = [
	{ href: 'https://github.com/nicolasguarini', label: 'GitHub' },
	{ href: 'https://www.linkedin.com/in/nicolasguarini/', label: 'LinkedIn' },
	{ href: 'https://www.instagram.com/nicolas.guarini/', label: 'Instagram' },
	{ href: UNIVERSITY_NOTES_URL, label: 'University notes' },
	{ href: 'https://github.com/nicolasguarini/nicolasguarini', label: 'Source of this site' },
];

export default function Footer() {
	return (
		<footer className="border-t">
			<div className="wrap grid gap-x-12 gap-y-14 py-16 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] lg:py-24">
				<div className="flex max-w-lg flex-col gap-5 md:col-span-2 lg:col-span-1">
					<h2 className="text-item">Get the next post by email</h2>
					<NewsletterContactForm />
					<p className="text-sm text-muted">
						By subscribing you agree to my{' '}
						<a href={PRIVACY_POLICY_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
							Privacy Policy
						</a>
						.
					</p>
				</div>

				<nav aria-label="Footer">
					<ul className="flex flex-col">
						{INTERNAL.map(({ href, label }) => (
							<li key={href}><Link href={href} className="inline-block py-1.5 text-lg hover:underline">{label}</Link></li>
						))}
					</ul>
				</nav>

				<ul className="flex flex-col">
					{EXTERNAL.map(({ href, label }) => (
						<li key={href}>
							<a href={href} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 text-lg hover:underline">
								{label}<ExternalLink />
							</a>
						</li>
					))}
				</ul>
			</div>

			<div className="wrap flex flex-wrap items-center justify-between gap-6 pb-10">
				<p>
					<a href="mailto:web@nicolasguarini.it" className="py-2 underline hover:no-underline">web@nicolasguarini.it</a>
				</p>
				<p className="text-sm text-muted">© {new Date().getFullYear()} Nicolas Guarini</p>
			</div>
		</footer>
	);
}
