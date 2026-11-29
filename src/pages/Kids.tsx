import { Link } from "react-router-dom";
import { PageIntro } from "../components/PageIntro";
import { campus, photos } from "../site";

export function Kids() {
  return (
    <>
      <PageIntro
        eyebrow="Children and families"
        title="Kids"
        lede="Crossway Kids runs during every Sunday service. It’s a place for children to enjoy friendship and grow in faith, from preschool through to the end of primary school."
      />

      <figure className="feature wrap">
        <img
          src={photos.kids}
          alt="Children gathered on the floor, looking at cards and books together"
          width={1800}
          height={1013}
        />
      </figure>

      <ul className="facts wrap">
        <li>
          <p className="eyebrow leaf">When</p>
          <strong className="script">Sunday</strong>
          <p>During the 10am service, about 10:00–11:45am.</p>
        </li>
        <li>
          <p className="eyebrow leaf">Who</p>
          <strong className="script">Babies–Yr 6</strong>
          <p>From the youngest children through the end of primary school.</p>
        </li>
        <li>
          <p className="eyebrow leaf">Where</p>
          <strong className="script">With us</strong>
          <p>On site at Blacktown West Public School while church meets.</p>
        </li>
      </ul>

      <section className="wrap prose-block">
        <div>
          <h2>Partnering with parents</h2>
          <p>
            We want to walk with parents as you disciple your kids. Sunday is one hour in a
            whole week of family life — a chance for children to hear about Jesus in a way that
            fits their age, and to know other kids who are doing the same.
          </p>
          <p>
            Bring them with you at 10am. The team will help you find the right group, and you
            can collect them at the end of the service.
          </p>
          <Link className="btn" to="/sundays">
            Sunday details
          </Link>
        </div>
        <aside className="safety">
          <p className="eyebrow leaf">Child safety</p>
          <h2>Their safety comes first</h2>
          <p>
            Oak City follows Crossway’s child safety commitment. The safety and wellbeing of
            children and young people is everyone’s responsibility, and abuse is never
            tolerated.
          </p>
          <a href={campus.childSafety} target="_blank" rel="noreferrer">
            Read the child safety commitment
          </a>
        </aside>
      </section>
    </>
  );
}
