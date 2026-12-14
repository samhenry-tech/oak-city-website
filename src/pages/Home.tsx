import { Link } from "react-router-dom";
import { ArrowLink } from "../components/ArrowLink";
import { Container } from "../components/Container";
import { Events } from "../components/Events";
import { MapEmbed } from "../components/MapEmbed";
import { HeroTitleImage } from "../components/HeroTitleImage";
import { LeftRightSplit, RightLeftSplit, SplitContent } from "../components/LeftRightSplit";
import { HomeBanner } from "../components/organisms/HomeBanner";
import { HomePageCard } from "../components/organisms/HomePageCard";
import { Place } from "../components/Place";
import { campus, photos } from "../site";
import { btn, eyebrow, heading, script } from "../ui";
import { usePageTitle } from "../usePageTitle";

const frame = "bg-cream p-3 shadow-[14px_14px_0_var(--color-oak)] mr-[14px]";

export function Home() {
  usePageTitle("Oak City Church", true);

  return (
    <>
      <section className="flex flex-col gap-10 md:gap-15 ">
        <div className="bg-cream ">
          <section
            id="above-the-fold"
            className=" md:mx-auto md:grid md:h-[calc(100svh-var(--header-h))] md:w-full md:max-w-[1160px] md:grid-cols-2 md:grid-rows-[auto_auto_minmax(0,1fr)] md:gap-x-5 md:px-5 pb-5 place-items-center"
          >
            <div className="flex h-[calc(100svh-var(--header-h))] w-full flex-col overflow-hidden md:contents">
              <HomeBanner />
              <h2
                id="come-along-title"
                className={`${script} shrink-0 px-5 pt-3 pb-4 text-center text-[clamp(2.25rem,4vw,3.5rem)] leading-none md:col-span-2 md:px-0 md:pt-4 md:pb-5`}
              >
                Come Along
              </h2>
              <HomePageCard
                className="min-h-0 flex-1 md:col-start-1 md:row-start-3"
                tone="light"
                title="Sunday service"
                link="/sundays"
              >
                <p>10am (free coffee from 9:40am)</p>
                <Place
                  name="Blacktown West Public School"
                  location="Lancaster Street, Blacktown NSW"
                  href={campus.maps}
                />
                <div className="mt-3 min-h-0 flex-1">
                  <MapEmbed
                    title="Map of the Sunday service at Blacktown West Public School"
                    src={campus.mapEmbed}
                    cropped
                    loading="eager"
                    className="h-full min-h-0"
                  />
                </div>
              </HomePageCard>
            </div>
            <HomePageCard
              id="christmas"
              className="md:col-start-2 md:row-start-3 md:min-h-0"
              tone="dark"
              title="Christmas Season"
              link="/sundays"
            >
              <strong>Final Sunday Service of 2026</strong>
              <p>20th December</p>
              <br />
              <strong>No services on Christmas Day or Boxing Day</strong>
              <br />
              <strong>First Sunday Service of 2027</strong>
              <p>10th January</p>
            </HomePageCard>
          </section>
        </div>

        <LeftRightSplit>
          <HeroTitleImage to="/sundays" src={photos.band} title="Sundays" />
          <SplitContent>
            <h2 className={`${heading} mb-3`}>Join us on Sunday</h2>
            <p className="mb-6 text-ink-soft">
              Coffee is on from 9:40am, and church starts at 10am at Blacktown West Public School on
              Lancaster Street. Everyone is welcome.
            </p>
            <Link className={btn} to="/sundays">
              Come and join us
            </Link>
          </SplitContent>
        </LeftRightSplit>

        <RightLeftSplit>
          <SplitContent className="bg-paper">
            <h2 className={`${heading} mb-4`}>New to Oak City?</h2>
            <p className="mb-7 text-lg leading-relaxed text-ink-soft">
              Whether you’re new to the west, exploring faith, or looking for a church to call home,
              we’d love to help you get connected.
            </p>
            <Link className={btn} to="/new">
              Get connected
            </Link>
          </SplitContent>
          <HeroTitleImage to="/new" src={photos.imNew} title="I’m new" />
        </RightLeftSplit>

        <LeftRightSplit>
          <SplitContent>
            <div className="max-w-xl">
              <p className={eyebrow}>Pastors</p>
              <h2 className={`${script} mt-3 text-[clamp(3.2rem,6vw,5rem)]`}>Charlie and Jess</h2>
              <p className="mt-4 max-w-prose text-ink-soft">
                Charlie and Jess Burke live in Blacktown with their three children. They planted Oak
                City in 2019. Ask them about their dogs, Sonny and Millie.
              </p>
              <Link className={`${btn} mt-6`} to="/story">
                Our story
              </Link>
            </div>
          </SplitContent>
          <div className="flex h-full flex-col justify-center px-5 md:px-10">
            <div className={`${frame} w-full md:ml-auto md:max-w-[360px]`}>
              <img
                src={photos.pastors}
                alt="Charlie and Jess Burke, Oak City pastors"
                width={400}
                height={400}
                className="aspect-square w-full object-cover"
              />
            </div>
          </div>
        </LeftRightSplit>

        <LeftRightSplit>
          <HeroTitleImage to="/youth" src={photos.youth} title="Youth" position="center 40%" />
          <SplitContent>
            <h2 className={`${heading} mb-3`}>Youth</h2>
            <p className="mb-6 text-ink-soft">
              Weekly during school terms, 6:30–8:15pm at Westpoint. Dinner, games, and space to ask
              the big questions.
            </p>
            <Link className={btn} to="/youth">
              Come along
            </Link>
          </SplitContent>
        </LeftRightSplit>

        <RightLeftSplit>
          <SplitContent>
            <h2 className={`${heading} mb-3`}>Kids</h2>
            <p className="mb-6 text-ink-soft">
              Kids runs during the Sunday service, from toddlers through Year 6. Faith, friendship,
              and a team that partners with parents.
            </p>
            <Link className={btn} to="/kids">
              For families
            </Link>
          </SplitContent>
          <HeroTitleImage
            to="/kids"
            src={photos.holdingHands}
            title="Kids"
            position="center center"
          />
        </RightLeftSplit>

        <Container className="pb-16 md:pb-20">
          <div className="mb-4 flex flex-col items-start justify-between gap-4 phone:flex-row phone:items-end">
            <h2 className={`${script} text-[clamp(3.2rem,7vw,5.5rem)]`}>What’s on</h2>
            <ArrowLink to="/whats-on" className="phone:mb-3">
              Full calendar
            </ArrowLink>
          </div>
          <Events />
        </Container>
      </section>
    </>
  );
}
