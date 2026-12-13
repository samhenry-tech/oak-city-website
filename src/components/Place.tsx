export function Place({ name, location, href }: { name: string; location: string; href: string }) {
  return (
    <address className="mt-1 text-[0.95rem] leading-snug not-italic">
      <a
        className="text-ink-soft underline decoration-1 underline-offset-[0.16em] hover:decoration-2 group-data-[tone=dark]:text-white/85"
        href={href}
        target="_blank"
        rel="noreferrer"
      >
        <strong className="font-bold text-ink group-data-[tone=dark]:text-white">{name}</strong>
        <br />
        {location}
      </a>
    </address>
  );
}
