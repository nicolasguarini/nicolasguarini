import Image from 'next/image';
import Button from '@/src/components/button';
import Hero from '@/src/components/hero';
import PostList from '@/src/components/postList';
import ProjectGrid from '@/src/components/projectGrid';
import SectionHead from '@/src/components/sectionHead';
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

/** Progetti personali in home: quelli con le schermate migliori, dal piu' recente. */
const PERSONAL = ['pitview-app', 'milechain', 'encryptia'];

export default function Home() {
	return (
		<>
			<Hero />

			<section className="border-t">
				<div className="wrap grid items-center gap-x-16 gap-y-10 py-20 lg:grid-cols-[1fr_1.6fr] lg:py-32">
					<Image
						src="/assets/nicolas-guarini.jpg"
						alt="Nicolas Guarini"
						width={1280}
						height={1600}
						sizes="(max-width: 1024px) 80vw, 34vw"
						className="aspect-[4/5] w-4/5 sm:w-3/5 rounded-xl object-cover lg:w-full lg:max-w-md"
					/>
					<div className="flex flex-col items-start gap-6">
						<h2 className="text-title">About me</h2>
						<p className="max-w-[56ch] text-xl leading-relaxed">
							I work in the Innovation team at Elmec Informatica, in the DevOps subgroup. I also do
							freelance jobs for small companies and professionals, and I&apos;ve been a university
							tutor for programming, data analysis and computer architecture courses.
						</p>
						<p className="max-w-[62ch] text-lg leading-relaxed text-ink/80">
							I earned my Bachelor&apos;s Degree in Computer Science at the University of Insubria in
							2023, and my Master&apos;s Degree at the University of Milano-Bicocca in February 2026,
							with a final mark of 110/110 with honours.
						</p>
						<Button href="/about" className="btn-quiet">Experience and education</Button>
					</div>
				</div>
			</section>

			<section className="wrap pb-20 lg:pb-32">
				<h2 className="mb-10 text-title lg:mb-14">What I work on</h2>
				<dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
					{AREAS.map(({ title, body }) => (
						<div key={title} className="border-t border-bright pt-5">
							<dt className="text-2xl leading-tight font-semibold tracking-tight">{title}</dt>
							<dd className="mt-3 max-w-[48ch] leading-relaxed text-ink/80">{body}</dd>
						</div>
					))}
				</dl>
			</section>

			<section className="wrap pb-20 lg:pb-32">
				<SectionHead title="Personal projects" href="/projects/personal" link="All personal projects" />
				<ProjectGrid projects={getProjects('personal').filter(({ slug }) => PERSONAL.includes(slug))} lead />
			</section>

			<section className="wrap pb-20 lg:pb-32">
				<SectionHead title="Projects for clients" href="/projects/client" link="All client projects" />
				<ProjectGrid projects={getProjects('client', 3)} lead />
			</section>

			<section className="bg-blue text-white">
				<div className="wrap py-20 lg:py-32">
					<SectionHead title="Latest posts" href="/blog" link="All posts" />
					<PostList posts={getPosts(4)} />
				</div>
			</section>
		</>
	);
}
