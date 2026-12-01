import { useEffect, useId, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { nav } from "../site";

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
      toggleRef.current?.focus();
    };
  }, [open]);

  return (
    <header className="header">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Link to="/" className="brand">
        <img src="/brand/logo-black.png" alt="Oak City Church" width={868} height={613} />
      </Link>
      <nav className="nav-inline" aria-label="Primary">
        {nav.map((item) => (
          <NavLink key={item.to} to={item.to}>
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="header-actions">
        <Link className="btn btn-small header-cta" to="/sundays">
          Come and join us
        </Link>
        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="bar" />
          <span className="bar" />
        </button>
      </div>
      {open ? (
        <div
          className="menu"
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <div className="menu-top">
            <p id={titleId} className="sr-only">
              Menu
            </p>
            <img src="/brand/logo-white.png" alt="" width={852} height={601} />
            <button
              ref={closeRef}
              type="button"
              className="menu-close"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="1.7" />
              </svg>
            </button>
          </div>
          <nav aria-label="Menu">
            <NavLink to="/" end>
              Home
            </NavLink>
            {nav.map((item) => (
              <NavLink key={item.to} to={item.to}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <Link className="btn" to="/sundays">
            Come and join us
          </Link>
        </div>
      ) : null}
    </header>
  );
}
