import Image from 'next/image';
import Link from 'next/link';
import { coverOf, type Project } from '@/src/lib/content';
import DotField from './dotField';

/** `lead`: il primo progetto occupa tutta la riga. */
export default function ProjectGrid({ projects, lead = false }: { projects: Project[]; lead?: boolean }) {
	return (
		<ul className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:gap-y-20">
			{projects.map((project, i) => {
				const { slug, type, name, excerpt, service, startedDate } = project;
				const cover = coverOf(project);
				const wide = lead && i === 0;
				const shape = wide ? 'aspect-[8/5] lg:aspect-[2/1]' : 'aspect-[8/5]';
				return (
					<li key={slug} className={wide ? 'md:col-span-2' : ''}>
						<Link href={`/projects/${type}/${slug}`} className="group block">
							<div className={`relative overflow-hidden rounded-xl border transition-colors group-hover:border-bright ${shape}`}>
								{cover ? (
									<Image
										src={cover}
										alt=""
										fill
										sizes={wide ? '(max-width: 1440px) 100vw, 1360px' : '(max-width: 768px) 100vw, 46vw'}
										className="object-cover object-top"
									/>
								) : (
									// Progetti senza schermate (ricerca, analisi): puntini propri del progetto
									<DotField seed={slug} />
								)}
							</div>
							<div className="mt-5 flex items-baseline justify-between gap-6">
								<h3 className="text-item [overflow-wrap:anywhere] underline-offset-4 group-hover:underline">{name}</h3>
								<p className="text-muted tabular-nums">{startedDate?.slice(0, 4)}</p>
							</div>
							<p className="mt-2 max-w-[60ch] leading-relaxed text-ink/80">{excerpt}</p>
							<p className="mt-1 text-muted">{service}</p>
						</Link>
					</li>
				);
			})}
		</ul>
	);
}
