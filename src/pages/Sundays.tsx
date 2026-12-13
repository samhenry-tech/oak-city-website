import { LuChevronDown } from "react-icons/lu";
import { Link } from "react-router-dom";
import { Container } from "../components/Container";
import { Facts } from "../components/Facts";
import { FirstScreen } from "../components/FirstScreen";
import { MapEmbed } from "../components/MapEmbed";
import { PageIntro } from "../components/PageIntro";
import { campus, photos } from "../site";
import { btn, eyebrow, heading, script, textLink } from "../ui";

const questions = [
  {
    q: "Which service should I come to?",
    a: "There’s one gathering: Sunday at 10am. Coffee starts at 9:40.",
  },
  {
    q: "What happens during the service?",
    a: "Sung worship, a welcome, and a talk from the Bible. It’s relaxed, and you’re free to take part at your own pace.",
  },
  {
    q: "Can I bring my children?",
    a: "kids",
  },
  {
    q: "Where do I park?",
    a: "The school is on Lancaster Street, Blacktown. Use the map above and follow local parking signs around the school on Sundays.",
  },
];

const copy =
  "flex min-h-[calc(100svh-var(--header-h))] flex-col justify-center px-5 py-12 md:min-h-0 md:py-16 md:pr-12 md:pl-[max(1.25rem,calc((100vw-1120px)/2))]";

export function Sundays() {
  return (
    <>
      <FirstScreen className="md:grid md:grid-cols-2">
        <div className={copy}>
          <PageIntro
            bare
            eyebrow="Come and join us"
            title="Sundays"
            lede="Join us at 10am. We open the doors early for coffee, then gather to worship and hear the Bible taught."
          />
          <Link className={`${btn} mt-8`} to="/new">
            I’m new
          </Link>
        </div>
        <figure className="relative h-[72vh] md:h-auto">
          <img
            src={photos.handsRaised}
            alt="People in the Oak City gathering with their hands raised in worship"
            width={683}
            height={1024}
            className="absolute inset-0 size-full object-cover object-[center_40%]"
          />
        </figure>
      </FirstScreen>

      <Facts
        className="py-16 md:py-24"
        items={[
          { label: "When", value: "10am", detail: "Coffee from 9:40am, every Sunday." },
          {
            label: "Where",
            value: "Blacktown",
            detail: "Blacktown West Public School, Lancaster Street.",
          },
          {
            label: "Kids",
            value: "All ages",
            detail: "Kids runs during the service, toddlers to Year 6.",
          },
        ]}
      />

      <Container className="pb-16 md:pb-24">
        <div className="grid items-start gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className={`${heading} mb-4`}>What to expect</h2>
            <div className="space-y-4">
              <p>
                Sundays are straightforward. There is contemporary worship, a welcome, and a talk
                from the Bible. Take part at your own pace.
              </p>
              <p>
                Arrive around 9:40 if you’d like a coffee and a conversation before we start. If you
                slip in at 10, that’s fine too. Stay afterwards — it’s the easiest way to meet
                someone.
              </p>
            </div>
          </div>
          <div>
            <h2 className={`${heading} mb-4`}>Good to know</h2>
            <div className="space-y-4">
              <p>
                Bring the kids; they’ll be looked after during the service. If you want a heads-up
                before you walk in, email us and we’ll look out for you.
              </p>
              <p>
                <a className={textLink} href={`mailto:${campus.email}`}>
                  {campus.email}
                </a>
              </p>
            </div>
            <Link className={`${btn} mt-6`} to="/new">
              I’m new
            </Link>
          </div>
        </div>
      </Container>

      <Container className="pb-16 md:pb-24">
        <div className="grid items-center gap-8 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-12">
          <div>
            <p className={eyebrow}>Getting here</p>
            <h2 className={`${script} mt-3 text-[clamp(3.2rem,6vw,5rem)]`}>Find us</h2>
            <p className="mt-4 mb-6">
              Blacktown West Public School
              <br />
              Lancaster Street, Blacktown NSW
            </p>
            <a className={btn} href={campus.maps} target="_blank" rel="noreferrer">
              Get directions
            </a>
          </div>
          <MapEmbed
            title="Map showing Oak City at Blacktown West Public School"
            src={campus.mapEmbed}
          />
        </div>
      </Container>

      <Container className="pb-16 md:pb-24">
        <h2 className={`${script} mb-2 text-[clamp(3.2rem,6vw,5rem)]`}>Questions</h2>
        {questions.map((item) => (
          <details key={item.q} className="group border-t border-line py-4 last:border-b">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[1.08rem] font-semibold [&::-webkit-details-marker]:hidden">
              {item.q}
              <LuChevronDown
                className="size-5 shrink-0 text-oak transition-transform duration-150 group-open:rotate-180"
                aria-hidden
              />
            </summary>
            <p className="mt-3 max-w-3xl text-ink-soft">
              {item.a === "kids" ? (
                <>
                  Yes. Kids runs during the service for toddlers through Year 6.{" "}
                  <Link className={textLink} to="/kids">
                    See how kids works
                  </Link>
                  .
                </>
              ) : (
                item.a
              )}
            </p>
          </details>
        ))}
      </Container>
    </>
  );
}
