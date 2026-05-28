"use client";

import { useScrollSpy } from "@/lib/scroll-spy";
import { SERVICES } from "@/content/services";
import { EXPERIENCE } from "@/content/experience";
import { PROJECTS } from "@/content/projects";
import { TESTIMONIALS } from "@/content/testimonials";

const ALL_ITEMS: { id: string; label: string; visible?: boolean }[] = [
  { id: "about", label: "About" },
  { id: "services", label: "Services", visible: SERVICES.length > 0 },
  { id: "experience", label: "Experience", visible: EXPERIENCE.length > 0 },
  { id: "projects", label: "Projects", visible: PROJECTS.length > 0 },
  { id: "testimonials", label: "Testimonials", visible: TESTIMONIALS.length > 0 },
  { id: "contact", label: "Contact" },
];

const ITEMS = ALL_ITEMS.filter((i) => i.visible !== false);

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
