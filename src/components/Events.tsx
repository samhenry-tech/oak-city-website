import { gatherings } from "../site";
import { script } from "../ui";
import { ArrowLink } from "./ArrowLink";

export function Events() {
  return (
    <ul className="m-0 list-none p-0">
      {gatherings().map((item) => (
        <li
          key={item.id}
          id={`gathering-${item.id}`}
          className="grid scroll-mt-[calc(var(--header-h)+1rem)] gap-3 border-t border-line py-7 last:border-b md:grid-cols-[12rem_minmax(0,1fr)_auto] md:items-center md:gap-10 md:py-8"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-oak-deep">
            {item.when}
          </p>
          <div>
            <h3 className={`${script} text-[clamp(2.2rem,4vw,3.2rem)]`}>{item.title}</h3>
            <p className="mt-1 text-ink-soft">{item.detail}</p>
          </div>
          <ArrowLink to={item.href} className="md:justify-self-end">
            Details
          </ArrowLink>
        </li>
      ))}
    </ul>
  );
}
