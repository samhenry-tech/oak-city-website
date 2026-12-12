import type { ReactNode } from "react";

type FirstScreenProps = {
  children: ReactNode;
  className?: string;
};

/** One viewport under the header. The next section begins at the fold. */
export function FirstScreen({ children, className = "" }: FirstScreenProps) {
  return (
    <section className={`min-h-[calc(100svh-var(--header-h))] ${className}`.trim()}>
      {children}
    </section>
  );
}
