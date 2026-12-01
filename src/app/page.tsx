import Image from "next/image";
import { HeroMotion } from "./_components/hero-motion";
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
        <section
          aria-labelledby="hero-title"
          className="journal-hero relative isolate grid place-items-center overflow-hidden bg-background"
        >
          <HeroMotion />
          <h1 id="hero-title">
            <Image
              className="h-auto w-[min(85vw,47rem)]"
              src="/aurora/aurora-logo.png"
              alt="Aurora Luna Star — Alchemy, Alignment, Ascension"
              width={1447}
              height={684}
              sizes="(max-width: 885px) 85vw, 752px"
              preload
            />
          </h1>
        </section>
        <div className="home-concept">
          <section className="concept-section concept-warm" id="about">
            <div className="concept-wrap concept-split concept-about">
              <figure className="concept-arch-frame">
                <Image
                  className="concept-arch"
                  src="/aurora/home-aurora.webp"
                  width={438}
                  height={527}
                  alt="Aurora standing among wildflowers and pine trees"
                  sizes="(min-width: 901px) 38vw, 90vw"
                />
              </figure>
              <div className="concept-copy">
                <h2>
                  Hello, I’m <em>Aurora.</em>
                </h2>
                <p>
                  I’m an <strong>Interdimensional Channel</strong> and Soul
                  Vibrational Alchemist. In session, I connect with the{" "}
                  <strong>9th Dimensional Collective, Aum RA Ha Nu</strong>, and
                  share what comes through for you.
                </p>
                <p>
                  That guidance arrives as{" "}
                  <strong>light codes through sound</strong> and as messages,
                  images, and light language. Whether you bring a question about
                  your galactic origins or a weight you’ve carried for years, we
                  start where you are.
                </p>
                <p className="concept-signature">— Aurora Luna Star</p>
                <div className="concept-actions">
                  <a className="concept-pill" href="#sessions">
                    Explore sessions <Icon name="arrow" />
                  </a>
                  <a className="concept-link" href={siteLinks.about}>
                    <Icon name="book" /> Read my story
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section className="concept-section" id="method">
            <div className="concept-wrap">
              <h2>
                My method, in <em>three movements</em>
              </h2>
              {/* <p className="concept-lede">
                Alchemy, Alignment, and Ascension shape the way I approach
                sessions, readings, and activations.
              </p> */}
              <ol className="concept-method">
                {movements.map(([name, description], index) => (
                  <li key={name}>
                    <span aria-hidden="true">0{index + 1}</span>
                    <h3>{name}</h3>
                    <p>{description}</p>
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
              <h2>
                Work with me, <em>one to one</em>
              </h2>
              <p className="concept-lede">
                Choose a private session based on what you’d like to explore.
              </p>
              <ul className="concept-cards">
                {sessions.map(({ id, name, slug, description }) => (
                  <li key={name}>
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
                  </li>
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
                <h2>
                  What would you do <em>without the weight of fear?</em>
                </h2>
                <p>
                  <strong>Fear Clear</strong> is my free 30-minute guided
                  meditation to help you make room for clarity, calm, and
                  courage.
                </p>

                <MeditationForm />
              </div>
              <div className="concept-arch-frame">
                <Image
                  className="concept-arch"
                  src="/aurora/contact-portrait.webp"
                  width={502}
                  height={744}
                  alt="Aurora standing in a sunlit meadow"
                  sizes="(min-width: 901px) 38vw, 90vw"
                />
              </div>
            </div>
          </section>

          <section className="concept-section concept-offerings" id="shop">
            <div className="concept-wrap">
              <div className="concept-shop-heading">
                <div>
                  <h2>
                    Readings <em>&amp; activations</em>
                  </h2>
                  <p className="concept-lede">
                    Explore Aurora’s recorded teachings, meditations, and
                    activations.
                  </p>
                </div>
                <a
                  className="concept-link concept-view-more"
                  href={siteLinks.products}
                >
                  View more products <Icon name="arrow" />
                </a>
              </div>
              <ul className="concept-cards">
                {recordings
                  .slice(0, 3)
                  .map(({ slug, title, description, price }) => (
                    <li key={slug}>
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
                    </li>
                  ))}
              </ul>
            </div>
          </section>

          <section className="concept-section concept-retreat" id="retreat">
            <div className="concept-wrap concept-split">
              <div className="concept-copy">
                <h2>
                  Trust Yourself <em>Retreat</em>
                </h2>
                <p>
                  Three days at the foot of Mount Shasta to explore intuition,
                  discernment, and the power of your inner knowing.
                </p>
                <dl className="concept-facts">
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
                      ${deposit.price} deposit or ${retreat.price} paid in full
                    </dd>
                  </div>
                </dl>
                <div className="concept-actions">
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
                </div>
              </div>
              <Image
                className="concept-arch"
                src="/aurora/services/aurora.webp"
                width={780}
                height={1170}
                alt="Aurora playing a crystal singing bowl in the forest light"
                sizes="(min-width: 901px) 38vw, 90vw"
              />
            </div>
          </section>

          <section className="concept-section concept-light" id="testimonials">
            <div className="concept-wrap">
              <div className="concept-shop-heading">
                <h2>
                  From the people who’ve <em>sat with me</em>
                </h2>
                <a
                  className="concept-link concept-view-more"
                  href={siteLinks.about}
                >
                  <Icon name="book" /> Read full stories
                </a>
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
                <h2>
                  Your soul has already arrived. <em>Begin your journey.</em>
                </h2>
                <p>
                  You only need to remember who you already are. You don’t have
                  to do it alone.
                </p>
              </div>
              <div className="concept-close-actions">
                <a className="concept-pill" href="#sessions">
                  <Icon name="calendar" /> Book a Session
                </a>
                <a className="concept-link" href="#meditation">
                  <Icon name="sparkles" /> Start free with Fear Clear
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
