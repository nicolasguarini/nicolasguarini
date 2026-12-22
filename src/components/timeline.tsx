export type Entry = { title: string; place: string; period: string; body: React.ReactNode };

export default function Timeline({ title, entries }: { title: string; entries: Entry[] }) {
	return (
		<section className="wrap grid gap-x-12 gap-y-8 py-14 lg:grid-cols-[1fr_2.4fr] lg:py-20">
			<h2 className="text-title">{title}</h2>
			<ol className="border-t-2 border-ink">
				{entries.map((entry) => (
					<li key={entry.title} className="grid gap-x-8 gap-y-3 border-b border-line py-8 md:grid-cols-[1fr_1.8fr]">
						<div>
							<h3 className="text-2xl leading-tight tracking-tight">{entry.title}</h3>
							<p className="mt-3">{entry.place}</p>
							<p className="text-muted tabular-nums">{entry.period}</p>
						</div>
						<div className="flex max-w-[65ch] flex-col gap-4 leading-relaxed">{entry.body}</div>
					</li>
				))}
			</ol>
		</section>
	);
}
