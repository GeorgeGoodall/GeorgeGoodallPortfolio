import Link from "next/link";
import { PROFILE } from "@/content/profile";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-2xl px-6 py-12 lg:py-20">
      <header className="mb-12">
        <Link
          href="/"
          className="font-serif text-xl text-text transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded"
        >
          {PROFILE.name}
        </Link>
      </header>
      {children}
    </div>
  );
}
