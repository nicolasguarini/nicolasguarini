import ClientGrid from "@/src/components/clientGrid";
import ProjectList from "@/src/components/projectList";
import SectionHead from "@/src/components/sectionHead";
import { getProjects } from "@/src/lib/content";
import { Metadata } from "next";
import PageHeader from "@/src/components/layout/pageHeader";

export const metadata: Metadata = {
	alternates: { canonical: "/projects" },
	title: "Projects",
	description: "Explore my latest work, featuring both personal projects and client collaborations. You can dive deeper into each category and discover more.",

	openGraph: {
		title: "Projects",
		description: "Explore my latest work, featuring both personal projects and client collaborations. You can dive deeper into each category and discover more.",
	},
}

export default async function Projects() {
    return (
        <>
            <PageHeader
                path="/projects"
                title="Projects"
                breadcrumbs={[{ label: "Projects" }]}
                intro="Explore my latest work, featuring both personal projects and client collaborations. You can dive deeper into each category and discover more."
            />

            <section className="wrap py-20 lg:py-28">
                <SectionHead title="Personal" href="/projects/personal" link="All personal projects" />
                <ProjectList projects={getProjects("personal", 4)} />
            </section>

            <section className="wrap pb-20 lg:pb-28">
                <SectionHead title="For clients" href="/projects/client" link="All client projects" />
                <ClientGrid projects={getProjects("client", 4)} />
            </section>
        </>
    );
}
