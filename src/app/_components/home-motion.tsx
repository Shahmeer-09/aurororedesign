"use client";

import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import * as m from "motion/react-m";
import { type ReactNode, useEffect, useState } from "react";

// Balanced easeOutCubic curve (easings.co) for smooth, unhurried scroll reveals.
const EASE_OUT = [0.33, 1, 0.68, 1] as const;

const VIEWPORT = {
  once: true,
  amount: "some",
  margin: "0px 0px -48px 0px",
} as const;

export type RevealVariant = "up" | "left" | "right" | "scale" | "fade";

type RevealTag =
  | "div"
  | "figure"
  | "li"
  | "h1"
  | "h2"
  | "h3"
  | "p"
  | "span"
  | "dl";

const HIDDEN_STATES: Record<
  RevealVariant,
  { opacity: number; transform?: string }
> = {
  up: { opacity: 0, transform: "translate3d(0px, 18px, 0px)" },
  left: { opacity: 0, transform: "translate3d(-16px, 0px, 0px)" },
  right: { opacity: 0, transform: "translate3d(16px, 0px, 0px)" },
  scale: { opacity: 0, transform: "translate3d(0px, 16px, 0px) scale(0.97)" },
  fade: { opacity: 0 },
};

const VISIBLE_STATES: Record<
  RevealVariant,
  { opacity: number; transform?: string }
> = {
  up: { opacity: 1, transform: "translate3d(0px, 0px, 0px)" },
  left: { opacity: 1, transform: "translate3d(0px, 0px, 0px)" },
  right: { opacity: 1, transform: "translate3d(0px, 0px, 0px)" },
  scale: { opacity: 1, transform: "translate3d(0px, 0px, 0px) scale(1)" },
  fade: { opacity: 1 },
};

const MOTION_TAGS = {
  div: m.div,
  figure: m.figure,
  li: m.li,
  h1: m.h1,
  h2: m.h2,
  h3: m.h3,
  p: m.p,
  span: m.span,
  dl: m.dl,
} as const;

export function HomeMotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

export function MotionReveal({
  children,
  variant = "up",
  as = "div",
  delay = 0,
  duration = 1.05,
  mount = false,
  className,
  id,
  ariaHidden,
}: {
  children: ReactNode;
  variant?: RevealVariant;
  as?: RevealTag;
  delay?: number;
  duration?: number;
  mount?: boolean;
  className?: string;
  id?: string;
  ariaHidden?: boolean;
}) {
  const [instant, setInstant] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (query.matches) setInstant(true);
    const onChange = () => {
      if (query.matches) setInstant(true);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const Tag = MOTION_TAGS[as];
  const hidden = HIDDEN_STATES[variant];
  const visible = VISIBLE_STATES[variant];
  const classes = className ? `motion-reveal ${className}` : "motion-reveal";
  const transition = instant
    ? { duration: 0 }
    : { duration, delay, ease: EASE_OUT };

  return (
    <Tag
      id={id}
      aria-hidden={ariaHidden}
      className={classes}
      initial={hidden}
      animate={mount || instant ? visible : undefined}
      whileInView={mount || instant ? undefined : visible}
      viewport={VIEWPORT}
      transition={transition}
      onFocusCapture={() => setInstant(true)}
    >
      {children}
    </Tag>
  );
}
