import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PostListItem } from "@/components/blog/PostListItem";
import type { PostMeta } from "@/lib/blog";

type Props = {
  posts: PostMeta[];
};

export function Writing({ posts }: Props) {
  if (posts.length === 0) return null;

  return (
    <section id="writing" aria-labelledby="writing-title" className="scroll-mt-24">
      <SectionHeader id="writing-title" label="Writing" title="Latest writing" />
      <div className="space-y-2">
        {posts.map((post) => (
          <PostListItem key={post.slug} post={post} />
        ))}
      </div>
      <Link
        href="/blog"
        className="group mt-6 inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-text-muted transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded"
      >
        View all posts
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
          →
        </span>
      </Link>
    </section>
  );
}
