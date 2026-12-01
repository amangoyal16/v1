'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useRef, type ReactNode } from 'react';
import type { PanelTone } from '@/constants/caseStudyStories';
import { cn } from '@/lib/utils';

export const EASE = [0.22, 1, 0.36, 1] as const;

export const toneClass: Record<PanelTone, string> = {
  stone: 'bg-cs-stone',
  forest: 'bg-cs-forest',
  mint: 'bg-cs-mint',
};

/** Fade, de-blur and settle into place when scrolled into view. */
export function Reveal({
  children,
  index = 0,
  className,
  as = 'div',
}: {
  children: ReactNode;
  index?: number;
  className?: string;
  as?: 'div' | 'figure' | 'li';
}) {
  const reduce = useReducedMotion();
  const Component = motion[as];

  return (
    <Component
      className={className}
      initial={
        reduce
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.97, filter: 'blur(10px)' }
      }
      whileInView={
        reduce ? { opacity: 1 } : { opacity: 1, scale: 1, filter: 'blur(0px)' }
      }
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{
        duration: reduce ? 0.4 : 0.7,
        ease: EASE,
        delay: index * 0.08,
      }}
    >
      {children}
    </Component>
  );
}

export function MonoLabel({
  children,
  className,
  as: Tag = 'p',
}: {
  children: ReactNode;
  className?: string;
  as?: 'p' | 'span' | 'dt' | 'figcaption';
}) {
  return (
    <Tag
      className={cn(
        'font-mono text-[12px] uppercase leading-5 tracking-[0.08em] text-cs-muted',
        className
      )}
    >
      {children}
    </Tag>
  );
}

/** A flat tinted panel holding a screen, with a mono caption underneath. */
export function Panel({
  tone,
  caption,
  children,
  className,
  innerClassName,
  index = 0,
  note,
}: {
  tone: PanelTone;
  caption?: string;
  /** Optional second mono line under the caption. */
  note?: string;
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  index?: number;
}) {
  return (
    <Reveal as="figure" index={index} className={cn('m-0', className)}>
      <div
        className={cn(
          'relative overflow-hidden rounded-[20px]',
          toneClass[tone],
          innerClassName ?? 'p-3 sm:p-6 lg:p-8'
        )}
      >
        {children}
      </div>
      {caption || note ? (
        <figcaption className="mt-3 px-1">
          {caption ? <MonoLabel as="span" className="block">{caption}</MonoLabel> : null}
          {note ? (
            <MonoLabel as="span" className="mt-1 block text-cs-ink">
              {note}
            </MonoLabel>
          ) : null}
        </figcaption>
      ) : null}
    </Reveal>
  );
}

/** Two or more mutually exclusive options as a pill radio group. */
export function Segmented<T extends string>({
  value,
  options,
  onChange,
  label,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (next: T) => void;
  label: string;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = options.findIndex((option) => option.value === value);

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="inline-flex max-w-full items-center gap-0.5 rounded-full bg-white p-1 font-mono text-[11px] uppercase tracking-[0.06em] ring-1 ring-black/10 sm:text-[12px]"
      onKeyDown={(event) => {
        const step =
          event.key === 'ArrowRight' || event.key === 'ArrowDown'
            ? 1
            : event.key === 'ArrowLeft' || event.key === 'ArrowUp'
              ? -1
              : 0;
        if (step === 0) return;
        event.preventDefault();
        const next = (current + step + options.length) % options.length;
        onChange(options[next].value);
        refs.current[next]?.focus();
      }}
    >
      {options.map((option, i) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            ref={(node) => {
              refs.current[i] = node;
            }}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(option.value)}
            className={cn(
              'cs-focus whitespace-nowrap rounded-full px-2.5 py-1.5 leading-none transition-colors duration-300 sm:px-3',
              active ? 'bg-cs-ink text-white' : 'text-cs-muted hover:text-cs-ink'
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

/** Small pill switch used on panels (Light / Dark). */
export function ThemeSwitch({
  value,
  onChange,
  onDark = false,
  label,
  buttonRef,
}: {
  value: 'light' | 'dark';
  onChange: (next: 'light' | 'dark') => void;
  onDark?: boolean;
  label: string;
  buttonRef?: React.Ref<HTMLDivElement>;
}) {
  return (
    <div
      ref={buttonRef}
      role="radiogroup"
      aria-label={label}
      className={cn(
        'inline-flex items-center gap-0.5 rounded-full p-1 font-mono text-[12px] uppercase tracking-[0.08em]',
        onDark ? 'bg-white/10 ring-1 ring-white/15' : 'bg-white ring-1 ring-black/10'
      )}
      onKeyDown={(event) => {
        if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
          event.preventDefault();
          const next = value === 'light' ? 'dark' : 'light';
          onChange(next);
          const target = event.currentTarget.querySelector<HTMLButtonElement>(
            `[data-mode="${next}"]`
          );
          target?.focus();
        }
      }}
    >
      {(['light', 'dark'] as const).map((mode) => {
        const active = value === mode;
        return (
          <button
            key={mode}
            type="button"
            role="radio"
            aria-checked={active}
            data-mode={mode}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(mode)}
            className={cn(
              'cs-focus rounded-full px-3 py-1.5 leading-none transition-colors duration-300',
              onDark
                ? active
                  ? 'bg-white text-cs-forest'
                  : 'text-white/80 hover:text-white'
                : active
                  ? 'bg-cs-ink text-white'
                  : 'text-cs-muted hover:text-cs-ink'
            )}
          >
            {mode === 'light' ? 'Light' : 'Dark'}
          </button>
        );
      })}
    </div>
  );
}
