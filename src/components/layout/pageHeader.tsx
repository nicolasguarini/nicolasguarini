import Breadcrumbs, { type Crumb } from '../breadcrumbs';
import Face, { toneFor } from '../face';

/** Intestazione delle pagine interne, nel colore della sezione e con la faccia di quella pagina. */
export default function PageHeader({
	path,
	title,
	breadcrumbs,
	intro,
	compact = false,
	children,
}: {
	path: string;
	title: string;
	breadcrumbs: Crumb[];
	intro?: string;
	/** Titoli lunghi (articoli, nomi di repository) */
	compact?: boolean;
	children?: React.ReactNode;
}) {
	return (
		<div className={toneFor(path)}>
			<div className="wrap flex flex-col-reverse justify-between md:flex-row md:gap-12 md:pr-0">
				<div className="flex min-w-0 flex-1 flex-col justify-between gap-12 py-8 lg:py-10">
					<Breadcrumbs items={breadcrumbs} />
					<div className="flex flex-col items-start gap-6">
						<h1 className={`max-w-full [overflow-wrap:anywhere] ${compact ? 'text-title' : 'text-display'}`}>{title}</h1>
						{intro && <p className="max-w-[58ch] text-lg leading-normal">{intro}</p>}
						{children}
					</div>
				</div>
				<Face path={path} className="-mr-[clamp(1rem,2.5vw,2.5rem)] w-36 self-end md:mr-0 md:w-[32vw] md:max-w-md md:self-start" />
			</div>
		</div>
	);
}
