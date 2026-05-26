import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { PROFILE } from "@/content/profile";

export function Socials() {
  return (
    <ul className="flex items-center gap-5 text-text-muted">
      <li>
        <a
          href={PROFILE.socials.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center hover:text-accent hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded"
          aria-label="GitHub"
        >
          <FaGithub className="w-5 h-5" />
        </a>
      </li>
      <li>
        <a
          href={PROFILE.socials.linkedin}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center hover:text-accent hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded"
          aria-label="LinkedIn"
        >
          <FaLinkedin className="w-5 h-5" />
        </a>
      </li>
      <li>
        <a
          href={`mailto:${PROFILE.email}`}
          rel="noreferrer"
          className="inline-flex items-center hover:text-accent hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded"
          aria-label="Email"
        >
          <MdEmail className="w-5 h-5" />
        </a>
      </li>
    </ul>
  );
}
