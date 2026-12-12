import type { ReactNode } from "react";
import { SiFacebook, SiInstagram, SiYoutube } from "react-icons/si";
import { Link } from "react-router-dom";
import { ArrowLink } from "../components/ArrowLink";
import { Container } from "../components/Container";
import { Events } from "../components/Events";
import { MapEmbed } from "../components/MapEmbed";
import { PhotoLink } from "../components/PhotoLink";
import { campus, photos } from "../site";
import { btn, eyebrow, heading, script } from "../ui";
import { usePageTitle } from "../usePageTitle";

const frame = "bg-cream p-3 shadow-[14px_14px_0_var(--color-oak)]";

export function Home() {
  usePageTitle("Oak City Church", true);

  return (
    <>
      <section
        id="above-the-fold"
        className="bg-cream md:mx-auto md:grid md:h-[calc(100svh-var(--header-h))] md:w-full md:max-w-[1160px] md:grid-cols-2 md:grid-rows-[auto_auto_minmax(0,1fr)] md:gap-x-5 md:px-5"
      >
        <div className="flex h-[calc(100svh-var(--header-h))] flex-col overflow-hidden md:contents">
          <section
            className="relative shrink-0 bg-ink text-white md:col-span-2 md:w-screen md:max-w-none md:justify-self-center"
            aria-label="Welcome"
          >
            <img
              src={photos.worship}
              alt="The Oak City congregation gathered for worship at Blacktown West Public School"
              width={1920}
              height={1080}
              className="absolute inset-0 size-full object-cover object-[center_30%]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(14,13,12,0.9)_0%,rgba(14,13,12,0.28)_48%,rgba(14,13,12,0.22)_100%)]" />
            <Container className="relative z-10 flex min-h-[12.5rem] flex-col justify-end py-5 md:min-h-[14.5rem] md:py-7">
              <div className="flex items-end justify-between gap-6">
                <h1>
                  <span
                    className={`${script} block text-[clamp(2.75rem,5vw,4.5rem)] leading-[0.9]`}
                  >
                    Welcome
                  </span>
                  <span className="mt-1 block max-w-[16ch] font-sans text-[clamp(1.65rem,3vw,2.85rem)] font-bold uppercase leading-[0.9] tracking-[-0.045em] text-balance">
                    A home in the heart of Blacktown
                  </span>
                </h1>
                <nav
                  className="mb-1 hidden shrink-0 items-center gap-1 md:flex"
                  aria-label="Social"
                >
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
          <h2
            id="come-along-title"
            className={`${script} shrink-0 px-5 pt-3 pb-4 text-center text-[clamp(2.25rem,4vw,3.5rem)] leading-none md:col-span-2 md:px-0 md:pt-4 md:pb-5`}
          >
            Come Along
          </h2>
          <HomePageCard
            className="min-h-0 flex-1 md:col-start-1 md:row-start-3"
            tone="light"
            eyebrowText="Sunday service"
            moreTo="/sundays"
            meta="10am (free coffee from 9:40am)"
            placeHref={campus.maps}
            placeName="Blacktown West Public School"
            placeDetail="Lancaster Street, Blacktown NSW"
            mapTitle="Map of the Sunday service at Blacktown West Public School"
            mapSrc={campus.mapEmbed}
            mapClassName="h-full min-h-0"
          />
        </div>
        <HomePageCard
          id="carols"
          className="md:col-start-2 md:row-start-3 md:min-h-0"
          tone="dark"
          eyebrowText="Christmas – Pub carols"
          moreTo="/whats-on#pub-carols"
          meta={`${campus.carols.when} · ${campus.carols.time}`}
          placeHref={campus.tavern.maps}
          placeName={campus.tavern.name}
          placeDetail={campus.tavern.address}
          note="Bring family neighbours and mates"
          mapTitle="Map of Christmas pub carols at Blacktown Tavern"
          mapSrc={campus.tavern.mapEmbed}
          mapClassName="aspect-[4/3] md:aspect-auto md:h-full md:min-h-0"
        />
      </section>

      <Feature
        to="/sundays"
        src={photos.worship}
        imageTitle="Sundays"
        position="center 28%"
        title="Join us on Sunday"
        action="Come and join us"
        text="Coffee is on from 9:40am, and church starts at 10am at Blacktown West Public School on Lancaster Street. Everyone is welcome."
      />

      <section className="grid items-stretch md:grid-cols-2">
        <Link
          to="/new"
          className="group flex min-h-72 flex-col justify-end bg-[radial-gradient(circle_at_88%_12%,rgba(239,39,166,0.28),transparent_28%),var(--color-ink)] p-8 text-white no-underline md:min-h-[32rem] md:p-12 lg:p-16"
        >
          <span className={`${eyebrow} text-oak-light`}>Start here</span>
          <span
            className={`${script} mt-3 text-[clamp(4.25rem,8vw,7rem)] transition-colors duration-150 group-hover:text-rose`}
          >
            I’m new
          </span>
        </Link>
        <div className="flex items-center bg-paper px-5 py-14 md:px-12 md:py-16 lg:pr-[max(1.25rem,calc((100%-1120px)/2))]">
          <div className="max-w-xl">
            <h2 className={`${heading} mb-4`}>New to Oak City?</h2>
            <p className="mb-7 text-lg leading-relaxed text-ink-soft">
              Whether you’re new to the west, exploring faith, or looking for a church to call home,
              we’d love to help you get connected.
            </p>
            <Link className={btn} to="/new">
              Get connected
            </Link>
          </div>
        </div>
      </section>

      <Container className="py-16 md:py-24">
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(240px,360px)] md:gap-16">
          <div className="max-md:order-2">
            <p className={eyebrow}>Pastors</p>
            <h2 className={`${script} mt-3 text-[clamp(3.2rem,6vw,5rem)]`}>Charlie and Jess</h2>
            <p className="mt-4 max-w-prose text-ink-soft">
              Charlie and Jess Burke live in Blacktown with their three children. They planted Oak
              City in 2019. Ask them about their dogs, Sonny and Millie.
            </p>
            <Link className={`${btn} mt-6`} to="/story">
              Our story
            </Link>
          </div>
          <div className={`${frame} max-md:order-1 md:justify-self-end`}>
            <img
              src={photos.pastors}
              alt="Charlie and Jess Burke, Oak City pastors"
              width={400}
              height={400}
              className="aspect-square w-full object-cover"
            />
          </div>
        </div>
      </Container>

      <Feature
        to="/youth"
        src={photos.youth}
        imageTitle="Youth"
        position="center 40%"
        title="Youth"
        action="Come along"
        align="end"
        text="Weekly during school terms, 6:30–8:15pm at Westpoint. Dinner, games, and room to ask the big questions."
      />

      <Feature
        to="/kids"
        src={photos.kids}
        imageTitle="Kids"
        position="center center"
        title="Kids"
        action="For families"
        text="Kids runs during the Sunday service, from toddlers through Year 6. Faith, friendship, and a team that partners with parents."
      />

      <Container className="pb-16 md:pb-20">
        <div className="mb-4 flex flex-col items-start justify-between gap-4 phone:flex-row phone:items-end">
          <h2 className={`${script} text-[clamp(3.2rem,7vw,5.5rem)]`}>What’s on</h2>
          <ArrowLink to="/whats-on" className="phone:mb-3">
            Full calendar
          </ArrowLink>
        </div>
        <Events />
      </Container>
    </>
  );
}

