// Fade and rise once, when scrolled into view. `i` staggers items that share a row.
export const reveal = (i = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -40px' },
  transition: { duration: 0.5, ease: 'easeOut' as const, delay: i * 0.08 },
});
