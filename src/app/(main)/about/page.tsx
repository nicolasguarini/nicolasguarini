import Image from "next/image";
import type { Metadata } from "next";
import PageHeader from "@/src/components/layout/pageHeader";
import PostList from "@/src/components/postList";
import SectionHead from "@/src/components/sectionHead";
import Timeline, { type Entry } from "@/src/components/timeline";
import { getPosts } from "@/src/lib/content";

const ABOUT_DESCRIPTION =
	"Software Engineer at Elmec Informatica with an MSc in Computer Science. My work experience, academic career, and what I do outside of code.";

export const metadata: Metadata = {
	title: "About Me",
	description: ABOUT_DESCRIPTION,
	alternates: { canonical: "/about" },
	openGraph: {
		title: "About Me",
		description: ABOUT_DESCRIPTION,
		url: "/about",
	},
	twitter: {
		title: "About Me",
		description: ABOUT_DESCRIPTION,
	},
}

const WORK: Entry[] = [
  {
    title: "Software Engineer",
    place: "Elmec Informatica, Varese, Italy",
    period: "Oct 2025 - Current",
    body: (
      <>
        <p>
          I maintain, develop, and optimize enterprise applications built mainly with Django and Go,
          deployed on a microservices architecture based on Kubernetes and Docker. As part of the
          Innovation team, I also engage in R&amp;D activities to modernize legacy systems and introduce
          new technologies into existing processes.
        </p>
        <p>
          Since February 2026, I&apos;ve been part of the DevOps subgroup, where I maintain and develop
          CI/CD pipelines, perform troubleshooting, and provide training to colleagues on DevOps
          practices and implementations.
        </p>
        <p>
          <b>Technologies</b>: Django REST Framework, Go, Kubernetes, Vue.js, PostgreSQL, RabbitMQ,
          Redis, Ansible, Grafana, Prometheus.
        </p>
      </>
    ),
  },
  {
    title: "Software Engineer Internship",
    place: "Elmec Informatica, Varese, Italy",
    period: "Apr 2025 - Oct 2025",
    body: (
      <>
        <p>
          Design and development of a modular and scalable system for managing customer Service
          Requests (SR). The system includes a customizable SR catalog per client, structured ticket
          generation, and integration with an automation engine for handling repeatable tasks via
          preconfigured scripts.
        </p>
        <p>
          <b>Tech stack</b>: Django REST Framework, Vue.js, PostgreSQL, Docker, Kubernetes, Redis,
          RabbitMQ, Ansible.
        </p>
      </>
    ),
  },
  {
    title: "Full-Stack Developer and Designer",
    place: "Freelance, Italy",
    period: "2019 - 2025",
    body: (
      <>
        <p>
          Creation and redesign of web solutions for small companies and freelancers, from design and
          content planning to development using modern approaches, and occasionally handling conception
          / creation of advertisement campaigns.
        </p>
        <p>
          I&apos;ve developed 15+ projects that have helped my clients increase their revenue and have a
          better online presence, generating thousands of visits and dozens of contacts every month.
        </p>
      </>
    ),
  },
  {
    title: "Didactic Tutor / Private Teacher",
    place: "University of Insubria / Freelance, Italy",
    period: "2022 - 2024",
    body: (
      <p>
        University tutor in 2023 for the Programming, Computer Architecture, and Data Science courses.
        I conducted lectures for 35+ students, many of whom I continued to tutor privately, yielding
        excellent results.
      </p>
    ),
  },
];

const EDUCATION: Entry[] = [
  {
    title: "Master's Degree in Computer Science",
    place: "University of Milano-Bicocca, Italy",
    period: "2023 - Feb 2026",
    body: (
      <>
        <p><b>Final degree mark</b>: 110/110 with honours (GPA 4.0/4.0).</p>
        <p>
          <b>Experimental thesis</b>: Innovative Management of Service Requests: From a Distributed
          Monolith to a Large-Scale Microservices Architecture, with RAG-Enhanced Recommendation System.
        </p>
        <p>
          <b>Main courses</b>: Theory of computation, Virtual and Augmented Reality, Scientific Computing
          Methods, Telecommunications Systems and Services, Data Architectures.
        </p>
      </>
    ),
  },
  {
    title: "Erasmus+ Exchange Program",
    place: "Stockholm University, Sweden",
    period: "2024 - 2025, one semester",
    body: (
      <p>
        <b>Main courses</b>: Digital Forensics, Knowledge Management in Computer and Systems Sciences,
        Quantum Programming, Research Topics in Data Science.
      </p>
    ),
  },
  {
    title: "Bachelor's Degree in Computer Science",
    place: "University of Insubria, Italy",
    period: "2020 - 2023",
    body: (
      <>
        <p><b>Final degree mark</b>: 107/110 (GPA 3.9/4.0).</p>
        <p>
          <b>Experimental thesis</b>: &quot;Blockchain and decentralized file storage for reliable tracking
          of autovehicles lifecycle.&quot;
        </p>
        <p><b>Recognitions</b>: Scholarship for merit in Academic Year 2021-22 and 2022-23.</p>
        <p>
          <b>Main courses</b>: Big Data, Algorithms and Data Structures, Computer Architecture, Operating
          Systems, Statistics, Programming for Mobile Devices, Software Design, Concurrent and
          Distributed Programming.
        </p>
      </>
    ),
  },
];

export default function About() {
  return (
    <>
      <PageHeader title="About" breadcrumbs={[{ label: "About" }]} />

      <div className="wrap grid items-start gap-x-12 gap-y-8 pb-10 lg:grid-cols-[1fr_2.4fr] lg:pb-16">
        <Image
          src="/assets/nicolas-guarini.jpg"
          alt="Nicolas Guarini"
          width={1280}
          height={1600}
          priority
          sizes="(max-width: 1024px) 80vw, 28vw"
          className="aspect-[4/5] w-4/5 sm:w-3/5 rounded-lg object-cover lg:w-full"
        />
        <div className="flex max-w-[62ch] flex-col gap-6 text-[clamp(1.25rem,1.7vw,1.5rem)] leading-normal">
          <p>
            I&apos;m a software engineer at Elmec Informatica, in the Innovation team and the DevOps
            subgroup. I studied Computer Science at the University of Insubria and then at
            Milano-Bicocca, with a semester at Stockholm University in between. Before that I spent six
            years building websites and apps for small businesses as a freelancer, and I tutored
            programming and data analysis at university.
          </p>
          <p>
            In my free time, I love creating and playing music. I&apos;m extremely passionate about
            aviation and flight simulation, and about chess and strategy games in general. I&apos;ve also
            won a few Rubik&apos;s cube speedsolving competitions, averaging about 13 seconds of
            resolution time.
          </p>
        </div>
      </div>

      <Timeline title="Work" entries={WORK} />
      <Timeline title="Education" entries={EDUCATION} />

      <section className="bg-blue text-white">
        <div className="wrap py-20 lg:py-28">
          <SectionHead title="Latest posts" href="/blog" link="All posts" />
          <PostList posts={getPosts(4)} />
        </div>
      </section>
    </>
  );
}
