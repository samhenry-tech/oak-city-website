import { ArrowLink } from "../components/ArrowLink";
import { Container } from "../components/Container";
import { Events } from "../components/Events";
import { FirstScreen } from "../components/FirstScreen";
import { PageIntro } from "../components/PageIntro";
import { campus } from "../site";
import { headingSm } from "../ui";

export function WhatsOn() {
  return (
    <>
      <FirstScreen className="flex flex-col justify-center py-10">
        <Container>
          <PageIntro
            bare
            eyebrow="Calendar"
            title="What’s on"
            lede="The same rhythms, most weeks. Sunday morning in Blacktown, youth in term time, and LifeGroups through the week."
          />
          <div className="mt-8">
            <Events />
          </div>
        </Container>
      </FirstScreen>

      <Container className="py-16 md:py-24">
        <div className="grid items-stretch gap-8 desk:grid-cols-3">
          <article
            id="pub-carols"
            className="flex scroll-mt-[calc(var(--header-h)+1rem)] flex-col border-t-2 border-ink pt-4"
          >
            <h2 className={`${headingSm} mb-3`}>Pub carols</h2>
            <p className="flex-1 text-ink-soft">
              Sunday 6 December, 3pm at Blacktown Tavern, 81 Kildare Road. An afternoon of Christmas
              carols and good company. Bring family, neighbours, and mates — regulars, and anyone
              who just wants to sing.
            </p>
            <ArrowLink href={campus.tavern.maps} className="mt-5">
              Open in Google Maps
            </ArrowLink>
          </article>
          <article
            id="worship-note"
            className="flex scroll-mt-[calc(var(--header-h)+1rem)] flex-col border-t-2 border-ink pt-4"
          >
            <h2 className={`${headingSm} mb-3`}>Sunday Service</h2>
            <p className="flex-1 text-ink-soft">
              10am at Blacktown West Public School, Lancaster Street. Doors and coffee from 9:40am.
              Kids runs at the same time.
            </p>
            <ArrowLink to="/sundays" className="mt-5">
              Come and join us
            </ArrowLink>
          </article>
          <article
            id="lifegroups"
            className="flex scroll-mt-[calc(var(--header-h)+1rem)] flex-col border-t-2 border-ink pt-4"
          >
            <h2 className={`${headingSm} mb-3`}>LifeGroups</h2>
            <p className="flex-1 text-ink-soft">
              Small groups through the week. Reach out if you’d like to join one.
            </p>
            <ArrowLink href={`mailto:${campus.email}`} className="mt-5">
              Email the team
            </ArrowLink>
          </article>
          <article className="flex flex-col border-t-2 border-ink pt-4">
            <h2 className={`${headingSm} mb-3`}>Youth night</h2>
            <p className="flex-1 text-ink-soft">
              School terms, 6:30–8:15pm, Community Room at Westpoint. Dinner is part of the night.
              Check with Jordan before a first visit if you’d like someone to meet you.
            </p>
            <ArrowLink to="/youth" className="mt-5">
              Youth
            </ArrowLink>
          </article>
        </div>
      </Container>
    </>
  );
}
