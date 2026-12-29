import { socialMeta } from '@/src/lib/seo';
import ProjectGrid from "@/src/components/projectGrid";
import { getProjects } from "@/src/lib/content";
import { Metadata } from "next";
import PageHeader from "@/src/components/layout/pageHeader";

const DESCRIPTION = "A look at the projects I've developed for clients, focusing on web solutions for small businesses and professionals. See the work I've done to help meet their unique needs.";

export const metadata: Metadata = {
	alternates: { canonical: "/projects/client" },
    title: "Client Projects",
	description: DESCRIPTION,

	...socialMeta('/projects/client', 'Client projects', DESCRIPTION),
}

export default async function Page() {
    const clientProjects = getProjects("client", 50);
    
	return (
		<>
			<PageHeader
				title="Client Projects"
				breadcrumbs={[{ label: "Projects", href: "/projects" }, { label: "Clients" }]}
			/>

			<div className="wrap pb-20 lg:pb-28">
				<ProjectGrid projects={clientProjects} />
			</div>
		</>
	);
}