function Feature({
  to,
  src,
  imageTitle,
  position,
  title,
  text,
  action,
  align = "start",
}: {
  to: string;
  src: string;
  imageTitle: string;
  position: string;
  title: string;
  text: string;
  action: string;
  align?: "start" | "end";
}) {
  return (
    <section>
      <PhotoLink to={to} src={src} title={imageTitle} position={position} />
      <Container className="pt-10 pb-16 md:pt-14 md:pb-24">
        <div className={`max-w-xl ${align === "end" ? "md:ml-auto" : ""}`}>
          <h2 className={`${heading} mb-3`}>{title}</h2>
          <p className="mb-6 text-ink-soft">{text}</p>
          <Link className={btn} to={to}>
            {action}
          </Link>
        </div>
      </Container>
    </section>
  );
}

function HomePageCard({
  id,
  className = "",
  tone,
  eyebrowText,
  moreTo,
  meta,
  placeHref,
  placeName,
  placeDetail,
  note,
  mapTitle,
  mapSrc,
  mapClassName,
}: {
  id?: string;
  className?: string;
  tone: "light" | "dark";
  eyebrowText: string;
  moreTo: string;
  meta: string;
  placeHref: string;
  placeName: string;
  placeDetail: string;
  note?: string;
  mapTitle: string;
  mapSrc: string;
  mapClassName: string;
}) {
  const dark = tone === "dark";

  return (
    <article
      id={id}
      className={`flex h-full min-h-0 flex-col overflow-hidden p-4 md:p-5 ${
        dark
          ? "scroll-mt-[calc(var(--header-h)+0.75rem)] bg-ink text-white"
          : "bg-paper text-ink ring-1 ring-ink/10"
      } ${className}`}
    >
      <div className="shrink-0">
        <div className="flex items-start justify-between gap-3">
          <p className={`${eyebrow} ${dark ? "text-oak-light" : ""}`}>{eyebrowText}</p>
          <ArrowLink to={moreTo} tone={dark ? "light" : "oak"} className="shrink-0">
            More info
          </ArrowLink>
        </div>
        <p
          className={`mt-3 text-[0.95rem] leading-snug ${dark ? "text-white/85" : "text-ink-soft"}`}
        >
          {meta}
        </p>
        <address className="mt-1 text-[0.95rem] leading-snug not-italic">
          <a
            className={`underline decoration-1 underline-offset-[0.16em] hover:decoration-2 ${
              dark ? "text-white/85" : "text-ink-soft"
            }`}
            href={placeHref}
            target="_blank"
            rel="noreferrer"
          >
            <PlaceName dark={dark}>{placeName}</PlaceName>
            <br />
            {placeDetail}
          </a>
        </address>
        {note ? (
          <p
            className={`mt-2 text-[0.95rem] italic leading-snug ${dark ? "text-white/85" : "text-ink-soft"}`}
          >
            {note}
          </p>
        ) : null}
      </div>
      <div className="mt-3 min-h-0 flex-1">
        <MapEmbed title={mapTitle} src={mapSrc} cropped loading="eager" className={mapClassName} />
      </div>
    </article>
  );
}

function PlaceName({ dark, children }: { dark: boolean; children: ReactNode }) {
  return <strong className={`font-bold ${dark ? "text-white" : "text-ink"}`}>{children}</strong>;
}
