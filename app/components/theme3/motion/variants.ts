import type { Variants } from "framer-motion";
import { POP_EASE } from "./transitions";

export const popFadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 36,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.72,
      ease: POP_EASE.editorial,
    },
  },
};

export const popBlurRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 26,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.75,
      ease: POP_EASE.editorial,
    },
  },
};

export const popMaskLineVariants: Variants = {
  hidden: {
    y: "110%",
    skewY: 2.5,
    opacity: 0,
  },
  visible: (delay: number = 0) => ({
    y: "0%",
    skewY: 0,
    opacity: 1,
    transition: {
      duration: 0.78,
      delay,
      ease: POP_EASE.editorial,
    },
  }),
};

export const popStaggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const popClipRuleVariants: Variants = {
  hidden: {
    scaleX: 0,
    transformOrigin: "left center",
  },
  visible: {
    scaleX: 1,
    transformOrigin: "left center",
    transition: {
      duration: 0.85,
      ease: POP_EASE.kinetic,
    },
  },
};

export const popImageCurtainVariants: Variants = {
  hidden: {
    clipPath: "inset(0% 0% 100% 0%)",
    scale: 1.06,
  },
  visible: {
    clipPath: "inset(0% 0% 0% 0%)",
    scale: 1,
    transition: {
      duration: 0.9,
      ease: POP_EASE.kinetic,
    },
  },
};
