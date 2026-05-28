import React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ABOUT } from "@/content/about";

function highlight(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let lastIndex = 0;
  let match;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index));
    if (match[1]) {
      parts.push(<span key={match.index} className="text-text">{match[1]}</span>);
    } else {
      parts.push(
        <a key={match.index} href={match[3]} target="_blank" rel="noopener noreferrer" className="text-text underline decoration-text-muted underline-offset-2 hover:text-accent transition-colors">
          {match[2]}
        </a>
      );
    }
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts;
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24">
      <SectionHeader id="about-title" label="About" title="What I do" />
      <div className="space-y-5 text-text-muted leading-relaxed max-w-2xl">
        {ABOUT.map((para, i) => (
          <p key={i}>{highlight(para)}</p>
        ))}
      </div>
    </section>
  );
}
