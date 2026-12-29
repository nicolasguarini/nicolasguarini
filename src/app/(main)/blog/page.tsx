import { socialMeta } from '@/src/lib/seo';
import PostList from "@/src/components/postList";
import { getPosts } from "@/src/lib/content";
import { Metadata } from "next";
import PageHeader from "@/src/components/layout/pageHeader";

const DESCRIPTION = "Thoughts, experiences, and insights on software engineering, tech adventures, and the tools I use. Join me on my journey through the ever-evolving tech world.";

export const metadata: Metadata = {
	alternates: { canonical: "/blog" },
	title: "Blog",
	description: DESCRIPTION,
	...socialMeta('/blog', 'Blog', DESCRIPTION),
}

export default async function Page() {
    return (
        <>
            <PageHeader
                title="Blog"
                breadcrumbs={[{ label: "Blog" }]}
                intro="Thoughts, experiences, and insights on software engineering, tech adventures, and the tools I use. Join me on my journey through the ever-evolving tech world."
            />
            <div className="wrap pb-20 lg:pb-28">
                <PostList posts={getPosts()} />
            </div>
        </>
    );
}
