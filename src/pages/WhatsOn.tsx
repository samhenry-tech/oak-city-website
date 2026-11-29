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
        lede="The same rhythms, most weeks. Sunday morning in Blacktown, youth in term time, and a Tuesday night prayer gathering you can join from home."
      />

      <section className="wrap gatherings page-gatherings">
        <Events />
      </section>

      <section className="wrap notes">
        <article id="worship-note">
          <h2>Sunday worship</h2>
          <p>
            10am at Blacktown West Public School, Lancaster Street. Doors and coffee from
            9:40am. Crossway Kids runs at the same time.
          </p>
          <Link className="link-arrow" to="/sundays">
            Plan your visit
          </Link>
        </article>
        <article>
          <h2>7:14pm prayer</h2>
          <p>
            A Crossway prayer meeting on Zoom each Tuesday evening. The joining link is kept
            on the Crossway event page so it stays current.
          </p>
          <a className="link-arrow" href={campus.prayerEvent} target="_blank" rel="noreferrer">
            Zoom details
          </a>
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
