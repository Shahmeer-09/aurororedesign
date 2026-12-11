import Image from "next/image";
import { KineticNavigation } from "@/components/ui/sterling-gate-kinetic-navigation";
import { sessionHref, sessions } from "../services/sessions";
import { bookingAnchor, siteLinks } from "../site-links";

export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  return (
    <header className={`gate-header ${overlay ? "gate-overlay" : ""}`}>
      <a href="/" aria-label="Aurora Luna Star home">
        {overlay ? (
          <Image
            className="gate-wordmark"
            src="/aurora/aurora-logo-header5.png"
            width={867}
            height={117}
            alt=""
          />
        ) : (
          <Image src="/aurora/logogold.png" width={48} height={48} alt="" />
        )}
      </a>
      <KineticNavigation />
    </header>
  );
}

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/auroralunastar/",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/auroralunastar1111/",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCn2jrsR8VjC3h6rBUQDmngA/videos",
  },
  {
    label: "Yelp",
    href: "https://www.yelp.com/biz/aurora-luna-star-sedona",
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="journal journal-footer">
      <div className="concept-footer concept-wrap">
        <nav className="concept-footer-grid" aria-label="Footer navigation">
          <div className="concept-footer-brand">
            <a href="/" aria-label="Aurora Luna Star home">
              <Image
                src="/aurora/aurora-logo-header5.png"
                width={867}
                height={117}
                alt=""
              />
            </a>
            <p>Alchemy ~ Alignment ~ Ascension.</p>
            <p>
              Interdimensional Channel and Soul Vibrational Alchemist, based in
              Sedona.
            </p>
          </div>
          <div>
            <h2>Explore</h2>
            <a href={siteLinks.about}>About Aurora</a>
            <a href={siteLinks.starseeds}>Starseeds</a>
            <a href={siteLinks.products}>Shop</a>
            <a href={siteLinks.media}>Media</a>
            <a href={siteLinks.partnerships}>Partnerships</a>
            <a href="/#retreat">Retreat</a>
          </div>
          <div>
            <h2>Sessions</h2>
            <a href={siteLinks.services}>All Sessions</a>
            {sessions.map(({ id, name }) => (
              <a key={name} href={sessionHref(id)}>
                {name}
              </a>
            ))}
            <a href="/#meditation">Free Fear Clear Meditation</a>
          </div>
          <div>
            <h2>Connect</h2>
            {socials.map(({ label, href }) => (
              <a key={label} href={href}>
                {label}
              </a>
            ))}
            <a href={siteLinks.contact}>Contact</a>
            <a href={bookingAnchor}>Book a Session</a>
          </div>
        </nav>
        <div className="concept-footer-credit">
          <p>© 2026 Aurora Luna Star. All rights reserved.</p>
          <a className="concept-footer-top" href="#top">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
