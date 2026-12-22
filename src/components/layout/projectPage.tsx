import Image from 'next/image';
import { notFound } from 'next/navigation';
import ExternalLink from '@/src/components/icons/externalLink';
import Markdown from '@/src/components/markdown';
import PageHeader from './pageHeader';
import { getProject } from '@/src/lib/content';
import { formatDate } from '@/src/lib/utils';

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	const project = getProject(slug);

	if (!project) notFound();

	const { name, type, excerpt, service, startedDate, finishedDate, url, categories, featuredImage, images } = project;

	const facts = [
		['Service', service],
		['Started', startedDate && formatDate(startedDate)],
		['Finished', finishedDate && formatDate(finishedDate)],
		['Tags', categories?.join(', ')],
	].filter(([, value]) => value);

	return (
		<>
			<PageHeader
				path={`/projects/${type}/${slug}`}
				title={name}
				compact
				intro={excerpt}
				breadcrumbs={[
					{ label: 'Projects', href: '/projects' },
					{ label: type === 'client' ? 'Clients' : 'Personal', href: `/projects/${type}` },
					{ label: name },
				]}
			/>

			<div className="wrap grid gap-x-12 gap-y-12 py-16 lg:grid-cols-[1fr_2.4fr] lg:py-24">
				<div className="flex flex-col items-start gap-8">
					<dl className="w-full border-t-2 border-ink">
						{facts.map(([label, value]) => (
							<div key={label} className="grid grid-cols-[6rem_1fr] gap-4 border-b border-line py-3">
								<dt className="text-muted">{label}</dt>
								<dd>{value}</dd>
							</div>
						))}
					</dl>
					{url && (
						<a href={url} target="_blank" rel="noopener noreferrer" className="btn bg-ink text-white hover:bg-transparent hover:text-ink">
							{url.includes('github.com') ? 'See the code' : 'Visit the site'}<ExternalLink />
						</a>
					)}
				</div>

				<div className="flex min-w-0 flex-col gap-12">
					{/* Le card di GitHub ripetono nome e descrizione: servono solo come anteprima social */}
					{featuredImage && !featuredImage.endsWith('github-card.png') && (
						<Image
							src={featuredImage}
							alt={`${name}, cover`}
							width={1600}
							height={800}
							priority
							sizes="(max-width: 1024px) 100vw, 68vw"
							className="h-auto w-full"
						/>
					)}

					<div className="prose prose-lg max-w-[68ch]">
						<Markdown>{project.content}</Markdown>
					</div>

					{images?.map((image) => (
						<Image
							key={image.src}
							src={image.src}
							alt={image.alt ?? `${name}, screenshot`}
							width={1280}
							height={960}
							sizes="(max-width: 1024px) 100vw, 68vw"
							className="h-auto w-full"
						/>
					))}
				</div>
			</div>
		</>
	);
}
