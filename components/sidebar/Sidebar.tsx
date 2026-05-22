import { PROFILE } from "@/content/profile";
import { Nav } from "./Nav";
import { Socials } from "./Socials";

export function Sidebar() {
  return (
    <aside className="lg:sticky lg:top-0 lg:h-screen lg:max-h-screen lg:py-24 flex flex-col justify-between py-12">
      <div>
        <h1 className="font-serif text-text leading-[0.95] text-[clamp(3.5rem,8vw,5.5rem)]">
          {PROFILE.name}
        </h1>
        <p className="mt-5 text-lg text-text max-w-md">{PROFILE.tagline}</p>
        <p className="mt-3 text-sm text-text-muted max-w-md">{PROFILE.status}</p>

        <div className="hidden lg:block">
          <Nav />
        </div>
      </div>

      <div className="mt-12 lg:mt-0">
        <Socials />
      </div>
    </aside>
  );
}
