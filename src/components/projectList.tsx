import Link from 'next/link';
import type { Project } from '@/src/lib/content';
import Face from './face';

/** Progetti personali come indice: quasi nessuno ha un'immagine che dica qualcosa. */
export default function ProjectList({ projects }: { projects: Project[] }) {
	return (
		<ul className="border-t-2 border-ink">
			{projects.map(({ slug, type, name, excerpt, service, startedDate }) => {
				const path = `/projects/${type}/${slug}`;
				return (
					<li key={slug} className="border-b border-line">
						<Link
							href={path}
							className="group grid grid-cols-[4rem_1fr] gap-x-5 gap-y-2 py-6 transition-colors hover:bg-cube-u lg:grid-cols-[6rem_1.1fr_1fr_4rem] lg:gap-x-8 lg:pr-6"
						>
							<Face path={path} className="w-full self-start" />
							<div className="min-w-0">
								<h3 className="text-item [overflow-wrap:anywhere] group-hover:underline">{name}</h3>
								<p className="mt-2 text-muted">{service}</p>
							</div>
							<p className="col-start-2 max-w-[52ch] lg:col-start-auto">{excerpt}</p>
							<p className="col-start-2 text-muted tabular-nums lg:col-start-auto lg:text-right">{startedDate?.slice(0, 4)}</p>
						</Link>
					</li>
				);
			})}
		</ul>
	);
}
