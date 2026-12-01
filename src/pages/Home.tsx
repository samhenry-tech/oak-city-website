import { Link } from "react-router-dom";
import { Events } from "../components/Events";
import { PhotoLink } from "../components/PhotoLink";
import { campus, photos } from "../site";
import { usePageTitle } from "../usePageTitle";

export function Home() {
  usePageTitle("Oak City Church", true);

  return (
    <>
      <div className="opening">
        <div className="fold">
          <section className="hero" aria-label="Welcome">
            <img
              src={photos.worship}
              alt="The Oak City congregation gathered for worship at Blacktown West Public School"
              width={1920}
              height={1080}
            />
            <div className="hero-copy">
              <h1>
                <span className="script">Welcome</span>
                <span className="statement">A home in the heart of Blacktown</span>
              </h1>
              <nav className="hero-socials" aria-label="Social">
                <a href={campus.instagram} target="_blank" rel="noreferrer">
                  <span className="sr-only">Instagram</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
                    <circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.7" />
                    <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
                  </svg>
                </a>
                <a href={campus.facebook} target="_blank" rel="noreferrer">
                  <span className="sr-only">Facebook</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M14.2 8.4V6.9c0-.7.4-.9 1.1-.9H17V3.4h-2.2C12.2 3.4 11 4.7 11 6.8v1.6H9v2.6h2V20.6h3.2v-9.6h2.2l.4-2.6h-2.6z"
                    />
                  </svg>
                </a>
              </nav>
            </div>
          </section>

          <section className="come-along" aria-labelledby="come-along-title">
            <h2 id="come-along-title" className="script come-title">
              Come Along
            </h2>
            <div className="come-panels">
              <article className="visit-panel service-panel">
                <div className="panel-copy">
                  <div className="panel-head">
                    <p className="eyebrow">Sunday service</p>
                    <Link className="more-info" to="/sundays">
                      More info
                    </Link>
                  </div>
                  <p>10am (free coffee from 9:40am)</p>
                  <address>
                    <a className="place-link" href={campus.maps} target="_blank" rel="noreferrer">
                      <strong>Blacktown West Public School</strong>
                      <br />
                      Lancaster Street, Blacktown NSW
                    </a>
                  </address>
                  <p className="panel-note">There’s room for you.</p>
                </div>
                <div className="themed-map">
                  <iframe
                    title="Map of the Sunday service at Blacktown West Public School"
                    src={campus.mapEmbed}
                    loading="eager"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </article>
              <article className="visit-panel carols-panel" id="carols">
                <div className="panel-copy">
                  <div className="panel-head">
                    <p className="eyebrow">Christmas – Pub carols</p>
                    <Link className="more-info" to="/whats-on#pub-carols">
                      More info
                    </Link>
                  </div>
                  <p>
                    {campus.carols.when} · {campus.carols.time}
                  </p>
                  <address>
                    <a
                      className="place-link"
                      href={campus.tavern.maps}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <strong>{campus.tavern.name}</strong>
                      <br />
                      {campus.tavern.address}
                    </a>
                  </address>
                  <p className="panel-note">Bring family neighbours and mates</p>
                </div>
                <div className="themed-map">
                  <iframe
                    title="Map of Christmas pub carols at Blacktown Tavern"
                    src={campus.tavern.mapEmbed}
                    loading="eager"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </article>
            </div>
          </section>
        </div>
      </div>

      <section className="block bleed">
        <PhotoLink
          to="/sundays"
          src={photos.worship}
          title="Sundays"
          position="center 28%"
        />
        <div className="band">
          <h2>Join us on Sunday</h2>
          <p>
            Coffee is on from 9:40am, and church starts at 10am at Blacktown West Public
            School on Lancaster Street. Everyone is welcome.
          </p>
          <Link className="btn" to="/sundays">
            Come and join us
          </Link>
        </div>
      </section>

      <section className="block split">
        <Link to="/new" className="type-panel">
          <span className="eyebrow on-dark">Start here</span>
          <span className="script">I’m new</span>
        </Link>
        <div className="band band-end">
          <h2>New to Oak City?</h2>
          <p>
            Whether you’re new to the west, exploring faith, or looking for a church to call
            home, we’d love to help you get connected.
          </p>
          <Link className="btn" to="/new">
            Get connected
          </Link>
        </div>
      </section>

      <section className="wrap story-teaser story-flip">
        <div className="portrait-frame">
          <img
            src={photos.pastors}
            alt="Charlie and Jess Burke, Oak City pastors"
            width={400}
            height={400}
          />
        </div>
        <div>
          <p className="eyebrow">Pastors</p>
          <h2 className="script">Charlie and Jess</h2>
          <p>
            Charlie and Jess Burke live in Blacktown with their three children. They planted
            Oak City in 2019. Ask them about Sonny, their golden retriever.
          </p>
          <Link className="btn" to="/story">
            Our story
          </Link>
        </div>
      </section>

      <section className="block bleed">
        <PhotoLink to="/youth" src={photos.youth} title="Youth" position="center 40%" />
        <div className="band">
          <h2>Youth</h2>
          <p>
            Weekly during school terms, 6:30–8:15pm at Westpoint. Dinner, games, and room to
            ask the big questions.
          </p>
          <Link className="btn" to="/youth">
            Come along
          </Link>
        </div>
      </section>

      <section className="block bleed">
        <PhotoLink to="/kids" src={photos.kids} title="Kids" position="center center" />
        <div className="band band-end">
          <h2>Kids</h2>
          <p>
            Kids runs during the Sunday service, from babies through the end of primary
            school. Faith, friendship, and a team that partners with parents.
          </p>
          <Link className="btn" to="/kids">
            For families
          </Link>
        </div>
      </section>

      <section className="wrap gatherings">
        <div className="section-head">
          <h2 className="script">What’s on</h2>
          <Link className="link-arrow" to="/whats-on">
            Full calendar
          </Link>
        </div>
        <Events />
      </section>
    </>
  );
}
