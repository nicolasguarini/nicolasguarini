import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/src/lib/content';

/** Lavori per clienti: qui parlano le immagini. Largo/stretto si alternano riga per riga. */
export default function ClientGrid({ projects }: { projects: Project[] }) {
	return (
		<ul className="grid gap-x-6 gap-y-12 md:grid-cols-12">
			{projects.map(({ slug, name, service, startedDate, featuredImage }, i) => {
				const wide = i % 4 === 0 || i % 4 === 3;
				return (
					// L'ultimo, se resta solo sulla riga, la occupa tutta
					<li key={slug} className={`${wide ? 'md:col-span-7' : 'md:col-span-5'} odd:last:col-span-full`}>
						<Link href={`/projects/client/${slug}`} className="group block">
							{featuredImage && (
								<Image
									src={featuredImage}
									alt=""
									width={1200}
									height={600}
									sizes={wide ? '(max-width: 768px) 100vw, 58vw' : '(max-width: 768px) 100vw, 42vw'}
									className="aspect-[2/1] w-full object-cover md:aspect-auto md:h-[clamp(16rem,28vw,27rem)]"
								/>
							)}
							<h3 className="mt-4 text-item [overflow-wrap:anywhere] group-hover:underline">{name}</h3>
							<p className="mt-2 flex justify-between gap-4 text-muted">
								{service}
								<span className="tabular-nums">{startedDate?.slice(0, 4)}</span>
							</p>
						</Link>
					</li>
				);
			})}
		</ul>
	);
}
