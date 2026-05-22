type Props = {
  children: React.ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: Props) {
  return (
    <div
      className={`rounded-lg border border-border bg-transparent p-6 transition-colors duration-200 hover:bg-bg-elev ${className}`}
    >
      {children}
    </div>
  );
}
