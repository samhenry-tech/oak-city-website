import type { ReactNode } from "react";
import { LuArrowUpRight } from "react-icons/lu";
import { Link } from "react-router-dom";

type ArrowLinkProps = {
  children: ReactNode;
  className?: string;
  tone?: "oak" | "light";
} & ({ to: string; href?: undefined } | { href: string; to?: undefined });

const tones = {
  oak: "text-oak-deep hover:text-rose-deep",
  light: "text-oak-light hover:text-white",
};

export function ArrowLink({ children, className = "", tone = "oak", ...target }: ArrowLinkProps) {
  const classNames =
    `inline-flex items-center gap-1.5 text-[0.75rem] font-semibold uppercase leading-none tracking-[0.14em] no-underline ${tones[tone]} ${className}`.trim();
  const content = (
    <>
      {children}
      <LuArrowUpRight className="size-3.5 shrink-0" aria-hidden />
    </>
  );

  if ("href" in target && target.href) {
    return (
      <a className={classNames} href={target.href} target="_blank" rel="noreferrer">
        {content}
      </a>
    );
  }

  return (
    <Link className={classNames} to={target.to ?? "/"}>
      {content}
    </Link>
  );
}
