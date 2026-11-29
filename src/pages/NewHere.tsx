import { Link } from "react-router-dom";
import { PageIntro } from "../components/PageIntro";
import { campus } from "../site";

const steps = [
  {
    n: "01",
    title: "Come on Sunday",
    text: "Arrive from 9:40am for coffee. The gathering starts at 10am at Blacktown West Public School.",
  },
  {
    n: "02",
    title: "Say hello",
    text: "You won’t be asked to stand up or introduce yourself. Grab a coffee and talk to whoever’s nearest — or just watch.",
  },
  {
    n: "03",
    title: "Take a next step",
    text: "Stay for kids, come to youth, or email us. We’ll help you find people and a place to belong.",
  },
];

export function NewHere() {
  return (
    <>
      <PageIntro
        eyebrow="New here"
        title="There’s room"
        lede="No matter where you are on the journey, you’re welcome at Oak City. You don’t have to have it figured out."
      />

      <ol className="steps wrap">
        {steps.map((step) => (
          <li key={step.n}>
            <span>{step.n}</span>
            <h2>{step.title}</h2>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>

      <section className="wrap cards">
        <article>
          <p className="eyebrow">People</p>
          <h2 className="script">Meet Charlie and Jess</h2>
          <p>Our campus pastors live here in Blacktown, and they’d love to know you’re around.</p>
          <Link className="link-arrow" to="/story">
            Our story
          </Link>
        </article>
        <article className="wash-leaf">
          <p className="eyebrow leaf">Families</p>
          <h2 className="script">Bring the kids</h2>
          <p>Crossway Kids runs during the 10am service, from babies to the end of primary school.</p>
          <Link className="link-arrow" to="/kids">
            Kids
          </Link>
        </article>
        <article>
          <p className="eyebrow">Students</p>
          <h2 className="script">Youth</h2>
          <p>A weekly night in term time for teenagers. Dinner, games, and real conversation.</p>
          <Link className="link-arrow" to="/youth">
            Youth
          </Link>
        </article>
      </section>

      <section className="wrap connect-panel">
        <div>
          <p className="eyebrow on-dark">Write to us</p>
          <h2 className="script">We’ll look out for you</h2>
          <p>
            Tell us you’re coming and a little about you. We’ll reply from the campus team at{" "}
            <a href={`mailto:${campus.email}`}>{campus.email}</a>.
          </p>
        </div>
        <a className="btn" href={`mailto:${campus.email}`}>
          Email the team
        </a>
      </section>
    </>
  );
}
