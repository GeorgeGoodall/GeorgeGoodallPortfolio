import Link from "next/link";

export function ArticleCTA() {
  return (
    <aside
      aria-label="Work with George"
      className="mt-6 border-l-2 border-accent pl-4"
    >
      <p className="font-serif text-xl text-text">
        Enjoyed this? I&apos;m available for select freelance work.
      </p>
      <p className="mt-2 text-sm leading-relaxed text-text-muted">
        If you&apos;re building something with AI, full-stack, or need a senior
        engineer to take ownership, get in touch.
      </p>
      <Link
        href="/#contact"
        className="group mt-4 inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-accent transition-colors hover:text-text-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded"
      >
        Let&apos;s talk
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
          →
        </span>
      </Link>
    </aside>
  );
}
