import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";

const POSTS_DIR = path.join(process.cwd(), "content/blog");
const WORDS_PER_MINUTE = 200;

export type PostMeta = {
  slug: string;
  title: string;
  date: string; // ISO YYYY-MM-DD
  summary: string;
  tags: string[];
  cover?: string;
  coverAlt?: string;
  readingTime: number; // whole minutes, min 1
};

export type Post = PostMeta & { html: string };

type InternalPost = PostMeta & { draft: boolean; body: string };

function listMarkdownFiles(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md"));
}

function normalizeDate(value: unknown, file: string): string {
  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }
  throw new Error(
    `Blog post "${file}": "date" is required and must be an ISO date (YYYY-MM-DD). Got: ${String(value)}`
  );
}

function readingTimeMinutes(body: string): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

function parsePost(file: string): InternalPost {
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const { data, content } = matter(raw);

  if (typeof data.title !== "string" || data.title.trim() === "") {
    throw new Error(`Blog post "${file}": "title" is required and must be a non-empty string.`);
  }
  if (typeof data.summary !== "string" || data.summary.trim() === "") {
    throw new Error(`Blog post "${file}": "summary" is required and must be a non-empty string.`);
  }
  const date = normalizeDate(data.date, file);

  if (data.cover !== undefined && (typeof data.cover !== "string" || data.cover.trim() === "")) {
    throw new Error(`Blog post "${file}": "cover" must be a non-empty string path.`);
  }
  if (data.cover && (typeof data.coverAlt !== "string" || data.coverAlt.trim() === "")) {
    throw new Error(`Blog post "${file}": "coverAlt" is required when "cover" is set.`);
  }

  const tags = Array.isArray(data.tags) ? data.tags.map((t) => String(t)) : [];

  return {
    slug: file.replace(/\.md$/, ""),
    title: data.title,
    date,
    summary: data.summary,
    tags,
    cover: typeof data.cover === "string" ? data.cover : undefined,
    coverAlt: typeof data.coverAlt === "string" ? data.coverAlt : undefined,
    readingTime: readingTimeMinutes(content),
    draft: data.draft === true,
    body: content,
  };
}

function toMeta(p: InternalPost): PostMeta {
  return {
    slug: p.slug,
    title: p.title,
    date: p.date,
    summary: p.summary,
    tags: p.tags,
    cover: p.cover,
    coverAlt: p.coverAlt,
    readingTime: p.readingTime,
  };
}

export function getAllPosts(): PostMeta[] {
  return listMarkdownFiles()
    .map((file) => parsePost(file))
    .filter((p) => !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug < b.slug ? -1 : 1))
    .map(toMeta);
}

export function getLatestPosts(n: number): PostMeta[] {
  return getAllPosts().slice(0, n);
}

export function getAllSlugs(): string[] {
  return getAllPosts().map((p) => p.slug);
}

async function renderMarkdown(body: string): Promise<string> {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeStringify)
    .process(body);
  return String(file);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const file = `${slug}.md`;
  if (!fs.existsSync(path.join(POSTS_DIR, file))) return null;
  const post = parsePost(file);
  if (post.draft) return null;
  const html = await renderMarkdown(post.body);
  return { ...toMeta(post), html };
}

export function formatPostDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${iso}T00:00:00`));
}
