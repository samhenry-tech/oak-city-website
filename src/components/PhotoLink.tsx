import { Link } from "react-router-dom";
import { script } from "../ui";

type PhotoLinkProps = {
  to: string;
  src: string;
  title: string;
  position?: string;
};

export function PhotoLink({ to, src, title, position = "center center" }: PhotoLinkProps) {
  return (
    <Link to={to} className="group block text-white no-underline">
      <figure className="relative aspect-[4/5] overflow-hidden bg-ink md:aspect-video">
        <img
          src={src}
          alt=""
          style={{ objectPosition: position }}
          className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <figcaption className="absolute inset-0 flex items-end justify-center bg-[linear-gradient(to_top,rgba(14,13,12,0.78)_0%,rgba(14,13,12,0.08)_52%,rgba(14,13,12,0.2)_100%)] px-6 pb-8 text-center md:pb-12">
          <span
            className={`${script} text-[clamp(3.75rem,8vw,6.75rem)] [text-shadow:0_2px_18px_rgba(0,0,0,0.45)]`}
          >
            {title}
          </span>
        </figcaption>
      </figure>
    </Link>
  );
}
