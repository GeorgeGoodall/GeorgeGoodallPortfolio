import { Sidebar } from "@/components/sidebar/Sidebar";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Writing } from "@/components/sections/Writing";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { getLatestPosts } from "@/lib/blog";

export default function Home() {
  const latestPosts = getLatestPosts(3);

  return (
    <main className="mx-auto max-w-screen-xl px-6 lg:px-12 lg:grid lg:grid-cols-[5fr_7fr] lg:gap-16">
      <Sidebar hasPosts={latestPosts.length > 0} />
      <div className="space-y-24 lg:py-24">
        <About />
        <Services />
        <Experience />
        <Projects />
        <Writing posts={latestPosts} />
        <Testimonials />
        <Contact />
      </div>
    </main>
  );
}
