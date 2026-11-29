import { PageIntro } from "../components/PageIntro";
import { campus, photos } from "../site";

export function Story() {
  return (
    <>
      <PageIntro
        eyebrow="Our story"
        title="Planted in Blacktown"
        lede="Oak City is a church for the suburb we live in. We want Blacktown to know the good news of Jesus, and to find a community that takes that seriously."
      />

      <section className="wrap story-teaser story-page">
        <div className="portrait-frame">
          <img
            src={photos.pastors}
            alt="Charlie and Jess Burke smiling outdoors"
            width={400}
            height={400}
          />
        </div>
        <div>
          <p className="eyebrow">Campus pastors</p>
          <h2 className="script">Charlie and Jess Burke</h2>
          <p>
            Charlie and Jess, along with their three children, live and minister in Blacktown,
            Western Sydney. They love this region, and they serve with a team that is serious
            about sharing Jesus with it.
          </p>
          <p>And yes — there is a golden retriever. His name is Sonny.</p>
          <p>
            <a href={`mailto:${campus.email}`}>{campus.email}</a>
          </p>
        </div>
      </section>

      <ol className="timeline wrap">
        <li>
          <span>2019</span>
          <h2>The plant</h2>
          <p>Charlie and Jess planted Oak City in Blacktown, starting a church in the suburb they call home.</p>
        </li>
        <li>
          <span>2023</span>
          <h2>Crossway</h2>
          <p>
            Oak City formally became part of the Crossway family of churches, still gathered in
            western Sydney and still led locally.
          </p>
        </li>
        <li>
          <span>Now</span>
          <h2>Sunday at the school</h2>
          <p>
            We meet at Blacktown West Public School — coffee at 9:40, church at 10 — with kids,
            youth, and a community that keeps making room.
          </p>
        </li>
      </ol>

      <section className="wrap prose-block single">
        <div>
          <h2>Part of a wider family</h2>
          <p>
            Crossway is a family of churches across Victoria and New South Wales. Oak City is
            the Blacktown campus. We share a mission, and we keep a local team, a local
            gathering, and a local address.
          </p>
          <a className="btn" href={campus.crossway} target="_blank" rel="noreferrer">
            Visit Crossway
          </a>
        </div>
      </section>
    </>
  );
}
