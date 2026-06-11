import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import { PostListItem } from "@/components/blog/PostListItem";

export const metadata: Metadata = {
  title: "Writing — George Goodall",
  description:
    "Notes on building AI-powered products, full-stack engineering, and the projects George is working on.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <main>
      <section aria-labelledby="writing-heading">
        <header className="mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            <span aria-hidden="true">— </span>Writing
          </p>
          <h1 id="writing-heading" className="mt-2 font-serif text-4xl text-text">All writing</h1>
        </header>

        {posts.length === 0 ? (
          <p className="text-text-muted">No posts yet. Check back soon.</p>
        ) : (
          <div className="space-y-2">
            {posts.map((post) => (
              <PostListItem key={post.slug} post={post} showCover />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
