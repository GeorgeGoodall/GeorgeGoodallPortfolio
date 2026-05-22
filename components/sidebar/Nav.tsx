"use client";

import { useScrollSpy } from "@/lib/scroll-spy";

const ITEMS: { id: string; label: string }[] = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const active = useScrollSpy(ITEMS.map((i) => i.id));

  return (
    <nav aria-label="Section navigation" className="mt-12">
      <ul className="space-y-3">
        {ITEMS.map((item) => {
          const isActive = active === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`group flex items-center gap-3 font-mono text-sm uppercase tracking-widest transition-colors rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent ${
                  isActive ? "text-accent" : "text-text-muted hover:text-text"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-px transition-all duration-200 ${
                    isActive
                      ? "w-12 bg-accent"
                      : "w-6 bg-text-muted group-hover:w-10 group-hover:bg-text"
                  }`}
                />
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
