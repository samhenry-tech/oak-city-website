import type { ReactNode } from "react";
import { eyebrow, script } from "../ui";
import { usePageTitle } from "../usePageTitle";
import { Container } from "./Container";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  lede: string;
  children?: ReactNode;
  /** Render without the page rail, for openings that sit inside a designed first screen. */
  bare?: boolean;
  className?: string;
};

export function PageIntro({
  eyebrow: kicker,
  title,
  lede,
  children,
  bare = false,
  className = "",
}: PageIntroProps) {
  usePageTitle(title);

  const inner = (
    <>
      <p className={eyebrow}>{kicker}</p>
      <h1 className={`${script} mt-3 text-[clamp(3.2rem,6.5vw,5.5rem)]`}>{title}</h1>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft md:text-xl">{lede}</p>
      {children}
    </>
  );

  if (bare) return <header className={className}>{inner}</header>;

  return (
    <Container as="header" className={className || "pt-16 pb-10 md:pt-24 md:pb-14"}>
      {inner}
    </Container>
  );
}
