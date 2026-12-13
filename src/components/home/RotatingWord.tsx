'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const EASE_IN_OUT_STRONG = [0.77, 0, 0.175, 1] as const;
/** Stop after two loops so the motion doesn't run forever. */
const LOOPS = 2;

/** Cycles through words, then settles on the first. Its width follows the current word. Hidden from screen readers; the h1 has the full text. */
export default function RotatingWord({ words, interval = 2600 }: { words: string[]; interval?: number }) {
  const [step, setStep] = useState(0);
  const [tabVisible, setTabVisible] = useState(true);
  const ref = useRef<HTMLSpanElement>(null);
  const [offscreen, setOffscreen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([entry]) => setOffscreen(!entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const totalSteps = words.length * LOOPS; // ends on index 0 again
  const done = step >= totalSteps;
  const index = step % words.length;

  useEffect(() => {
    const onVisibility = () => setTabVisible(document.visibilityState === 'visible');
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    if (done || words.length < 2 || offscreen || !tabVisible) return;
    const timer = setTimeout(() => setStep((s) => s + 1), reduce ? Math.max(interval, 4000) : interval);
    return () => clearTimeout(timer);
  }, [step, done, words.length, offscreen, tabVisible, reduce, interval]);

  const motionProps = reduce
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.4, ease: 'easeInOut' as const }
      }
    : {
        initial: { opacity: 0, transform: 'translateY(105%)', filter: 'blur(4px)' },
        animate: { opacity: 1, transform: 'translateY(0%)', filter: 'blur(0px)' },
        exit: { opacity: 0, transform: 'translateY(-105%)', filter: 'blur(4px)' },
        transition: { duration: 0.6, ease: EASE_IN_OUT_STRONG }
      };

  // Width of each word, so the box hugs the current word instead of the longest one.
  const sizerRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [widths, setWidths] = useState<number[]>([]);
  const wordsKey = words.join('|');
  useEffect(() => {
    const measure = () => setWidths(sizerRefs.current.map((el) => el?.getBoundingClientRect().width ?? 0));
    measure();
    // Re-measure whenever a word's box changes size: web font swap-in, resize, zoom.
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    sizerRefs.current.forEach((el) => el && ro.observe(el));
    return () => ro.disconnect();
  }, [wordsKey]);
  const width = widths[index];

  return (
    <span
      ref={ref}
      aria-hidden
      className="relative inline-grid whitespace-nowrap pb-[0.12em] -mr-[0.08em] pr-[0.1em] text-left [clip-path:inset(0)] transition-[width] duration-[600ms] ease-in-out-strong motion-reduce:transition-none"
      style={width ? { width: `calc(${width}px + 0.1em)` } : undefined}
    >
      {/* Invisible copies reserve the line height and measure each word's width */}
      {words.map((word, i) => (
        <span
          key={`size-${word}`}
          ref={(el) => {
            sizerRefs.current[i] = el;
          }}
          className="invisible col-start-1 row-start-1 justify-self-start"
        >
          {word}
        </span>
      ))}
      <AnimatePresence initial={false}>
        <motion.span key={`${words[index]}-${step}`} className="col-start-1 row-start-1 justify-self-start" {...motionProps}>
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
