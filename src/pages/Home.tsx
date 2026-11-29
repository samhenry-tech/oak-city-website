import { Link } from "react-router-dom";
import { Events } from "../components/Events";
import { PhotoLink } from "../components/PhotoLink";
import { photos } from "../site";
import { usePageTitle } from "../usePageTitle";

export function Home() {
  usePageTitle("Oak City Church", true);

  return (
    <>
      <section className="hero" aria-label="Welcome">
        <img
          src={photos.worship}
          alt="The Oak City congregation gathered for worship at Blacktown West Public School"
          width={1920}
          height={1080}
        />
        <div className="hero-copy">
          <p className="eyebrow on-dark">Sunday 10am · Blacktown</p>
          <h1>
            <span className="script">Welcome</span>
            <span className="statement">A home in the heart of Blacktown</span>
          </h1>
          <p className="hero-lede">
            Living and growing in the light of Jesus. There’s room for you.
          </p>
          <Link className="btn" to="/sundays">
            Plan your visit
          </Link>
        </div>
      </section>

      <section className="welcome">
        <h2 className="script">Welcome to Oak City</h2>
        <p>
          A church in the heart of Blacktown. Contemporary worship, honest preaching, and a
          community that is glad you came.
        </p>
      </section>

      <section className="block">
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
            Plan your visit
          </Link>
        </div>
      </section>

      <section className="block">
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

      <section className="wrap story-teaser">
        <div className="portrait-frame">
          <img
            src={photos.pastors}
            alt="Charlie and Jess Burke, Oak City campus pastors"
            width={400}
            height={400}
          />
        </div>
        <div>
          <p className="eyebrow">Campus pastors</p>
          <h2 className="script">Charlie and Jess</h2>
          <p>
            Charlie and Jess Burke live in Blacktown with their three children. They planted
            Oak City in 2019, and in 2023 the church joined the Crossway family. Ask them
            about Sonny, their golden retriever.
          </p>
          <Link className="btn" to="/story">
            Our story
          </Link>
        </div>
      </section>

      <section className="block">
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

      <section className="block">
        <PhotoLink to="/kids" src={photos.kids} title="Kids" position="center center" />
        <div className="band band-end">
          <h2>Kids</h2>
          <p>
            Crossway Kids runs during the Sunday service, from babies through the end of
            primary school. Faith, friendship, and a team that partners with parents.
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

      <section className="give-banner">
        <div className="wrap">
          <h2 className="script">Give</h2>
          <p>Generosity keeps Oak City serving Blacktown, and the mission beyond it.</p>
          <Link className="btn btn-ink" to="/give">
            Give
          </Link>
        </div>
      </section>
    </>
  );
}
