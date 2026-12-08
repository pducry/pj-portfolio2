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
      className="group mx-auto flex w-[var(--frame)] items-center justify-between rounded-[14px] border border-border px-5 py-4 text-sm text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
    >
      <span>{children}</span>
      <span className="text-muted transition-colors group-hover:text-background">↗</span>
    </a>
  );
}
