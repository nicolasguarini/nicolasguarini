import Button from './button';
import CubeNet from './cubeNet';

export default function Hero() {
	return (
		<section className="hero wrap pt-4 pb-20 lg:pb-28">
			<p className="hero-status max-w-[24ch] text-lg leading-snug">
				Software engineer in Varese, Italy. Open to freelance work.
			</p>

			<div className="hero-title lg:pl-8">
				<h1 className="text-[clamp(2.5rem,9.5vw,4rem)] lg:text-[min(calc(var(--cell)*0.66),4.8vw)]">
					I build backend services and the infrastructure they run on.
				</h1>
			</div>

			<div className="flex flex-col items-start gap-6 hero-intro lg:pt-8 lg:pl-8">
				<p className="max-w-[56ch] text-lg leading-normal">
					I&apos;m a software engineer at Elmec Informatica, working on Django and Go services
					deployed on Kubernetes, and on the CI/CD pipelines behind them. I spent six years
					freelancing before that, and I still take on projects when something interesting
					comes along.
				</p>
				<div className="flex flex-wrap gap-3">
					<Button href="/projects">My projects</Button>
					<Button href="/contact" variant="outline">Contact me</Button>
				</div>
			</div>

			<CubeNet />
		</section>
	);
}
