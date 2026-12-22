import Link from 'next/link';
import type { Post } from '@/src/lib/content';
import { calculateReadingTime, formatDate } from '@/src/lib/utils';

/** Elenco di articoli. Il bordo segue il testo, quindi funziona su qualsiasi fondo. */
export default function PostList({ posts }: { posts: Post[] }) {
	return (
		<ul className="border-t-2 border-current">
			{posts.map((post) => (
				<li key={post.slug} className="border-b border-current/25">
					<Link
						href={`/blog/${post.slug}`}
						className="group grid gap-x-12 gap-y-3 py-7 lg:grid-cols-[1.2fr_1fr] lg:py-9"
					>
						<h3 className="text-[clamp(1.75rem,3.2vw,2.875rem)] group-hover:underline">{post.title}</h3>
						<div className="flex max-w-[62ch] flex-col gap-3">
							<p className="leading-normal">{post.excerpt}</p>
							<p className="font-medium">
								{formatDate(post.publishedAt)}, {calculateReadingTime(post.contentLength)} min read
							</p>
						</div>
					</Link>
				</li>
			))}
		</ul>
	);
}
