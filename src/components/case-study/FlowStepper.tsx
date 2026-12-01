'use client';

import Image from 'next/image';
import { useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import type { FlowStep, PanelTone } from '@/constants/caseStudyStories';
import { cn } from '@/lib/utils';
import { Panel } from './primitives';

const AUTO_MS = 3600;

/** A short flow shown one state at a time, with step dots. */
export default function FlowStepper({
  steps,
  tone,
  caption,
  index,
}: {
  steps: FlowStep[];
  tone: PanelTone;
  caption: string;
  index?: number;
}) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.5 });
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!auto || reduce || !inView) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % steps.length);
    }, AUTO_MS);
    return () => window.clearInterval(timer);
  }, [auto, reduce, inView, steps.length]);

  const go = (next: number, focus = false) => {
    setAuto(false);
    const wrapped = (next + steps.length) % steps.length;
    setActive(wrapped);
    if (focus) tabRefs.current[wrapped]?.focus();
  };

  const first = steps[0].image;

  return (
    <Panel tone={tone} caption={caption} index={index}>
      <div ref={rootRef}>
        <div
          role="tablist"
          aria-label={`${caption} steps`}
          className="mb-4 flex items-center gap-2 sm:mb-6"
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
              event.preventDefault();
              go(active + 1, true);
            }
            if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
              event.preventDefault();
              go(active - 1, true);
            }
          }}
        >
          {steps.map((step, i) => {
            const selected = i === active;
            return (
              <div key={step.label} className="flex items-center gap-2">
                {i > 0 ? (
                  <span
                    aria-hidden="true"
                    className={cn(
                      'h-px w-5 transition-colors duration-500 sm:w-10',
                      i <= active ? 'bg-cs-ink' : 'bg-black/15'
                    )}
                  />
                ) : null}
                <button
                  ref={(node) => {
                    tabRefs.current[i] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`flow-tab-${i}`}
                  aria-selected={selected}
                  aria-controls="flow-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => go(i)}
                  className={cn(
                    'cs-focus flex items-center gap-2 rounded-full py-1 pl-1 pr-3 font-mono text-[12px] uppercase tracking-[0.08em] transition-colors duration-300',
                    selected ? 'bg-cs-ink text-white' : 'text-cs-muted hover:text-cs-ink'
                  )}
                >
                  <span
                    className={cn(
                      'flex h-6 w-6 items-center justify-center rounded-full text-[11px] transition-colors duration-300',
                      selected
                        ? 'bg-white text-cs-ink'
                        : i < active
                          ? 'bg-cs-ink text-white'
                          : 'bg-white text-cs-ink ring-1 ring-black/15'
                    )}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="hidden sm:inline">{step.label}</span>
                </button>
              </div>
            );
          })}
        </div>

        <div
          id="flow-panel"
          role="tabpanel"
          aria-labelledby={`flow-tab-${active}`}
          className="relative overflow-hidden rounded-[10px] ring-1 ring-black/[0.06] sm:rounded-[14px]"
          style={{ aspectRatio: `${first.width} / ${first.height}` }}
        >
          {steps.map((step, i) => (
            <Image
              key={step.image.src}
              src={step.image.src}
              alt={i === active ? step.image.alt : ''}
              aria-hidden={i !== active}
              width={step.image.width}
              height={step.image.height}
              loading="lazy"
              sizes="(min-width: 1024px) 860px, 94vw"
              className={cn(
                'absolute inset-0 h-full w-full object-cover transition-opacity ease-out',
                reduce ? 'duration-200' : 'duration-700',
                i === active ? 'opacity-100' : 'opacity-0'
              )}
            />
          ))}
        </div>
        <p className="sr-only" aria-live={auto ? 'off' : 'polite'}>
          Step {active + 1} of {steps.length}: {steps[active].label}
        </p>
      </div>
    </Panel>
  );
}
