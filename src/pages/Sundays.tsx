import { Link } from "react-router-dom";
import { PageIntro } from "../components/PageIntro";
import { campus, photos } from "../site";

export function Sundays() {
  return (
    <>
      <PageIntro
        eyebrow="Plan your visit"
        title="Sundays"
        lede="Join us at 10am. We open the doors early for coffee, then gather to worship and hear the Bible taught. You don’t need to know anyone to belong here."
      />

      <ul className="facts wrap">
        <li>
          <p className="eyebrow">When</p>
          <strong className="script">10am</strong>
          <p>Coffee from 9:40am, every Sunday.</p>
        </li>
        <li>
          <p className="eyebrow">Where</p>
          <strong className="script">Blacktown</strong>
          <p>Blacktown West Public School, Lancaster Street.</p>
        </li>
        <li>
          <p className="eyebrow">Kids</p>
          <strong className="script">All ages</strong>
          <p>Crossway Kids runs during the service, babies to grade 6.</p>
        </li>
      </ul>

      <figure className="feature wrap">
        <img
          src={photos.worship}
          alt="People standing and singing together in the Oak City Sunday gathering"
          width={1920}
          height={1080}
        />
      </figure>

      <section className="wrap prose-block">
        <div>
          <h2>What to expect</h2>
          <p>
            Sundays are straightforward. There is contemporary worship, a welcome, and a talk
            from the Bible. Take part at your own pace.
          </p>
          <p>
            Arrive around 9:40 if you’d like a coffee and a conversation before we start. If
            you slip in at 10, that’s fine too. Stay afterwards — it’s the easiest way to meet
            someone.
          </p>
        </div>
        <div>
          <h2>Good to know</h2>
          <p>
            Bring the kids; they’ll be looked after during the service. If you want a heads-up
            before you walk in, email us and we’ll look out for you.
          </p>
          <p>
            <a href={`mailto:${campus.email}`}>{campus.email}</a>
          </p>
          <Link className="btn" to="/new">
            I’m new
          </Link>
        </div>
      </section>

      <section className="wrap visit-grid">
        <div>
          <p className="eyebrow">Getting here</p>
          <h2 className="script">Find us</h2>
          <p>
            Blacktown West Public School
            <br />
            Lancaster Street, Blacktown NSW
          </p>
          <a className="btn" href={campus.maps} target="_blank" rel="noreferrer">
            Get directions
          </a>
        </div>
        <div className="map-frame">
          <iframe
            title="Map showing Oak City at Blacktown West Public School"
            src={campus.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      <section className="wrap faq">
        <h2 className="script">Questions</h2>
        <details>
          <summary>Which service should I come to?</summary>
          <p>There’s one gathering: Sunday at 10am. Coffee starts at 9:40.</p>
        </details>
        <details>
          <summary>What happens during the service?</summary>
          <p>
            Sung worship, a welcome, and a talk from the Bible. It’s relaxed, and you’re free
            to take part at your own pace.
          </p>
        </details>
        <details>
          <summary>Can I bring my children?</summary>
          <p>
            Yes. Crossway Kids runs during the service for babies through grade 6.{" "}
            <Link to="/kids">See how kids works</Link>.
          </p>
        </details>
        <details>
          <summary>Where do I park?</summary>
          <p>
            The school is on Lancaster Street, Blacktown. Use the map above and follow local
            parking signs around the school on Sundays.
          </p>
        </details>
      </section>
    </>
  );
}
