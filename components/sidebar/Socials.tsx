import { PROFILE } from "@/content/profile";

export function Socials() {
  return (
    <ul className="flex items-center gap-5 text-text-muted">
      <li>
        <a
          href={PROFILE.socials.github}
          target="_blank"
          rel="noreferrer"
          className="hover:text-accent transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded"
          aria-label="GitHub"
        >
          GitHub
        </a>
      </li>
      <li>
        <a
          href={PROFILE.socials.linkedin}
          target="_blank"
          rel="noreferrer"
          className="hover:text-accent transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded"
          aria-label="LinkedIn"
        >
          LinkedIn
        </a>
      </li>
      <li>
        <a
          href={`mailto:${PROFILE.email}`}
          className="hover:text-accent transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded"
          aria-label="Email"
        >
          Email
        </a>
      </li>
    </ul>
  );
}
