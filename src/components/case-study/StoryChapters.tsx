'use client';

import {
  motion,
  useReducedMotion,
  useScroll,
  type MotionValue,
} from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import type { StoryChapter, StoryVisual } from '@/constants/caseStudyStories';
import { cn } from '@/lib/utils';
import BeforeAfterSlider from './BeforeAfterSlider';
import ComponentWall from './ComponentWall';
import FlowStepper from './FlowStepper';
import PhoneGroup from './PhoneGroup';
import ScreenPanel from './ScreenPanel';
import ScreenWall from './ScreenWall';
import StackedCellsDemo from './StackedCellsDemo';
import StatCounters from './StatCounters';
import WayfindingPanel from './WayfindingPanel';
import TokenPlayground from './TokenPlayground';
import { MonoLabel, Reveal } from './primitives';

function Visual({ visual, index }: { visual: StoryVisual; index: number }) {
  switch (visual.type) {
    case 'screenWall':
      return <ScreenWall {...visual} index={index} />;
    case 'tokenPlayground':
      return <TokenPlayground {...visual} index={index} />;
    case 'beforeAfter':
      return <BeforeAfterSlider {...visual} index={index} />;
    case 'componentWall':
      return <ComponentWall {...visual} index={index} />;
    case 'screen':
      return <ScreenPanel {...visual} index={index} />;
    case 'flowStepper':
      return <FlowStepper {...visual} index={index} />;
    case 'phoneGroup':
      return <PhoneGroup {...visual} index={index} />;
    case 'wayfinding':
      return <WayfindingPanel {...visual} index={index} />;
    case 'stackedCells':
      return <StackedCellsDemo {...visual} index={index} />;
    case 'stats':
      return <StatCounters stats={visual.stats} />;
  }
}

/**
 * Sticky chapter index on the left (lg and up); only the active chapter's
 * paragraph is open. The active chapter follows the visual group in view.
 */
function ChapterIndex({
  chapters,
  active,
  progress,
}: {
  chapters: StoryChapter[];
  active: number;
  progress: MotionValue<number>;
}) {
  const reduce = useReducedMotion();

  return (
    <nav aria-label="Case study chapters" className="relative pl-6">
      {/* Progress line */}
      <span aria-hidden="true" className="absolute bottom-1 left-0 top-1 w-px bg-cs-line" />
      <motion.span
        aria-hidden="true"
        className="absolute bottom-1 left-0 top-1 w-px origin-top bg-cs-ink"
        style={{ scaleY: progress }}
      />

      <ol className="space-y-5">
        {chapters.map((chapter, i) => {
          const open = i === active;
          return (
            <li key={chapter.id}>
              <a
                href={`#${chapter.id}`}
                aria-current={open ? 'step' : undefined}
                className={cn(
                  'cs-focus -mx-1 flex items-baseline gap-3 rounded-md px-1 transition-opacity duration-[350ms]',
                  open ? 'opacity-100' : 'opacity-40 hover:opacity-70'
                )}
              >
                <span className="font-mono text-[12px] tracking-[0.08em] text-cs-muted">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-[26px] font-medium leading-[1.1] tracking-[-0.035em] text-cs-ink">
                  {chapter.title}
                </span>
              </a>
              {/*
                Height animates through grid rows. Closing fades the text out
                before the row shrinks; opening grows the row first and fades
                the text in after, so no half-clipped text is ever visible.
              */}
              <div
                className="grid"
                style={{
                  gridTemplateRows: open ? '1fr' : '0fr',
                  transition: reduce
                    ? 'none'
                    : `grid-template-rows 350ms cubic-bezier(0.22, 1, 0.36, 1) ${open ? '0ms' : '120ms'}`,
                }}
              >
                <div className="min-h-0 overflow-hidden">
                  <p
                    aria-hidden="true"
                    className="pt-3 text-[16px] leading-[1.6] tracking-[-0.012em] text-cs-ink"
                    style={{
                      opacity: open ? 1 : 0,
                      transition: reduce
                        ? 'opacity 200ms ease'
                        : `opacity ${open ? '260ms' : '120ms'} ease ${open ? '240ms' : '0ms'}`,
                    }}
                  >
                    {chapter.body}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default function StoryChapters({ chapters }: { chapters: StoryChapter[] }) {
  const [active, setActive] = useState(0);
  const streamRef = useRef<HTMLDivElement>(null);
  const groupRefs = useRef<(HTMLElement | null)[]>([]);
  const { scrollYProgress } = useScroll({
    target: streamRef,
    offset: ['start 60%', 'end 70%'],
  });

  useEffect(() => {
    // The active chapter is the last visual group whose top has passed a line
    // at 45% of the viewport. Measured on scroll (throttled to one frame) so a
    // fast scroll that jumps past a group still lands on the right chapter.
    let frame = 0;
    const update = () => {
      frame = 0;
      const groups = groupRefs.current;
      const line = window.innerHeight * 0.45;
      let next = 0;
      groups.forEach((group, i) => {
        if (group && group.getBoundingClientRect().top <= line) next = i;
      });
      // At the very bottom of the page, the last chapter is the one in view.
      const atEnd =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      const last = groups[groups.length - 1];
      if (atEnd && last && last.getBoundingClientRect().top < window.innerHeight) {
        next = groups.length - 1;
      }
      setActive((current) => (current === next ? current : next));
    };
    const request = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update);
    };
    request();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    return () => {
      if (frame !== 0) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
    };
  }, []);

  return (
    <div className="mt-20 sm:mt-28 lg:grid lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-14 xl:grid-cols-[320px_minmax(0,1fr)] xl:gap-20">
      <aside className="hidden lg:block">
        <div className="sticky top-28">
          <ChapterIndex chapters={chapters} active={active} progress={scrollYProgress} />
        </div>
      </aside>

      <div ref={streamRef} className="relative min-w-0 space-y-24 sm:space-y-32">
        {chapters.map((chapter, chapterIndex) => (
          <section
            key={chapter.id}
            id={chapter.id}
            data-index={chapterIndex}
            ref={(node) => {
              groupRefs.current[chapterIndex] = node;
            }}
            aria-labelledby={`${chapter.id}-title`}
            className="scroll-mt-28"
          >
            {/* Inline chapter text below lg; on lg it lives in the sidebar. */}
            <Reveal className="mb-8 max-w-xl sm:mb-10 lg:sr-only">
              <div className="flex items-baseline gap-3">
                <MonoLabel as="span">{String(chapterIndex + 1).padStart(2, '0')}</MonoLabel>
                <h2
                  id={`${chapter.id}-title`}
                  className="text-[32px] font-medium leading-[1.1] tracking-[-0.035em] text-cs-ink sm:text-[40px]"
                >
                  {chapter.title}
                </h2>
              </div>
              <p className="mt-4 text-[17px] leading-[1.6] tracking-[-0.012em] text-cs-ink">
                {chapter.body}
              </p>
            </Reveal>

            <div className="space-y-6 sm:space-y-10">
              {chapter.visuals.map((visual, i) => (
                <Visual key={i} visual={visual} index={i} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
