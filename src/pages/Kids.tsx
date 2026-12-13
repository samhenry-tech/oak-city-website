import { Link } from "react-router-dom";
import { Container } from "../components/Container";
import { FirstScreen } from "../components/FirstScreen";
import { PageIntro } from "../components/PageIntro";
import { photos } from "../site";
import { btn, eyebrow, heading, headingSm } from "../ui";

const facts = [
  { label: "When", value: "Sunday", detail: "During the 10am service, 10:00–11:30am." },
  { label: "Who", value: "Toddlers–Yr 6", detail: "From toddlers through Year 6." },
  { label: "Where", value: "With us", detail: "On site at Blacktown West Public School." },
];

const copy =
  "flex min-h-[calc(100svh-var(--header-h))] flex-col justify-center px-5 py-12 md:min-h-0 md:py-16 md:pr-12 md:pl-[max(1.25rem,calc((100vw-1120px)/2))]";

export function Kids() {
  return (
    <>
      <FirstScreen className="md:grid md:grid-cols-2">
        <div className={copy}>
          <PageIntro
            bare
            eyebrow="Children and families"
            title="Kids"
            lede="Kids runs during every Sunday service, from toddlers through Year 6."
          />
          <ul className="mt-8 max-w-xl divide-y divide-line border-y border-line">
            {facts.map((fact) => (
              <li
                key={fact.label}
                className="py-3 md:flex md:items-baseline md:justify-between md:gap-6"
              >
                <span className={`${eyebrow} text-leaf-deep`}>{fact.label}</span>
                <span className="mt-1 block md:mt-0 md:text-right">
                  <span className="block font-semibold">{fact.value}</span>
                  <span className="block text-sm text-ink-soft">{fact.detail}</span>
                </span>
              </li>
            ))}
          </ul>
          <Link className={`${btn} mt-8`} to="/sundays">
            Sunday details
          </Link>
        </div>
        <figure className="relative h-[72vh] md:h-auto">
          <img
            src={photos.holdingHands}
            alt="An adult holding a child's hand during the Oak City gathering"
            width={1800}
            height={1013}
            className="absolute inset-0 size-full object-cover"
          />
        </figure>
      </FirstScreen>

      <Container className="py-16 md:py-24">
        <div className="grid items-start gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className={`${heading} mb-4`}>Partnering with parents</h2>
            <div className="space-y-4">
              <p>
                We want to walk with parents as you disciple your kids. Sunday is one hour in a
                whole week of family life — a chance for children to hear about Jesus in a way that
                fits their age, and to know other kids who are doing the same.
              </p>
              <p>
                Bring them with you at 10am. The team will help you find the right group, and you
                can collect them at the end of the service.
              </p>
            </div>
          </div>
          <aside className="bg-leaf-wash p-6 md:p-8">
            <p className={`${eyebrow} text-leaf-deep`}>Child safety</p>
            <h2 className={`${headingSm} mt-3 mb-3`}>Their safety comes first</h2>
            <p>
              The safety and wellbeing of children and young people is everyone’s responsibility,
              and abuse is never tolerated.
            </p>
          </aside>
        </div>
      </Container>
    </>
  );
}
