import Link from 'next/link';

/** Titolo di sezione con il link all'elenco completo sulla stessa riga. */
export default function SectionHead({ title, href, link }: { title: string; href: string; link: string }) {
	return (
		<div className="mb-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 lg:mb-14">
			<h2 className="text-title">{title}</h2>
			<Link href={href} className="py-2 text-lg font-semibold underline hover:no-underline">{link}</Link>
		</div>
	);
}
