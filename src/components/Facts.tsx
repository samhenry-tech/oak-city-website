import { eyebrow, script } from "../ui";
import { Container } from "./Container";

type Fact = {
  label: string;
  value: string;
  detail: string;
  tone?: "oak" | "leaf";
};

export function Facts({ items, className = "" }: { items: Fact[]; className?: string }) {
  return (
    <Container className={className}>
      <ul className="grid list-none grid-cols-1 gap-px border border-line bg-line p-0 desk:grid-cols-3">
        {items.map((item) => (
          <li key={item.label} className="bg-cream px-5 py-6">
            <p className={`${eyebrow} ${item.tone === "leaf" ? "text-leaf-deep" : ""}`}>
              {item.label}
            </p>
            <strong className={`${script} my-2 block text-[clamp(2.2rem,4vw,3.2rem)]`}>
              {item.value}
            </strong>
            <p className="text-ink-soft">{item.detail}</p>
          </li>
        ))}
      </ul>
    </Container>
  );
}
