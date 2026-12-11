import Image from "next/image";
import { HeroMotion } from "./_components/hero-motion";
import { HomeMotionProvider, MotionReveal } from "./_components/home-motion";
import { Icon } from "./_components/icon";
import { MeditationForm } from "./_components/meditation-form";
import { SiteHeader } from "./_components/site-chrome";
import { TestimonialShowcase } from "./_components/testimonial-showcase";
import { testimonials } from "./about/testimonials";
import { getProductsPage } from "./products/catalog";
import { sessionHref, sessions } from "./services/sessions";
import { siteLinks } from "./site-links";

const movements = [
  [
    "Alchemy",
    "We begin with what feels heavy: fear, old patterns, or emotions you’ve been carrying. We explore what those experiences can teach you.",
  ],
  [
    "Alignment",
    "We bring attention to your body, heart, and energy, and notice where daily life could better reflect what matters to you.",
  ],
  [
    "Ascension",
    "From alignment, we make room for deeper awareness, self-trust, and a sense of connection with your multidimensional self.",
  ],
];

const sessionImages: Record<string, string> = {
  "bio-magnetic": "guided-meditation.webp",
  "heart-intelligence": "heart-meditation.webp",
  "soul-evolutionary": "singing-bowl.webp",
};

const recordingPreviews: Record<string, string> = {
  "seraphim-elohim":
    "Four gatherings on angelic activations, remembrance, and creation.",
  "galactic-gathering-alcyone":
    "Guided journeys with channeling and light language.",
  "the-changing-world-three-part-series":
    "Three sessions on grounding, heart resonance, and abundance.",
};

function OfferingImage({
  src,
  shape,
}: {
  src: string;
  shape: "tall" | "square";
}) {
  return (
    <div className="concept-card-image" data-shape={shape}>
      <Image src={src} alt="" fill sizes="(min-width: 768px) 22rem, 90vw" />
    </div>
  );
}

