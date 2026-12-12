import { Container } from "../components/Container";
import { FirstScreen } from "../components/FirstScreen";
import { PageIntro } from "../components/PageIntro";
import { campus, photos } from "../site";
import { eyebrow, headingSm, script, textLink } from "../ui";

const chapters = [
  {
    when: "2019",
    title: "The plant",
    text: "Charlie and Jess planted Oak City in Blacktown, starting a church in the city and region they call home.",
  },
  {
    when: "Now",
    title: "Sunday at the school",
    text: "We meet at Blacktown West Public School — coffee at 9:40, church at 10 — with kids, youth, and a community that keeps making room.",
  },
];

const copy =
  "flex min-h-[calc(100svh-var(--header-h))] flex-col justify-center px-5 py-12 md:order-2 md:min-h-0 md:py-16 md:pr-[max(1.25rem,calc((100vw-1120px)/2))] md:pl-12";

export function Story() {
  return (
    <>
      <FirstScreen className="md:grid md:grid-cols-[minmax(240px,380px)_minmax(0,1fr)] md:items-center">
        <div className={copy}>
          <PageIntro
            bare
            eyebrow="Our story"
            title="Planted in Blacktown"
            lede="Oak City is a church for the city and region of Blacktown. We want Blacktown to know the good news of Jesus, and to find a community that takes that seriously."
          />
        </div>
        <figure className="flex items-center px-5 pb-12 md:h-full md:py-16 md:pr-10 md:pl-[max(1.25rem,calc((100vw-1120px)/2))]">
          <div className="w-full bg-cream p-3 shadow-[14px_14px_0_var(--color-oak)]">
            <img
              src={photos.pastors}
              alt="Charlie and Jess Burke smiling outdoors"
              width={400}
              height={520}
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
        </figure>
      </FirstScreen>

      <Container className="py-16 md:py-24">
        <div className="max-w-prose space-y-4">
          <p className={eyebrow}>Pastors</p>
          <h2 className={`${script} text-[clamp(3rem,5vw,4.5rem)]`}>Charlie and Jess Burke</h2>
          <p>
            Charlie and Jess, along with their three children, live and minister in Blacktown,
            Western Sydney. They love this region, and they serve with a team that is serious about
            sharing Jesus with it.
          </p>
          <p>
            And yes — there are two dogs. Sonny is the golden retriever, and Millie is with them
            too.
          </p>
          <p>
            <a className={textLink} href={`mailto:${campus.email}`}>
              {campus.email}
            </a>
          </p>
        </div>
      </Container>

      <Container className="pb-16 md:pb-24">
        <ol className="m-0 list-none p-0">
          {chapters.map((chapter) => (
            <li
              key={chapter.when}
              className="grid gap-3 border-t border-line py-6 last:border-b md:grid-cols-[7rem_minmax(0,1fr)] md:gap-8"
            >
              <span className="font-semibold tracking-[0.08em] text-oak-deep">{chapter.when}</span>
              <div>
                <h2 className={`${headingSm} mb-2`}>{chapter.title}</h2>
                <p className="max-w-prose text-ink-soft">{chapter.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </>
  );
}
