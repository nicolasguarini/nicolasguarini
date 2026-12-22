import CopyLink from "@/src/components/copyLink";
import PageHeader from "@/src/components/layout/pageHeader";
import { getPost, getPosts } from "@/src/lib/content";
import { calculateReadingTime, formatDate } from "@/src/lib/utils";
import Markdown from "@/src/components/markdown";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/src/components/jsonLd";
import { baseUrl } from "@/src/lib/env";
import { blogPostingSchema } from "@/src/lib/seo";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const post = getPost(slug);

    if (!post) return {};

    const ogImage = post.featuredImage
        ? post.featuredImage
        : undefined;

    return {
        title: post.title,
        description: post.excerpt,
        alternates: { canonical: `/blog/${slug}` },

        openGraph: {
            type: "article",
            title: post.title,
            description: post.excerpt,
            url: `/blog/${slug}`,
            publishedTime: post.publishedAt,
            ...(ogImage ? { images: [{ url: ogImage, width: 1200, height: 630 }] } : {}),
        },
        twitter: {
            card: "summary_large_image",
            title: post.title,
            description: post.excerpt,
            ...(ogImage ? { images: [ogImage] } : {}),
        },
    }
}

export async function generateStaticParams() {
    return getPosts().map(({ slug }) => ({ slug }));
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    const post = getPost(slug);

    if (!post) {
        notFound();
    }

    const postSchema = blogPostingSchema({
        title: post.title,
        description: post.excerpt,
        slug,
        publishedAt: post.publishedAt,
        imageUrl: post.featuredImage ? `${baseUrl}${post.featuredImage}` : undefined,
        categories: post.categories,
    });

    const url = encodeURIComponent(`${baseUrl}/blog/${slug}`);
    const text = encodeURIComponent(post.title);
    const share = [
        ["WhatsApp", `https://wa.me/?text=${text}%20${url}`],
        ["X", `https://x.com/intent/post?text=${text}&url=${url}`],
        ["Telegram", `https://t.me/share/url?url=${url}&text=${text}`],
    ];

    return (
        <article>
            <JsonLd id="blogposting-jsonld" data={postSchema} />
            <PageHeader
                path={`/blog/${slug}`}
                title={post.title}
                compact
                breadcrumbs={[{ label: "Blog", href: "/blog" }, { label: post.title }]}
            >
                <p className="text-lg font-medium">
                    <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>, {calculateReadingTime(post.contentLength)} min read
                </p>
            </PageHeader>

            <div className="wrap grid gap-x-12 gap-y-14 py-16 lg:grid-cols-[1fr_2.8fr] lg:py-24">
                <div className="prose prose-lg min-w-0 max-w-[68ch] lg:order-2">
                    <Markdown>{post.content}</Markdown>
                </div>
                <aside aria-label="Share" className="self-start lg:sticky lg:top-10">
                    <p className="border-t-2 border-ink pt-3 font-semibold">Share this post</p>
                    <ul className="mt-2">
                        {share.map(([label, href]) => (
                            <li key={label}>
                                <a href={href} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 hover:underline">{label}</a>
                            </li>
                        ))}
                        <li><CopyLink url={`${baseUrl}/blog/${slug}`} /></li>
                    </ul>
                </aside>
            </div>
        </article>
    );
}
