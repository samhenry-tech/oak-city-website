import { useEffect } from "react";
import { Container } from "../components/Container";
import { FirstScreen } from "../components/FirstScreen";
import { PageIntro } from "../components/PageIntro";
import { eyebrow, heading, headingSm, script } from "../ui";

const details = [
  { label: "Account name", value: "Oak City Church Oak City" },
  { label: "BSB", value: "704-922" },
  { label: "Account number", value: "100022941" },
] as const;

export function Give() {
  useEffect(() => {
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex, nofollow";
    document.head.appendChild(robots);
    return () => {
      robots.remove();
    };
  }, []);

  return (
    <>
      <FirstScreen className="flex flex-col justify-center py-10">
        <Container>
          <div className="grid items-start gap-10 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:gap-16">
            <PageIntro
              bare
              eyebrow="Giving"
              title="Give"
              lede="Oak City Church teaches and flourishes due to the generosity and patronage of followers of Jesus."
            />
            <aside className="bg-cream p-6 md:p-8">
              <p className={eyebrow}>Bank transfer</p>
              <h2 className={`${headingSm} mt-3 mb-6`}>Account details</h2>
              <dl className="divide-y divide-line border-y border-line">
                {details.map((item) => (
                  <div
                    key={item.label}
                    className="py-3 md:flex md:items-baseline md:justify-between md:gap-6"
                  >
                    <dt className={`${eyebrow} text-oak-deep`}>{item.label}</dt>
                    <dd className="mt-1 font-semibold md:mt-0 md:text-right">{item.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-ink-soft">Tithe.ly will also be available in the new year.</p>
            </aside>
          </div>
        </Container>
      </FirstScreen>

      <Container className="py-16 md:py-24">
        <div className="max-w-prose space-y-4">
          <p className={eyebrow}>Discipleship</p>
          <h2 className={`${script} text-[clamp(3rem,5vw,4.5rem)]`}>
            Honour Jesus with everything
          </h2>
          <p>
            If you are a regular part of Oak City Church, we encourage all of life discipleship,
            including our finances. Jesus teaching “where your treasure is, there your heart is
            also”.
          </p>
          <p>
            We want to be a people that honour Jesus with everything, and make possible the ability
            for many more experience the hope, joy, love and peace that is available in him.
          </p>
        </div>
      </Container>

      <Container className="pb-16 md:pb-24">
        <div className="bg-ink p-6 text-white md:p-10">
          <p className={`${eyebrow} text-oak-light`}>Coming soon</p>
          <h2 className={`${heading} mt-3 mb-4 text-white`}>Tithe.ly in the new year</h2>
          <p className="max-w-xl text-white/80">
            For now, gifts can be made by bank transfer using the account details above.
          </p>
        </div>
      </Container>
    </>
  );
}
