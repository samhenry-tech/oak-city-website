import { Link } from "react-router-dom";

type PhotoLinkProps = {
  to: string;
  src: string;
  title: string;
  position?: string;
};

export function PhotoLink({ to, src, title, position }: PhotoLinkProps) {
  return (
    <Link to={to} className="photo-link">
      <figure className="photo-panel">
        <img src={src} alt="" style={position ? { objectPosition: position } : undefined} />
        <figcaption>
          <span className="script">{title}</span>
        </figcaption>
      </figure>
    </Link>
  );
}
