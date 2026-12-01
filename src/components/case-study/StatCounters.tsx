'use client';

import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import type { StoryStat } from '@/constants/caseStudyStories';
import { Reveal } from './primitives';

// Below this, counting up looks silly ("0, 1"), so the number slides in instead.
const COUNT_FROM = 5;

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(0);
  const small = value < COUNT_FROM;

  useEffect(() => {
    if (!inView || small) return;
    if (reduce) {
      setShown(value);
      return;
    }
    const controls = animate(0, value, {
      duration: value > 10 ? 1.4 : 0.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setShown(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, reduce, value, small]);

  if (small) {
    return (
      <span ref={ref} className="inline-block tabular-nums">
        <motion.span
          className="inline-block"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: '40%' }}
          animate={
            inView ? (reduce ? { opacity: 1 } : { opacity: 1, y: '0%' }) : undefined
          }
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        >
          {value}
        </motion.span>
      </span>
    );
  }

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden="true">{shown}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}

/** Large numerals that count up when they enter the viewport. */
export default function StatCounters({ stats }: { stats: StoryStat[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-cs-line pt-8 sm:gap-x-10 lg:grid-cols-4">
      {stats.map((stat, i) => (
        <Reveal
          as="li"
          key={stat.caption}
          index={i}
          className="min-w-0"
        >
          <span
            className="block text-[clamp(4rem,9vw,7.5rem)] font-medium leading-[0.9] tracking-[-0.06em] text-cs-ink"
            data-confirmed={stat.confirmed}
          >
            <Counter value={stat.value} />
          </span>
          <span className="mt-3 block max-w-[18ch] text-[15px] leading-6 tracking-[-0.01em] text-cs-muted">
            {stat.caption}
          </span>
        </Reveal>
      ))}
    </ul>
  );
}
