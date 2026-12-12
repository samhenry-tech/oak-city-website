import { LuMapPin } from "react-icons/lu";
import { SiFacebook, SiInstagram, SiYoutube } from "react-icons/si";
import { Link } from "react-router-dom";
import { campus, nav } from "../site";
import { Container } from "./Container";

const label = "mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-oak-light";
const item = "inline-flex items-center gap-2 no-underline hover:text-oak-light";

export function Footer() {
  return (
    <footer className="bg-ink text-[#f6f1e8]">
      <Container className="pt-14 pb-6">
        <img src="/brand/logo-white.png" alt="" width={852} height={601} className="h-16 w-auto" />
      </Container>
      <Container className="grid gap-10 pt-2 pb-16 desk:grid-cols-3 desk:gap-16">
        <div>
          <h2 className={label}>Visit</h2>
          <ul className="grid gap-2">
            <li>Sunday 10am</li>
            <li>Blacktown West Public School</li>
            <li>
              <a className={item} href={campus.maps} target="_blank" rel="noreferrer">
                <LuMapPin className="size-4 shrink-0" aria-hidden />
                Get directions
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className={label}>Explore</h2>
          <ul className="grid gap-2">
            {nav.map((entry) => (
              <li key={entry.to}>
                <Link className="no-underline hover:text-oak-light" to={entry.to}>
                  {entry.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={label}>Connect</h2>
          <ul className="grid gap-2">
            <li>
              <a className={item} href={campus.instagram} target="_blank" rel="noreferrer">
                <SiInstagram className="size-4 shrink-0" aria-hidden />
                Instagram
              </a>
            </li>
            <li>
              <a className={item} href={campus.facebook} target="_blank" rel="noreferrer">
                <SiFacebook className="size-4 shrink-0" aria-hidden />
                Facebook
              </a>
            </li>
            <li>
              <a className={item} href={campus.youtube} target="_blank" rel="noreferrer">
                <SiYoutube className="size-4 shrink-0" aria-hidden />
                YouTube
              </a>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