export default async function Home() {
  const [deposit, retreat, ...recordings] = await getProductsPage();

  return (
    <div className="journal" id="top">
      <a
        className="fixed top-3 left-3 z-10 -translate-y-[180%] bg-background px-4 py-3 text-foreground focus:translate-y-0"
        href="#main"
      >
        Skip to content
      </a>
      <SiteHeader overlay />
      <main id="main">
        <HomeMotionProvider>
          <section
            aria-labelledby="hero-title"
            className="journal-hero relative isolate grid place-items-center overflow-hidden bg-background"
          >
            <HeroMotion />
            <MotionReveal
              as="h1"
              id="hero-title"
              variant="scale"
              mount
              duration={0.65}
              delay={0.08}
            >
              <Image
                className="h-auto w-[min(85vw,47rem)]"
                src="/aurora/aurora-logo.png"
                alt="Aurora Luna Star — Alchemy, Alignment, Ascension"
                width={1447}
                height={684}
                sizes="(max-width: 885px) 85vw, 752px"
                preload
              />
            </MotionReveal>
          </section>
          <div className="home-concept">
            <section className="concept-section concept-warm" id="about">
              <div className="concept-wrap concept-split concept-about">
                <MotionReveal
                  as="figure"
                  variant="left"
                  duration={0.72}
                  className="concept-arch-frame"
                >
                  <Image
                    className="concept-arch"
                    src="/aurora/home-aurora.webp"
                    width={438}
                    height={527}
                    alt="Aurora standing among wildflowers and pine trees"
                    sizes="(min-width: 901px) 38vw, 90vw"
                  />
                </MotionReveal>
                <div className="concept-copy">
                  <MotionReveal
                    as="h2"
                    variant="right"
                    duration={0.52}
                    delay={0.04}
                  >
                    Hello, I’m <em>Aurora.</em>
                  </MotionReveal>
                  <MotionReveal
                    as="p"
                    variant="left"
                    duration={0.68}
                    delay={0.14}
                  >
                    I’m an <strong>Interdimensional Channel</strong> and Soul
                    Vibrational Alchemist. In session, I connect with the{" "}
                    <strong>9th Dimensional Collective, Aum RA Ha Nu</strong>,
                    and share what comes through for you.
                  </MotionReveal>
                  <MotionReveal
                    as="p"
                    variant="right"
                    duration={0.74}
                    delay={0.22}
                  >
                    That guidance arrives as{" "}
                    <strong>light codes through sound</strong> and as messages,
                    images, and light language. Whether you bring a question
                    about your galactic origins or a weight you’ve carried for
                    years, we start where you are.
                  </MotionReveal>
                  <MotionReveal
                    as="p"
                    variant="up"
                    duration={0.55}
                    delay={0.28}
                    className="concept-signature"
                  >
                    — Aurora Luna Star
                  </MotionReveal>
                  <MotionReveal
                    variant="up"
                    duration={0.5}
                    delay={0.34}
                    className="concept-actions"
                  >
                    <a className="concept-pill" href="#sessions">
                      Explore sessions <Icon name="arrow" />
                    </a>
                    <a className="concept-link" href={siteLinks.about}>
                      <Icon name="book" /> Read my story
                    </a>
                  </MotionReveal>
                </div>
              </div>
            </section>

            <section className="concept-section" id="method">
              <div className="concept-wrap">
                <MotionReveal as="h2" variant="left" duration={0.52}>
                  My method, in <em>three movements</em>
                </MotionReveal>
                {/* <p className="concept-lede">
                  Alchemy, Alignment, and Ascension shape the way I approach
                  sessions, readings, and activations.
                </p> */}
                <ol className="concept-method">
                  {movements.map(([name, description], index) => (
                    <li key={name}>
                      <MotionReveal
                        as="span"
                        ariaHidden
                        variant="left"
                        duration={0.46}
                        delay={index * 0.08}
                      >
                        0{index + 1}
                      </MotionReveal>
                      <MotionReveal
                        as="h3"
                        variant="left"
                        duration={0.56}
                        delay={index * 0.08 + 0.06}
                      >
                        {name}
                      </MotionReveal>
                      <MotionReveal
                        as="p"
                        variant="right"
                        duration={0.72}
                        delay={index * 0.08 + 0.12}
                      >
                        {description}
                      </MotionReveal>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            <section
              className="concept-section concept-light concept-offerings"
              id="sessions"
            >
              <div className="concept-wrap">
                <MotionReveal as="h2" variant="fade" duration={0.56}>
                  Work with me, <em>one to one</em>
                </MotionReveal>
                <MotionReveal
                  as="p"
                  variant="fade"
                  duration={0.74}
                  delay={0.12}
                  className="concept-lede"
                >
                  Choose a private session based on what you’d like to explore.
                </MotionReveal>
                <ul className="concept-cards">
                  {sessions.map(({ id, name, slug, description }, index) => (
                    <MotionReveal
                      as="li"
                      key={name}
                      variant="scale"
                      duration={0.52}
                      delay={index * 0.08}
                    >
                      <OfferingImage
                        shape="tall"
                        src={`/aurora/services/${sessionImages[slug]}`}
                      />
                      <div className="concept-card-body">
                        <h3>{name}</h3>
                        <p>{description}</p>
                      </div>
                      <div className="concept-card-action">
                        <a
                          className="concept-pill"
                          aria-label={id ? `Book ${name}` : `Ask about ${name}`}
                          href={sessionHref(id)}
                        >
                          <Icon name={id ? "calendar" : "chat"} />
                          {id ? "Book this session" : "Ask about this session"}
                        </a>
                      </div>
                    </MotionReveal>
                  ))}
                </ul>
              </div>
            </section>

            <section
              className="concept-section concept-meditation"
              id="meditation"
            >
              <div id="free-gift" className="concept-wrap concept-split">
                <div className="concept-copy">
                  <MotionReveal as="h2" variant="left" duration={0.52}>
                    What would you do <em>without the weight of fear?</em>
                  </MotionReveal>
                  <MotionReveal
                    as="p"
                    variant="right"
                    duration={0.72}
                    delay={0.12}
                  >
                    <strong>Fear Clear</strong> is my free 30-minute guided
                    meditation to help you make room for clarity, calm, and
                    courage.
                  </MotionReveal>

                  <MotionReveal variant="up" duration={0.62} delay={0.2}>
                    <MeditationForm />
                  </MotionReveal>
                </div>
                <MotionReveal
                  variant="right"
                  duration={0.78}
                  delay={0.08}
                  className="concept-arch-frame"
                >
                  <Image
                    className="concept-arch"
                    src="/aurora/contact-portrait.webp"
                    width={502}
                    height={744}
                    alt="Aurora standing in a sunlit meadow"
                    sizes="(min-width: 901px) 38vw, 90vw"
                  />
                </MotionReveal>
              </div>
            </section>

            <section className="concept-section concept-offerings" id="shop">
              <div className="concept-wrap">
                <div className="concept-shop-heading">
                  <div>
                    <MotionReveal as="h2" variant="left" duration={0.5}>
                      Readings <em>&amp; activations</em>
                    </MotionReveal>
                    <MotionReveal
                      as="p"
                      variant="left"
                      duration={0.72}
                      delay={0.1}
                      className="concept-lede"
                    >
                      Explore Aurora’s recorded teachings, meditations, and
                      activations.
                    </MotionReveal>
                  </div>
                  <MotionReveal
                    variant="right"
                    duration={0.58}
                    delay={0.12}
                    className="concept-view-more-slot"
                  >
                    <a
                      className="concept-link concept-view-more"
                      href={siteLinks.products}
                    >
                      View more products <Icon name="arrow" />
                    </a>
                  </MotionReveal>
                </div>
                <ul className="concept-cards">
                  {recordings
                    .slice(0, 3)
                    .map(({ slug, title, description, price }, index) => (
                      <MotionReveal
                        as="li"
                        key={slug}
                        variant="scale"
                        duration={0.52}
                        delay={index * 0.08}
                      >
                        <OfferingImage
                          shape="square"
                          src={`/aurora/products/${slug}.webp`}
                        />
                        <div className="concept-card-body">
                          <h3>{title}</h3>
                          <p>{recordingPreviews[slug] ?? description}</p>
                        </div>
                        <div className="concept-card-action">
                          <strong>${price}</strong>
                          <a
                            className="concept-pill"
                            href={`/products/${slug}`}
                            aria-label={`View ${title}`}
                          >
                            View product <Icon name="arrow" />
                          </a>
                        </div>
                      </MotionReveal>
                    ))}
                </ul>
              </div>
            </section>

            <section className="concept-section concept-retreat" id="retreat">
              <div className="concept-wrap concept-split">
                <div className="concept-copy">
                  <MotionReveal as="h2" variant="left" duration={0.52}>
                    Trust Yourself <em>Retreat</em>
                  </MotionReveal>
                  <MotionReveal
                    as="p"
                    variant="right"
                    duration={0.74}
                    delay={0.1}
                  >
                    Three days at the foot of Mount Shasta to explore intuition,
                    discernment, and the power of your inner knowing.
                  </MotionReveal>
                  <MotionReveal
                    as="dl"
                    variant="up"
                    duration={0.64}
                    delay={0.18}
                    className="concept-facts"
                  >
                    <div>
                      <dt>Where</dt>
                      <dd>Mount Shasta, California</dd>
                    </div>
                    <div>
                      <dt>When</dt>
                      <dd>May 15–17, 2027</dd>
                    </div>
                    <div>
                      <dt>Price</dt>
                      <dd>
                        ${deposit.price} deposit or ${retreat.price} paid in
                        full
                      </dd>
                    </div>
                  </MotionReveal>
                  <MotionReveal
                    variant="up"
                    duration={0.52}
                    delay={0.24}
                    className="concept-actions"
                  >
                    <a
                      className="concept-pill"
                      href={`/products/${retreat.slug}`}
                    >
                      View retreat details <Icon name="arrow" />
                    </a>
                    <a
                      className="concept-link"
                      href={`/products/${deposit.slug}`}
                    >
                      <Icon name="calendar" /> View deposit option
                    </a>
                  </MotionReveal>
                </div>
                <MotionReveal
                  variant="right"
                  duration={0.78}
                  delay={0.08}
                  className="concept-retreat-frame"
                >
                  <Image
                    className="concept-arch"
                    src="/aurora/services/aurora.webp"
                    width={780}
                    height={1170}
                    alt="Aurora playing a crystal singing bowl in the forest light"
                    sizes="(min-width: 901px) 38vw, 90vw"
                  />
                </MotionReveal>
              </div>
            </section>

            <section
              className="concept-section concept-light"
              id="testimonials"
            >
              <div className="concept-wrap">
                <div className="concept-shop-heading">
                  <MotionReveal as="h2" variant="left" duration={0.54}>
                    From the people who’ve <em>sat with me</em>
                  </MotionReveal>
                  <MotionReveal
                    variant="right"
                    duration={0.62}
                    delay={0.1}
                    className="concept-view-more-slot"
                  >
                    <a
                      className="concept-link concept-view-more"
                      href={siteLinks.about}
                    >
                      <Icon name="book" /> Read full stories
                    </a>
                  </MotionReveal>
                </div>
                <TestimonialShowcase
                  stories={testimonials.map((t) => ({ ...t }))}
                />
              </div>
            </section>

            <section className="concept-section concept-close">
              <Image
                className="concept-close-bg"
                src="/aurora/CTAimages/pexels-mdsnmdsnmdsn-1831234.jpg"
                alt=""
                fill
                sizes="100vw"
              />
              <div className="concept-wrap concept-close-grid">
                <div>
                  <MotionReveal as="h2" variant="fade" duration={0.58}>
                    Your soul has already arrived. <em>Begin your journey.</em>
                  </MotionReveal>
                  <MotionReveal
                    as="p"
                    variant="fade"
                    duration={0.76}
                    delay={0.14}
                  >
                    You only need to remember who you already are. You don’t
                    have to do it alone.
                  </MotionReveal>
                </div>
                <MotionReveal
                  variant="fade"
                  duration={0.6}
                  delay={0.24}
                  className="concept-close-actions"
                >
                  <a className="concept-pill" href="#sessions">
                    <Icon name="calendar" /> Book a Session
                  </a>
                  <a className="concept-link" href="#meditation">
                    <Icon name="sparkles" /> Start free with Fear Clear
                  </a>
                </MotionReveal>
              </div>
            </section>
          </div>
        </HomeMotionProvider>
      </main>
    </div>
  );
}
