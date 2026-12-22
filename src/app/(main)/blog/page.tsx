import PostList from "@/src/components/postList";
import { getPosts } from "@/src/lib/content";
import { Metadata } from "next";
import PageHeader from "@/src/components/layout/pageHeader";

export const metadata: Metadata = {
	alternates: { canonical: "/blog" },
	title: "Blog",
	description: "Thoughts, experiences, and insights on software engineering, tech adventures, and the tools I use. Join me on my journey through the ever-evolving tech world.",
	openGraph: {
		title: "Blog",
		description: "Thoughts, experiences, and insights on software engineering, tech adventures, and the tools I use. Join me on my journey through the ever-evolving tech world.",
	},
}

export default async function Page() {
    return (
        <>
            <PageHeader
                path="/blog"
                title="Blog"
                breadcrumbs={[{ label: "Blog" }]}
                intro="Thoughts, experiences, and insights on software engineering, tech adventures, and the tools I use. Join me on my journey through the ever-evolving tech world."
            />
            <div className="wrap py-16 lg:py-24">
                <PostList posts={getPosts()} />
            </div>
        </>
    );
}
