import type { Transition } from "framer-motion";

/**
 * Curated Swiss-Editorial / Film-Title easing curves.
 * Zero generic bounce; crisp deceleration with weight.
 */
export const POP_EASE = {
  editorial: [0.19, 1, 0.22, 1] as const, // exponential out — authoritative & sharp
  kinetic: [0.76, 0, 0.24, 1] as const, // snappy symmetric wipe
  sharp: [0.22, 1, 0.36, 1] as const, // fast snap
  outQuart: [0.25, 1, 0.5, 1] as const,
} as const;

export const POP_TRANSITION = {
  reveal: {
    duration: 0.72,
    ease: POP_EASE.editorial,
  } satisfies Transition,
  mask: {
    duration: 0.8,
    ease: POP_EASE.kinetic,
  } satisfies Transition,
  fast: {
    duration: 0.38,
    ease: POP_EASE.sharp,
  } satisfies Transition,
  magnetic: {
    type: "spring",
    stiffness: 260,
    damping: 20,
    mass: 0.5,
  } satisfies Transition,
  tilt: {
    type: "spring",
    stiffness: 220,
    damping: 24,
    mass: 0.6,
  } satisfies Transition,
  blurReveal: {
    duration: 0.78,
    ease: POP_EASE.editorial,
  } satisfies Transition,
} as const;

export const POP_VIEWPORT = {
  once: true,
  amount: "some" as const,
};
