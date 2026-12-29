import { fitStyle } from '@/src/lib/utils';
import Breadcrumbs, { type Crumb } from '../breadcrumbs';
import DotField from '../dotField';

/** Testata delle pagine interne: stessi puntini della home, fermi e diversi per ogni titolo. */
export default function PageHeader({
	title,
	breadcrumbs,
	intro,
	compact = false,
	children,
}: {
	title: string;
	breadcrumbs: Crumb[];
	intro?: string;
	/** Titoli lunghi (articoli, nomi di repository) */
	compact?: boolean;
	children?: React.ReactNode;
}) {
	return (
		<div className="relative -mt-24 mb-14 overflow-hidden border-b lg:mb-20">
			<DotField seed={title} className="header-mask" />
			<div className="wrap relative pt-32 pb-14 lg:pt-44 lg:pb-20">
				<Breadcrumbs items={breadcrumbs} className="text-muted" />
				<h1 style={fitStyle(title)} className={`mt-6 max-w-[20ch] ${compact ? 'text-fit' : 'text-hero'}`}>{title}</h1>
				{intro && <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-ink/80">{intro}</p>}
				{children}
			</div>
		</div>
	);
}
