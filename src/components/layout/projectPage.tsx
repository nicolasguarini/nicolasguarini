import Image from 'next/image';
import { notFound } from 'next/navigation';
import ExternalLink from '@/src/components/icons/externalLink';
import Markdown from '@/src/components/markdown';
import PageHeader from './pageHeader';
import { coverOf, getProject } from '@/src/lib/content';
import { formatDate } from '@/src/lib/utils';

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	const project = getProject(slug);

	if (!project) notFound();

	const { name, type, excerpt, service, startedDate, finishedDate, url, categories, images } = project;
	const cover = coverOf(project);
	const facts = [
		['Service', service],
		['Started', startedDate && formatDate(startedDate)],
		['Finished', finishedDate && formatDate(finishedDate)],
		['Tags', categories?.join(', ')],
	].filter(([, value]) => value);

	return (
		<>
			<PageHeader
				title={name}
				compact
				intro={excerpt}
				breadcrumbs={[
					{ label: 'Projects', href: '/projects' },
					{ label: type === 'client' ? 'Clients' : 'Personal', href: `/projects/${type}` },
					{ label: name },
				]}
			/>

			{cover && (
				<div className="wrap">
					<Image
						src={cover}
						alt={`${name}, main screen`}
						width={2000}
						height={1250}
						priority
						sizes="(max-width: 1536px) 100vw, 1424px"
						className="max-h-[85svh] w-full rounded-xl border object-cover object-top"
					/>
				</div>
			)}

			<div className="wrap grid gap-x-16 gap-y-12 py-14 lg:grid-cols-[1fr_2.2fr] lg:py-24">
				<div className="flex flex-col items-start gap-8">
					<dl className="w-full border-t border-ink">
						{facts.map(([label, value]) => (
							<div key={label} className="grid grid-cols-[6rem_1fr] gap-4 border-b py-3">
								<dt className="text-muted">{label}</dt>
								<dd>{value}</dd>
							</div>
						))}
					</dl>
					{url && (
						<a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
							{url.includes('github.com') ? 'See the code' : 'Visit the site'}<ExternalLink />
						</a>
					)}
				</div>

				<div className="flex min-w-0 flex-col gap-12">
					<div className="prose prose-lg max-w-[68ch]">
						<Markdown>{project.content}</Markdown>
					</div>
					{images?.filter(({ src }) => src !== cover).map((image) => (
						<Image
							key={image.src}
							src={image.src}
							alt={image.alt ?? `${name}, screenshot`}
							width={1280}
							height={960}
							sizes="(max-width: 1024px) 100vw, 64vw"
							className="h-auto w-full rounded-lg"
						/>
					))}
				</div>
			</div>
		</>
	);
}
