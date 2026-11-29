import { PageIntro } from "../components/PageIntro";
import { campus, photos } from "../site";

export function Youth() {
  return (
    <>
      <PageIntro
        eyebrow="Oak City Youth"
        title="Youth"
        lede="A weekly night for teenagers during school term. Dinner together, games, and conversations about life and faith. Wherever you’re at, you can belong here."
      />

      <figure className="feature wrap">
        <img
          src={photos.youth}
          alt="Oak City youth grouped together on a coastal lookout"
          width={1600}
          height={900}
        />
      </figure>

      <ul className="facts wrap">
        <li>
          <p className="eyebrow">When</p>
          <strong className="script">6:30pm</strong>
          <p>Weekly in school term, until 8:15pm.</p>
        </li>
        <li>
          <p className="eyebrow">Where</p>
          <strong className="script">Westpoint</strong>
          <p>Community Room, Westpoint, Blacktown.</p>
        </li>
        <li>
          <p className="eyebrow">Who</p>
          <strong className="script">Teenagers</strong>
          <p>Come as you are. Questions are welcome.</p>
        </li>
      </ul>

      <section className="wrap story-teaser story-page">
        <div className="youth-mark" aria-hidden="true">
          <span>Youth</span>
        </div>
        <div>
          <p className="eyebrow">Youth pastor</p>
          <h2 className="script">Jordan Wass</h2>
          <p>
            Jordan leads Oak City Youth. If your teenager is thinking about coming, write to
            him or the campus team and we’ll help you land.
          </p>
          <p className="contact-links">
            <a href={`mailto:${campus.youthEmail}`}>{campus.youthEmail}</a>
            <a href={`mailto:${campus.email}`}>{campus.email}</a>
            <a href={campus.youthInstagram} target="_blank" rel="noreferrer">
              Instagram · oak.youth
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
