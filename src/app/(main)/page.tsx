import Hero from '@/src/components/hero';
import ClientGrid from '@/src/components/clientGrid';
import PostList from '@/src/components/postList';
import ProjectList from '@/src/components/projectList';
import SectionHead from '@/src/components/sectionHead';
import Button from '@/src/components/button';
import { getPosts, getProjects } from '@/src/lib/content';

const AREAS = [
	{
		title: 'Backend and distributed systems',
		body: 'API and service design, data modelling, and splitting distributed monoliths into microservices. Django REST Framework, Go, PostgreSQL, RabbitMQ, Redis.',
	},
	{
		title: 'DevOps and infrastructure',
		body: 'CI/CD pipelines, containerization and Kubernetes deployments, plus monitoring and alerting. Docker, Ansible, Grafana, Prometheus.',
	},
	{
		title: 'Web and mobile products',
		body: 'Websites, web apps, e-commerce and mobile apps, built from design to deployment. Each one comes with a content management panel, basic SEO optimization and analytics.',
	},
	{
		title: 'UI/UX design',
		body: 'Often included in the work above: I take care of the visual design and experience of the products I build.',
	},
];

export default function Home() {
	return (
		<>
			<Hero />

			<section className="bg-cube-u">
				<div className="wrap grid gap-x-12 gap-y-12 py-20 lg:grid-cols-[1fr_1.6fr] lg:py-28">
					<div className="flex flex-col items-start gap-6">
						<h2 className="text-title">What I work on</h2>
						<p className="max-w-[46ch] text-lg leading-normal">
							Most of my work is backend and infrastructure. I hold a Master&apos;s Degree in
							Computer Science from the University of Milano-Bicocca, 110/110 with honours,
							and I&apos;ve been a university tutor for programming, data analysis and computer
							architecture courses.
						</p>
						<Button href="/about" variant="outline">Experience and education</Button>
					</div>
					<dl className="border-t-2 border-ink">
						{AREAS.map(({ title, body }) => (
							<div key={title} className="grid gap-x-8 gap-y-2 border-b border-line py-6 md:grid-cols-2">
								<dt className="text-2xl leading-tight font-semibold tracking-tight">{title}</dt>
								<dd className="max-w-[52ch]">{body}</dd>
							</div>
						))}
					</dl>
				</div>
			</section>

			<section className="wrap py-20 lg:py-28">
				<SectionHead title="Personal projects" href="/projects/personal" link="All personal projects" />
				<ProjectList projects={getProjects('personal', 4)} />
			</section>

			<section className="wrap pb-20 lg:pb-28">
				<SectionHead title="Projects for clients" href="/projects/client" link="All client projects" />
				<ClientGrid projects={getProjects('client', 4)} />
			</section>

			<section className="bg-cube-d">
				<div className="wrap py-20 lg:py-28">
					<SectionHead title="Latest posts" href="/blog" link="All posts" />
					<PostList posts={getPosts(4)} />
				</div>
			</section>
		</>
	);
}
