import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { SERVICES } from "@/content/services";

export function Services() {
  if (!SERVICES.length) return null;
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-24">
      <SectionHeader id="services-title" label="Services" title="How I can help" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SERVICES.map((service) => (
          <Card key={service.title}>
            <h3 className="font-serif text-xl text-text">{service.title}</h3>
            <p className="mt-3 text-sm text-text-muted leading-relaxed">{service.body}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
