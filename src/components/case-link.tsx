export function CaseLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex w-fit items-center gap-4 rounded-full border border-border px-6 py-3 text-sm leading-none text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
    >
      <span>{children}</span>
      <span className="text-muted transition-colors group-hover:text-background">↗</span>
    </a>
  );
}
