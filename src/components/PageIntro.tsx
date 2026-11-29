import type { ReactNode } from "react";
import { usePageTitle } from "../usePageTitle";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  lede: string;
  children?: ReactNode;
};

export function PageIntro({ eyebrow, title, lede, children }: PageIntroProps) {
  usePageTitle(title);

  return (
    <header className="page-intro wrap">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="script">{title}</h1>
      <p className="lede">{lede}</p>
      {children}
    </header>
  );
}
