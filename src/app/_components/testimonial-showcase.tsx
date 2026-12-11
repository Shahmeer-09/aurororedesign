"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { MotionReveal } from "./home-motion";

type Story = {
  name: string;
  role: string;
  image: string;
  excerpt: string;
  paragraphs: readonly string[];
};

const INTERVAL = 8000;

export function TestimonialShowcase({ stories }: { stories: Story[] }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [reduced, setReduced] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!root.current) return;
    const node = root.current;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(node);
    const pause = () => setHovering(true);
    const resume = () => setHovering(false);
    node.addEventListener("mouseenter", pause);
    node.addEventListener("mouseleave", resume);
    node.addEventListener("focusin", pause);
    node.addEventListener("focusout", resume);
    return () => {
      observer.disconnect();
      node.removeEventListener("mouseenter", pause);
      node.removeEventListener("mouseleave", resume);
      node.removeEventListener("focusin", pause);
      node.removeEventListener("focusout", resume);
    };
  }, []);

  const playing = !reduced && visible && !open && !hovering;

  // biome-ignore lint/correctness/useExhaustiveDependencies: restart the timer whenever the story changes
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(
      () => setActive((index) => (index + 1) % stories.length),
      INTERVAL,
    );
    return () => window.clearTimeout(timer);
  }, [playing, active, stories.length]);

  function select(index: number) {
    setActive(index);
    setOpen(false);
  }

  return (
    <section className="showcase" ref={root} aria-label="Client stories">
      <ul className="concept-quotes">
        <MotionReveal
          as="li"
          variant="scale"
          duration={1.15}
          className="showcase-featured"
        >
          <div
            className="showcase-stack"
            aria-live={playing ? "off" : "polite"}
          >
            {stories.map((story, index) => {
              const current = index === active;
              return (
                <figure
                  key={story.name}
                  className="showcase-panel"
                  data-active={current || undefined}
                  aria-hidden={!current}
                  inert={!current}
                >
                  <blockquote>“{story.excerpt}”</blockquote>
                  {current && open && (
                    <div className="showcase-full">
                      {story.paragraphs.map((text) => (
                        <p key={text}>{text}</p>
                      ))}
                    </div>
                  )}
                  <figcaption>
                    <Image src={story.image} width={48} height={48} alt="" />
                    <span>
                      <strong>{story.name}</strong>
                      <small>{story.role}</small>
                    </span>
                    <button
                      type="button"
                      className="showcase-more"
                      aria-expanded={current && open}
                      onClick={() => setOpen(!open)}
                    >
                      {open ? "Show less" : "Read full story"}
                    </button>
                  </figcaption>
                </figure>
              );
            })}
          </div>
          <div className="showcase-dots">
            {stories.map((story, index) => (
              <button
                key={story.name}
                type="button"
                aria-pressed={index === active}
                aria-label={`Show ${story.name}'s story`}
                onClick={() => select(index)}
              >
                <i
                  aria-hidden="true"
                  data-running={(index === active && playing) || undefined}
                  style={{ animationDuration: `${INTERVAL}ms` }}
                />
              </button>
            ))}
          </div>
        </MotionReveal>
        {stories.slice(1).map(({ name, role, image, excerpt }, index) => (
          <MotionReveal
            as="li"
            key={name}
            variant="up"
            duration={1.05}
            delay={index * 0.15}
          >
            <figure>
              <blockquote>“{excerpt}”</blockquote>
              <figcaption>
                <Image src={image} width={48} height={48} alt="" />
                <span>
                  <strong>{name}</strong>
                  <small>{role}</small>
                </span>
              </figcaption>
            </figure>
          </MotionReveal>
        ))}
      </ul>
    </section>
  );
}
