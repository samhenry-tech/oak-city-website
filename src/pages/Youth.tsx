import { LuMail } from "react-icons/lu";
import { SiInstagram } from "react-icons/si";
import { Container } from "../components/Container";
import { FirstScreen } from "../components/FirstScreen";
import { PageIntro } from "../components/PageIntro";
import { campus, photos } from "../site";
import { btn, eyebrow, script } from "../ui";

const facts = [
  { label: "When", value: "6:30pm", detail: "Weekly in school term, until 8:15pm." },
  { label: "Where", value: "Westpoint", detail: "Community Room, Westpoint, Blacktown." },
  { label: "Who", value: "Teenagers", detail: "Come as you are. Questions are welcome." },
];

const contact = "inline-flex items-center gap-2 text-oak-deep no-underline hover:text-rose-deep";

const copy =
  "flex min-h-[calc(100svh-var(--header-h))] flex-col justify-center px-5 py-12 md:min-h-0 md:py-16 md:pr-12 md:pl-[max(1.25rem,calc((100vw-1120px)/2))]";

export function Youth() {
  return (
    <>
      <FirstScreen className="md:grid md:grid-cols-2">
        <div className={copy}>
          <PageIntro
            bare
            eyebrow="Oak City Youth"
            title="Youth"
            lede="A weekly night for teenagers during school term. Dinner, games, and conversations about life and faith."
          />
          <ul className="mt-8 max-w-xl divide-y divide-line border-y border-line">
            {facts.map((fact) => (
              <li
                key={fact.label}
                className="py-3 md:flex md:items-baseline md:justify-between md:gap-6"
              >
                <span className={eyebrow}>{fact.label}</span>
                <span className="mt-1 block md:mt-0 md:text-right">
                  <span className="block font-semibold">{fact.value}</span>
                  <span className="block text-sm text-ink-soft">{fact.detail}</span>
                </span>
              </li>
            ))}
          </ul>
          <a className={`${btn} mt-8`} href={`mailto:${campus.email}`}>
            Write to us
          </a>
        </div>
        <figure className="relative h-[72vh] md:h-auto">
          <img
            src={photos.youth}
            alt="Oak City youth grouped together on a coastal lookout"
            width={1600}
            height={900}
            className="absolute inset-0 size-full object-cover object-[center_40%]"
          />
        </figure>
      </FirstScreen>

      <Container className="py-16 md:py-24">
        <div className="grid items-center gap-10 md:grid-cols-[minmax(220px,320px)_minmax(0,1fr)] md:gap-16">
          <div
            className="grid aspect-square max-w-80 place-items-center bg-[radial-gradient(circle_at_20%_80%,rgba(107,183,98,0.35),transparent_42%),var(--color-ink)] text-oak-light"
            aria-hidden="true"
          >
            <span className={`${script} text-[clamp(3.5rem,6vw,5rem)]`}>Youth</span>
          </div>
          <div>
            <p className={eyebrow}>Youth pastor</p>
            <h2 className={`${script} mt-3 text-[clamp(3rem,5vw,4.5rem)]`}>Jordan Wass</h2>
            <p className="mt-4 max-w-prose">
              Jordan leads Oak City Youth. If your teenager is thinking about coming, write to him
              or the campus team and we’ll help you land.
            </p>
            <div className="mt-5 grid gap-2">
              <a className={contact} href={`mailto:${campus.email}`}>
                <LuMail className="size-4 shrink-0" aria-hidden />
                {campus.email}
              </a>
              <a className={contact} href={campus.youthInstagram} target="_blank" rel="noreferrer">
                <SiInstagram className="size-4 shrink-0" aria-hidden />
                Instagram · oak.youth
              </a>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
