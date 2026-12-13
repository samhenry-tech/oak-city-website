import { ArrowLink } from "../ArrowLink";
import { eyebrow } from "../../ui";

export function HomePageCard({
  id,
  className = "",
  tone,
  title,
  link,
  children,
}: {
  id?: string;
  className?: string;
  tone: "light" | "dark";
  title: string;
  link: string;
  children: React.ReactNode;
}) {
  const dark = tone === "dark";

  return (
    <article
      id={id}
      data-tone={tone}
      className={`group flex h-full min-h-0 max-w-[30rem] w-full flex-col overflow-hidden p-4 md:p-5 text-[0.95rem] leading-snug text-ink-soft data-[tone=dark]:text-white/85 ${
        dark
          ? "scroll-mt-[calc(var(--header-h)+0.75rem)] bg-ink text-white"
          : "bg-paper text-ink ring-1 ring-ink/10"
      } ${className}`}
    >
      <div className="mb-3 flex shrink-0 items-start justify-between gap-3">
        <p className={`${eyebrow} ${dark ? "text-oak-light" : ""}`}>{title}</p>
        <ArrowLink to={link} tone={dark ? "light" : "oak"} className="shrink-0">
          More info
        </ArrowLink>
      </div>
      {children}
    </article>
  );
}
