import Link from "next/link";
import Image from "next/image";
import { Tag } from "@/components/ui/Tag";
import { formatPostDate, type PostMeta } from "@/lib/blog";
import { PlaceholderCover } from "@/components/blog/PlaceholderCover";

type Props = {
  post: PostMeta;
  showCover?: boolean;
};

export function PostListItem({ post, showCover = false }: Props) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group -mx-4 block rounded-lg border border-transparent p-4 transition-colors hover:border-border hover:bg-bg-elev focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
    >
      <article className="flex flex-col gap-4 sm:flex-row sm:items-start">
        {showCover && (
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md border border-border sm:w-40 sm:shrink-0">
            {post.cover ? (
              <Image
                src={post.cover}
                alt={post.coverAlt ?? ""}
                fill
                sizes="(max-width: 640px) 100vw, 160px"
                className="object-cover"
              />
            ) : (
              <PlaceholderCover />
            )}
          </div>
        )}
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            {" · "}
            {post.readingTime} min read
          </p>
          <h3 className="mt-2 font-serif text-xl text-text transition-colors group-hover:text-accent">
            {post.title}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-text-muted">{post.summary}</p>
          {post.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}
