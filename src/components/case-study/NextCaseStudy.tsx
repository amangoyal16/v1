'use client';

import Link from 'next/link';
import { motion, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ArrowUpRightIcon } from '@/components/Icons';
import type { CaseStudyStory } from '@/constants/caseStudyStories';
import { MonoLabel } from './primitives';

/** Large link to the next project, with a cursor-following pill on fine pointers. */
export default function NextCaseStudy({
  next,
  contact,
}: {
  next: CaseStudyStory['next'];
  contact: CaseStudyStory['contact'];
}) {
  const [fine, setFine] = useState(false);
  const [hovering, setHovering] = useState(false);
  const x = useSpring(0, { stiffness: 380, damping: 32, mass: 0.6 });
  const y = useSpring(0, { stiffness: 380, damping: 32, mass: 0.6 });

  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setFine(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return (
    <footer className="mt-28 sm:mt-36">
      <Link
        href={next.href}
        className="cs-focus group relative block overflow-hidden border-t border-cs-line py-10 sm:py-14"
        style={{ cursor: fine ? 'none' : undefined }}
        onPointerEnter={(event) => {
          if (!fine || event.pointerType !== 'mouse') return;
          const rect = event.currentTarget.getBoundingClientRect();
          x.jump(event.clientX - rect.left);
          y.jump(event.clientY - rect.top);
          setHovering(true);
        }}
        onPointerMove={(event) => {
          if (!fine) return;
          const rect = event.currentTarget.getBoundingClientRect();
          x.set(event.clientX - rect.left);
          y.set(event.clientY - rect.top);
        }}
        onPointerLeave={() => setHovering(false)}
      >
        <MonoLabel>Next case study</MonoLabel>
        <span className="mt-4 flex items-center justify-between gap-6">
          <span className="text-[clamp(2.75rem,8vw,7rem)] font-medium leading-[0.95] tracking-[-0.05em] text-cs-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2">
            {next.name}
          </span>
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-cs-ink text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45 sm:h-20 sm:w-20">
            <ArrowUpRightIcon width="28" height="28" />
          </span>
        </span>

        {fine ? (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-10 rounded-full bg-cs-ink px-4 py-2 font-mono text-[12px] uppercase tracking-[0.08em] text-white"
            style={{ x, y, translateX: '-50%', translateY: '-50%' }}
            initial={false}
            animate={{ opacity: hovering ? 1 : 0, scale: hovering ? 1 : 0.6 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            View case
          </motion.span>
        ) : null}
      </Link>

      <p className="mt-10 border-t border-cs-line pb-16 pt-8 text-[17px] leading-7 tracking-[-0.015em] text-cs-ink sm:pb-24">
        {contact.lead}{' '}
        <a
          href={contact.href}
          className="cs-focus rounded-sm underline decoration-black/30 underline-offset-[5px] transition-colors hover:decoration-black"
        >
          {contact.linkText}
        </a>
      </p>
    </footer>
  );
}
