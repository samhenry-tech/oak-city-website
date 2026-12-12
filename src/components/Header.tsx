import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { LuMenu, LuX } from "react-icons/lu";
import { Link, NavLink, useLocation } from "react-router-dom";
import { nav } from "../site";
import { btn, container } from "../ui";

const inlineLink = ({ isActive }: { isActive: boolean }) =>
  `text-[0.72rem] font-semibold uppercase tracking-[0.13em] text-ink no-underline ${
    isActive ? "shadow-[inset_0_-2px_0_var(--color-rose)]" : ""
  }`;

const menuLink = ({ isActive }: { isActive: boolean }) =>
  `font-display text-[clamp(2.4rem,6vw,4rem)] leading-[1.15] no-underline hover:text-rose ${
    isActive ? "text-rose" : "text-white"
  }`;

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
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream">
      <a
        className="fixed left-5 -top-16 z-[100] bg-rose px-3.5 py-2.5 font-semibold text-ink no-underline focus:top-4"
        href="#content"
      >
        Skip to content
      </a>
      <div className={`${container} flex h-[var(--header-h)] items-center justify-between gap-4`}>
        <Link to="/" className="shrink-0">
          <img
            src="/brand/logo-black.png"
            alt="Oak City Church"
            width={868}
            height={613}
            className="h-14 w-auto desk:h-[4.75rem]"
          />
        </Link>
        <nav
          className="hidden min-w-0 flex-1 items-center justify-end gap-x-4 desk:flex xl:gap-x-5"
          aria-label="Primary"
        >
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} className={inlineLink}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-1">
          <Link className={`${btn} max-phone:hidden`} to="/sundays">
            Come and join us
          </Link>
          <button
            ref={toggleRef}
            className="hidden size-12 place-items-center text-ink max-desk:grid"
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <LuMenu className="size-6" aria-hidden />
          </button>
        </div>
      </div>
      {open
        ? createPortal(
            <div
              className="fixed inset-0 z-[80] overflow-auto bg-ink text-white"
              id="site-menu"
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
            >
              <div className={`${container} flex min-h-full flex-col py-6`}>
                <div className="flex items-start justify-between gap-4">
                  <p id={titleId} className="sr-only">
                    Menu
                  </p>
                  <img
                    src="/brand/logo-white.png"
                    alt=""
                    width={852}
                    height={601}
                    className="h-16 w-auto"
                  />
                  <button
                    ref={closeRef}
                    type="button"
                    className="grid size-11 place-items-center text-white hover:text-oak-light"
                    aria-label="Close menu"
                    onClick={() => setOpen(false)}
                  >
                    <LuX className="size-6" aria-hidden />
                  </button>
                </div>
                <nav className="mt-10 flex flex-col" aria-label="Menu">
                  <NavLink to="/" end className={menuLink}>
                    Home
                  </NavLink>
                  {nav.map((item) => (
                    <NavLink key={item.to} to={item.to} className={menuLink}>
                      {item.label}
                    </NavLink>
                  ))}
                </nav>
                <Link className={`${btn} mt-10 max-phone:w-full`} to="/sundays">
                  Come and join us
                </Link>
              </div>
            </div>,
            document.body,
          )
        : null}
    </header>
  );
}
