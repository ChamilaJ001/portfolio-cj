// Shared animation presets for motion/react. Copy to src/lib/motion.ts.
// Animate only transform, opacity and clip-path. MotionConfig reducedMotion="user" in App.tsx turns movement off for people who ask for it.

export const ease = [0.2, 0.8, 0.2, 1] as const;

/** Headline lines: each line sits in an overflow-hidden mask and rises into place */
export const lineRise = {
  hidden: { y: "105%" },
  show: (i: number) => ({ y: "0%", transition: { duration: 1, ease, delay: 0.06 + i * 0.08 } }),
};

/** Paragraphs, buttons, cards */
export const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease, delay: i } }),
};

export const fade = {
  hidden: { opacity: 0 },
  show: (i = 0) => ({ opacity: 1, transition: { duration: 0.9, ease, delay: i } }),
};

/** Project grid: cards stagger 50 ms apart; re-run when the filter changes */
export const gridStagger = { show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } };

/** Scroll reveal defaults for whileInView */
export const inView = { once: true, margin: "0px 0px -10% 0px" } as const;

/** Card hover */
export const cardHover = { y: -4, transition: { duration: 0.5, ease } };
export const coverHover = { scale: 1.04, y: -4, transition: { duration: 0.8, ease } };
