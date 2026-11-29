import { Link } from "react-router-dom";
import { usePageTitle } from "../usePageTitle";

export function NotFound() {
  usePageTitle("Page not found");

  return (
    <section className="not-found wrap">
      <p className="eyebrow">404</p>
      <h1 className="script">This page has wandered off</h1>
      <p>The link might be old. The gathering is still on Sunday.</p>
      <Link className="btn" to="/">
        Back home
      </Link>
    </section>
  );
}
