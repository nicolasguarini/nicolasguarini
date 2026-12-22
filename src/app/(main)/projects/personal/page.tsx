import ProjectList from "@/src/components/projectList";
import { getProjects } from "@/src/lib/content";
import { Metadata } from "next";
import PageHeader from "@/src/components/layout/pageHeader";

export const metadata: Metadata = {
	alternates: { canonical: "/projects/personal" },
    title: "Personal Projects",
    description: "My portfolio of personal projects, showcasing my skills, creativity, and passion for technology. From innovative solutions to experimental ideas, see what I've been building.",

    openGraph: {
        title: "Personal Projects",
        description: "My portfolio of personal projects, showcasing my skills, creativity, and passion for technology. From innovative solutions to experimental ideas, see what I've been building.",
    }
}

export default async function Page() {
    const personalProjects = getProjects("personal", 50);
    
	return (
		<>
			<PageHeader
				path="/projects/personal"
				title="Personal Projects"
				breadcrumbs={[{ label: "Projects", href: "/projects" }, { label: "Personal" }]}
			/>

			<div className="wrap py-16 lg:py-24">
				<ProjectList projects={personalProjects} />
			</div>
		</>
	);
}