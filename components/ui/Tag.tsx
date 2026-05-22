type Props = {
  children: React.ReactNode;
};

export function Tag({ children }: Props) {
  return (
    <span className="inline-flex items-center font-mono text-xs px-2.5 py-1 rounded-full bg-bg-elev text-text-muted border border-border">
      {children}
    </span>
  );
}
