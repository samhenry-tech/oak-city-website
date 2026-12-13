import { SiFacebook, SiInstagram, SiYoutube } from "react-icons/si";
import { Container } from "../Container";
import { campus, photos } from "../../site";
import { script } from "../../ui";

export function HomeBanner() {
  return (
    <section
      className="relative shrink-0 bg-ink text-white md:col-span-2 md:w-screen md:max-w-none md:justify-self-center"
      aria-label="Welcome"
    >
      <img
        src={photos.congregation}
        alt="The Oak City congregation gathered for worship at Blacktown West Public School"
        width={1920}
        height={1080}
        className="absolute inset-0 size-full object-cover object-[center_67%]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(14,13,12,0.9)_0%,rgba(14,13,12,0.28)_48%,rgba(14,13,12,0.22)_100%)]" />
      <Container className="relative z-10 flex min-h-[14.5rem] flex-col justify-end py-5 md:min-h-[16.5rem] md:py-7">
        <div className="flex items-end justify-between gap-6">
          <h1>
            <span className={`${script} block text-[clamp(2.75rem,5vw,4.5rem)] leading-[0.9]`}>
              Welcome
            </span>
            <span className="mt-1 block max-w-[16ch] font-sans text-[clamp(1.65rem,3vw,2.85rem)] font-bold uppercase leading-[0.9] tracking-[-0.045em] text-balance">
              A home in the heart of Blacktown
            </span>
          </h1>
          <nav className="mb-1 hidden shrink-0 items-center gap-1 md:flex" aria-label="Social">
            <a
              href={campus.instagram}
              target="_blank"
              rel="noreferrer"
              className="grid size-10 place-items-center text-white hover:text-oak-light"
            >
              <span className="sr-only">Instagram</span>
              <SiInstagram className="size-5" aria-hidden />
            </a>
            <a
              href={campus.facebook}
              target="_blank"
              rel="noreferrer"
              className="grid size-10 place-items-center text-white hover:text-oak-light"
            >
              <span className="sr-only">Facebook</span>
              <SiFacebook className="size-5" aria-hidden />
            </a>
            <a
              href={campus.youtube}
              target="_blank"
              rel="noreferrer"
              className="grid size-10 place-items-center text-white hover:text-oak-light"
            >
              <span className="sr-only">YouTube</span>
              <SiYoutube className="size-5" aria-hidden />
            </a>
          </nav>
        </div>
        <nav className="mt-3 flex items-center gap-1 md:hidden" aria-label="Social">
          <a
            href={campus.instagram}
            target="_blank"
            rel="noreferrer"
            className="grid size-10 place-items-center text-white hover:text-oak-light"
          >
            <span className="sr-only">Instagram</span>
            <SiInstagram className="size-5" aria-hidden />
          </a>
          <a
            href={campus.facebook}
            target="_blank"
            rel="noreferrer"
            className="grid size-10 place-items-center text-white hover:text-oak-light"
          >
            <span className="sr-only">Facebook</span>
            <SiFacebook className="size-5" aria-hidden />
          </a>
          <a
            href={campus.youtube}
            target="_blank"
            rel="noreferrer"
            className="grid size-10 place-items-center text-white hover:text-oak-light"
          >
            <span className="sr-only">YouTube</span>
            <SiYoutube className="size-5" aria-hidden />
          </a>
        </nav>
      </Container>
    </section>
  );
}
