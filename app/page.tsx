import { Sidebar } from "@/components/sidebar/Sidebar";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";

export default function Home() {
  return (
    <main className="mx-auto max-w-screen-xl px-6 lg:px-12 lg:grid lg:grid-cols-[5fr_7fr] lg:gap-16">
      <Sidebar />
      <div className="space-y-32 py-24">
        {/* Placeholder anchors so scroll-spy has something to track */}
        <About />
        <Services />
        <Experience />
        <Projects />
        <section id="testimonials" className="min-h-screen">Testimonials placeholder</section>
        <section id="contact" className="min-h-screen">Contact placeholder</section>
      </div>
    </main>
  );
}
