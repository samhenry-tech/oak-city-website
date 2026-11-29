import { PageIntro } from "../components/PageIntro";
import { campus } from "../site";

export function Give() {
  const { giving } = campus;

  return (
    <>
      <PageIntro
        eyebrow="Gratitude and generosity"
        title="Give"
        lede="Everything we have comes from God, and giving is one way we respond. Your generosity helps Oak City serve Blacktown and support mission through Crossway."
      />

      <section className="wrap give-grid">
        <article className="give-card">
          <p className="eyebrow">Pushpay</p>
          <h2 className="script">Give online</h2>
          <p>
            One-off or regular gifts through the Oak City Pushpay page.
          </p>
          <a className="btn" href={campus.pushpay} target="_blank" rel="noreferrer">
            Give with Pushpay
          </a>
        </article>
        <article className="give-card">
          <p className="eyebrow">Direct deposit</p>
          <h2 className="script">Bank transfer</h2>
          <p>
            In the reference, include your name, the campus (Oak City), and the purpose of the
            gift.
          </p>
          <dl>
            <div>
              <dt>Account</dt>
              <dd>{giving.fund}</dd>
            </div>
            <div>
              <dt>ABN</dt>
              <dd>{giving.abn}</dd>
            </div>
            <div>
              <dt>BSB</dt>
              <dd>{giving.bsb}</dd>
            </div>
            <div>
              <dt>Account number</dt>
              <dd>{giving.account}</dd>
            </div>
          </dl>
        </article>
      </section>

      <section className="wrap give-note">
        <p>
          Oak City giving is received into the Crossway General Fund, which includes mission.
          Naming the campus in your reference helps the team attribute your gift.
        </p>
      </section>
    </>
  );
}
