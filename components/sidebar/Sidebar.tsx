import Image from "next/image";
import { PROFILE } from "@/content/profile";
import { Nav } from "./Nav";
import { Socials } from "./Socials";

export function Sidebar({ hasPosts }: { hasPosts: boolean }) {
  return (
    <aside className="lg:sticky lg:top-0 lg:h-screen lg:max-h-screen lg:py-24 flex flex-col justify-between py-12">
      <div>
        <div className="flex items-center gap-5">
          <div className="relative w-20 h-20 shrink-0 rounded-full overflow-hidden">
            <Image
              src="/images/profilePic.jpeg"
              alt={PROFILE.name}
              fill
              sizes="80px"
              priority
              className="object-cover"
            />
          </div>
          <h1 className="font-serif text-text leading-[0.95] text-[clamp(2rem,5vw,3.5rem)]">
            {PROFILE.name}
          </h1>
        </div>
        <p className="mt-5 text-lg text-text max-w-md">{PROFILE.tagline}</p>
        <p className="mt-3 text-sm text-text-muted max-w-md">{PROFILE.status}</p>

        <div className="hidden lg:block">
          <Nav hasPosts={hasPosts} />
        </div>
      </div>

      <div className="mt-12 lg:mt-0">
        <Socials />
      </div>
    </aside>
  );
}
