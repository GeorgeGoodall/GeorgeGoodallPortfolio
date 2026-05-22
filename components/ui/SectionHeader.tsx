type Props = {
  label: string;
  title: string;
  id: string;
};

export function SectionHeader({ label, title, id }: Props) {
  return (
    <header className="mb-8">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">
        <span aria-hidden="true">— </span>
        {label}
      </p>
      <h2 id={id} className="font-serif text-3xl md:text-4xl text-text mt-2">
        {title}
      </h2>
    </header>
  );
}
