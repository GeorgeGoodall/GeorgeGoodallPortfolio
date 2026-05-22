import { Sidebar } from "@/components/sidebar/Sidebar";
import { About } from "@/components/sections/About";

export default function Home() {
  return (
    <main className="mx-auto max-w-screen-xl px-6 lg:px-12 lg:grid lg:grid-cols-[5fr_7fr] lg:gap-16">
      <Sidebar />
      <div className="space-y-32 py-24">
        {/* Placeholder anchors so scroll-spy has something to track */}
        <About />
        <section id="services" className="min-h-screen">Services placeholder</section>
        <section id="experience" className="min-h-screen">Experience placeholder</section>
        <section id="projects" className="min-h-screen">Projects placeholder</section>
        <section id="testimonials" className="min-h-screen">Testimonials placeholder</section>
        <section id="contact" className="min-h-screen">Contact placeholder</section>
      </div>
    </main>
  );
}
