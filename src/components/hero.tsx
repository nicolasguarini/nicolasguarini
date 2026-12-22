import Button from './button';
import DotField from './dotField';

export default function Hero() {
	return (
		<section className="relative -mt-24 overflow-hidden">
			<DotField className="hero-mask" />
			<div className="wrap relative flex min-h-svh flex-col justify-center gap-8 pt-32 pb-72 lg:pb-24">
				<p className="text-lg text-muted">Open to freelance work</p>
				<h1 className="text-hero max-w-[13ch]">I build backend services and the infrastructure they run on.</h1>
				<p className="max-w-[50ch] lg:max-w-[40ch] xl:max-w-[50ch] text-lg leading-relaxed text-ink/80">
					I&apos;m a software engineer at Elmec Informatica, working on Django and Go services
					deployed on Kubernetes, and on the CI/CD pipelines behind them. I spent six years
					freelancing before that, and I still take on projects when something interesting
					comes along.
				</p>
				<div className="flex flex-wrap gap-3">
					<Button href="/projects" className="btn-solid">My projects</Button>
					<Button href="/contact" className="btn-quiet">Contact me</Button>
				</div>
			</div>
		</section>
	);
}
