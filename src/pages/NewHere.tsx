import { ArrowLink } from "../components/ArrowLink";
import { Container } from "../components/Container";
import { FirstScreen } from "../components/FirstScreen";
import { PageIntro } from "../components/PageIntro";
import { campus, photos } from "../site";
import { btn, eyebrow, headingSm, script } from "../ui";

const steps = [
  {
    n: "01",
    title: "Come on Sunday",
    text: "Arrive from 9:40am for coffee. Church starts at 10am at Blacktown West Public School.",
  },
  {
    n: "02",
    title: "Say hello",
    text: "You won’t be asked to stand up. Grab a coffee and talk if you want — or just watch.",
  },
  {
    n: "03",
    title: "Take a next step",
    text: "Stay for kids, come to youth, or email us. We’ll help you find a place to belong.",
  },
];

const paths = [
  {
    kicker: "People",
    title: "Meet Charlie and Jess",
    text: "Our lead pastors live here in Blacktown, and they’d love to know you’re around.",
    to: "/story",
    action: "Our story",
    leaf: false,
  },
  {
    kicker: "Families",
    title: "Bring the kids",
    text: "Kids runs during the 10am service, from toddlers through Year 6.",
    to: "/kids",
    action: "Kids",
    leaf: true,
  },
  {
    kicker: "Students",
    title: "Youth",
    text: "A weekly night in term time for teenagers. Dinner, games, and real conversation.",
    to: "/youth",
    action: "Youth",
    leaf: false,
  },
];

export function NewHere() {
  return (
    <>
      <FirstScreen className="flex flex-col justify-center py-10 gap-10 md:gap-15">
        <Container>
          <PageIntro
            bare
            eyebrow="New here"
            title="Welcome"
            lede="No matter where you are on the journey, you’re welcome at Oak City. You don’t have to have it figured out."
          />
          <ol className="mt-6 grid list-none gap-4 p-0 md:mt-10 md:grid-cols-3 md:gap-8">
            {steps.map((step) => (
              <li key={step.n} className="border-t-2 border-oak pt-4">
                <span className="text-sm font-semibold tracking-[0.14em] text-oak">{step.n}</span>
                <h2 className={`${headingSm} my-2`}>{step.title}</h2>
                <p className="text-ink-soft">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
        <Container className="">
          <div className="grid items-stretch gap-4 desk:grid-cols-3">
            {paths.map((path) => (
              <article
                key={path.to}
                className={`flex h-full flex-col p-6 ${path.leaf ? "bg-leaf-wash" : "bg-cream"}`}
              >
                <p className={`${eyebrow} ${path.leaf ? "text-leaf-deep" : ""}`}>{path.kicker}</p>
                <h2 className={`${script} mt-3 text-[clamp(2.4rem,4vw,3.2rem)]`}>{path.title}</h2>
                <p className="mt-3 flex-1 text-ink-soft">{path.text}</p>
                <ArrowLink to={path.to} className="mt-6">
                  {path.action}
                </ArrowLink>
              </article>
            ))}
          </div>
        </Container>
      </FirstScreen>

      <Container className="pb-16 md:pb-24">
        <div className="flex flex-col items-start justify-between gap-8 bg-ink p-6 text-white md:flex-row md:items-center md:p-10">
          <div className="max-w-xl">
            <p className={`${eyebrow} text-oak-light`}>Write to us</p>
            <h2 className={`${script} mt-3 text-[clamp(2.8rem,5vw,4.4rem)]`}>
              We’ll look out for you
            </h2>
            <p className="mt-4 text-white/80">
              Tell us you’re coming and a little about you. We’ll reply from the campus team at{" "}
              <a
                className="text-oak-light underline underline-offset-4"
                href={`mailto:${campus.email}`}
              >
                {campus.email}
              </a>
              .
            </p>
          </div>
          <a className={btn} href={`mailto:${campus.email}`}>
            Email the team
          </a>
        </div>
      </Container>
    </>
  );
}
