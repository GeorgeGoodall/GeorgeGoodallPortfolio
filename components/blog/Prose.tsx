type Props = {
  html: string;
  className?: string;
};

export function Prose({ html, className }: Props) {
  return (
    <div
      className={className ? `prose max-w-none ${className}` : "prose max-w-none"}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
