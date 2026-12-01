import { Link } from "react-router-dom";
import { Events } from "../components/Events";
import { PageIntro } from "../components/PageIntro";
import { campus } from "../site";

export function WhatsOn() {
  return (
    <>
      <PageIntro
        eyebrow="Calendar"
        title="What’s on"
        lede="The same rhythms, most weeks. Sunday morning in Blacktown, and youth in term time."
      />

      <section className="wrap gatherings page-gatherings">
        <Events />
      </section>

      <section className="wrap notes">
        <article id="pub-carols">
          <h2>Pub carols</h2>
          <p>
            Sunday 6 December, 3pm at Blacktown Tavern, 81 Kildare Road. An afternoon of
            Christmas carols and good company. Bring family, neighbours, and mates — regulars,
            and anyone who just wants to sing.
          </p>
          <a className="link-arrow" href={campus.tavern.maps} target="_blank" rel="noreferrer">
            Open in Google Maps
          </a>
        </article>
        <article id="worship-note">
          <h2>Sunday worship</h2>
          <p>
            10am at Blacktown West Public School, Lancaster Street. Doors and coffee from
            9:40am. Kids runs at the same time.
          </p>
          <Link className="link-arrow" to="/sundays">
            Come and join us
          </Link>
        </article>
        <article>
          <h2>Youth night</h2>
          <p>
            School terms, 6:30–8:15pm, Community Room at Westpoint. Dinner is part of the
            night. Check with Jordan before a first visit if you’d like someone to meet you.
          </p>
          <Link className="link-arrow" to="/youth">
            Youth
          </Link>
        </article>
      </section>
    </>
  );
}
