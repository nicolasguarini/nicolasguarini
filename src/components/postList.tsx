import Link from 'next/link';
import type { Post } from '@/src/lib/content';
import { calculateReadingTime, formatDate } from '@/src/lib/utils';

export default function PostList({ posts }: { posts: Post[] }) {
	return (
		<ul className="border-t border-current">
			{posts.map((post) => (
				<li key={post.slug} className="border-b border-current/25">
					<Link href={`/blog/${post.slug}`} className="group grid gap-x-10 gap-y-3 py-8 lg:grid-cols-[11rem_1fr_1fr] lg:py-10">
						<p className="opacity-85 lg:pt-1">
							{formatDate(post.publishedAt)}
							<span className="lg:block"><span className="lg:hidden">, </span>{calculateReadingTime(post.contentLength)} min read</span>
						</p>
						<h3 className="text-item group-hover:underline">{post.title}</h3>
						<p className="max-w-[62ch] leading-relaxed">{post.excerpt}</p>
					</Link>
				</li>
			))}
		</ul>
	);
}
