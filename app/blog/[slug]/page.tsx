import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getAllSlugs, getPostBySlug, formatPostDate } from "@/lib/blog";
import { Tag } from "@/components/ui/Tag";
import { Prose } from "@/components/blog/Prose";
import { PlaceholderCover } from "@/components/blog/PlaceholderCover";
import { ArticleCTA } from "@/components/blog/ArticleCTA";

export const dynamicParams = false;

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post not found" };

  return {
    title: `${post.title} — George Goodall`,
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      ...(post.cover
        ? { images: [{ url: post.cover, alt: post.coverAlt ?? post.title }] }
        : {}),
    },
  };
}

export default async function BlogPostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article>
      <Link
        href="/blog"
        className="font-mono text-xs uppercase tracking-widest text-text-muted transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded"
      >
        <span aria-hidden="true">← </span>All writing
      </Link>

      <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-lg border border-border">
        {post.cover ? (
          <Image
            src={post.cover}
            alt={post.coverAlt ?? post.title}
            fill
            sizes="(max-width: 768px) 100vw, 672px"
            className="object-cover"
            priority
          />
        ) : (
          <PlaceholderCover />
        )}
      </div>

      <header className="mt-8">
        <h1 className="font-serif text-4xl text-text">{post.title}</h1>
        <p className="mt-3 font-mono text-xs uppercase tracking-widest text-text-muted">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          {" · "}
          {post.readingTime} min read
        </p>
        {post.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        )}
      </header>

      <Prose html={post.html} className="mt-8" />

      <hr aria-hidden="true" className="mt-12 border-border" />
      <ArticleCTA />
    </article>
  );
}
