'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { BackArrowIcon } from '@/components/Icons';
import type { CaseStudyStory } from '@/constants/caseStudyStories';
import { EASE, MonoLabel } from './primitives';

export default function StoryHeader({
  story,
  title,
}: {
  story: CaseStudyStory;
  title: string;
}) {
  const reduce = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 18 },
    animate: reduce ? { opacity: 1 } : { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: EASE, delay },
  });

  return (
    <header className="pt-8 sm:pt-12 lg:pt-16">
      <motion.div {...rise(0.05)}>
        <Link
          href="/projects"
          className="cs-focus -ml-1 inline-flex items-center gap-2 rounded-full px-1 py-1 text-[15px] font-medium text-cs-muted transition-colors duration-200 hover:text-cs-ink"
        >
          <BackArrowIcon width="16" height="16" />
          All projects
        </Link>
      </motion.div>

      <div className="mt-8 flex flex-col gap-6 sm:mt-12 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <motion.h1
          {...rise(0.12)}
          className="text-[clamp(3.25rem,11vw,9rem)] font-medium leading-[0.9] tracking-[-0.055em] text-cs-ink"
        >
          {title}
        </motion.h1>

        <motion.p
          {...rise(0.2)}
          className="max-w-[30ch] text-[clamp(1.25rem,2.2vw,1.625rem)] leading-[1.25] tracking-[-0.025em] text-cs-ink lg:pb-3"
        >
          {story.claim}
        </motion.p>
      </div>

      <motion.dl
        {...rise(0.28)}
        className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-cs-line pt-5 sm:mt-14 lg:grid-cols-4"
      >
        {story.meta.map((item) => (
          <div key={item.label} className="min-w-0">
            <MonoLabel as="dt">{item.label}</MonoLabel>
            <dd className="mt-1.5 text-[15px] leading-6 tracking-[-0.01em] text-cs-ink">
              {item.value}
            </dd>
          </div>
        ))}
      </motion.dl>
    </header>
  );
}
