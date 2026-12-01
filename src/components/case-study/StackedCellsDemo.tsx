'use client';

import {
  LayoutGroup,
  MotionConfig,
  motion,
  useInView,
  useReducedMotion,
} from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import type {
  PanelTone,
  StackedColumn,
  StackedRow,
  ThemeToken,
} from '@/constants/caseStudyStories';
import { cn } from '@/lib/utils';
import { EASE, MonoLabel, Panel, Segmented } from './primitives';

type Mode = 'separate' | 'stacked';

const v = (name: string) => `var(--${name})`;

const toneVars: Record<StackedRow['status']['tone'], [string, string]> = {
  success: ['status-success-fg', 'status-success-bg'],
  warning: ['status-warning-fg', 'status-warning-bg'],
  danger: ['status-danger-fg', 'status-danger-bg'],
};

/**
 * A small table built in HTML. "Separate columns" is wider than its frame and
 * scrolls sideways; "Stacked" merges each pair into one two-line cell and
 * fits. Columns slide together with framer-motion layout animation.
 */
export default function StackedCellsDemo({
  tokens,
  columns,
  rows,
  beforeLabel,
  afterLabel,
  tone,
  caption,
  index,
}: {
  tokens: ThemeToken[];
  columns: StackedColumn[];
  rows: StackedRow[];
  beforeLabel: string;
  afterLabel: string;
  tone: PanelTone;
  caption: string;
  index?: number;
}) {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<Mode>('separate');
  const touched = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { once: true, amount: 0.6 });
  const stacked = mode === 'stacked';

  const vars = Object.fromEntries(
    tokens.map((token) => [`--${token.name}`, token.light])
  ) as React.CSSProperties;

  const change = (next: Mode) => {
    if (next === 'stacked') {
      scrollRef.current?.scrollTo({ left: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
    setMode(next);
  };

  // Play the merge once on its own, then leave it to the visitor.
  useEffect(() => {
    if (!inView || reduce) return;
    const timer = window.setTimeout(() => {
      if (!touched.current) change('stacked');
    }, 1100);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce]);

  const renderGroup = (
    column: StackedColumn,
    primary: React.ReactNode,
    secondary: React.ReactNode | undefined,
    header: boolean
  ) => {
    const hasPair = Boolean(column.secondary);
    const cellPad = 'px-1.5 sm:px-3';
    return (
      <motion.div
        layout
        key={column.key}
        role={header ? 'columnheader' : 'cell'}
        className={cn(
          'flex min-w-0',
          stacked && hasPair ? 'flex-col justify-center gap-0.5' : 'flex-row items-center'
        )}
        style={{
          flex: stacked ? `${column.grow} 1 0%` : '0 0 auto',
        }}
      >
        <motion.span
          layout="position"
          className={cn('block min-w-0 truncate', cellPad)}
          style={{
            width: stacked ? '100%' : column.primaryWidth,
            color: header ? v('text-secondary') : v('text-primary'),
          }}
        >
          {primary}
        </motion.span>
        {hasPair ? (
          <motion.span
            layout="position"
            className={cn('block min-w-0 truncate', cellPad)}
            style={{
              width: stacked ? '100%' : column.secondaryWidth,
              color: header || stacked ? v('text-secondary') : v('text-primary'),
              fontSize: stacked ? '0.92em' : undefined,
            }}
          >
            {secondary}
          </motion.span>
        ) : null}
      </motion.div>
    );
  };

  return (
    <Panel tone={tone} caption={caption} index={index}>
      <div ref={rootRef}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 sm:mb-6">
          <MonoLabel>{stacked ? '4 columns, fits' : '7 columns, scrolls'}</MonoLabel>
          <Segmented<Mode>
            value={mode}
            label="Table layout"
            options={[
              { value: 'separate', label: beforeLabel },
              { value: 'stacked', label: afterLabel },
            ]}
            onChange={(next) => {
              touched.current = true;
              change(next);
            }}
          />
        </div>

        <div
          style={{ ...vars, background: v('bg-card'), borderColor: v('border-default') }}
          className="overflow-hidden rounded-[12px] border"
        >
          <div
            ref={scrollRef}
            className={cn('cs-scroll cs-focus', stacked ? 'overflow-x-hidden' : 'overflow-x-auto')}
            tabIndex={stacked ? -1 : 0}
            aria-label={stacked ? undefined : 'Table, scrolls sideways'}
            role="region"
          >
            <MotionConfig
              transition={{ layout: { duration: reduce ? 0 : 0.5, ease: EASE } }}
            >
              <LayoutGroup>
                <motion.div
                  layout
                  role="table"
                  aria-label="Example compliance table"
                  className={cn(
                    'text-[11px] leading-[1.35] tracking-[-0.005em] sm:text-[13px]',
                    stacked ? 'w-full' : 'w-max min-w-full'
                  )}
                >
                  {/* Header */}
                  <motion.div
                    layout
                    role="row"
                    className="flex border-b py-2 text-[10.5px] sm:py-2.5 sm:text-[12px]"
                    style={{ borderColor: v('border-default'), background: v('bg-page') }}
                  >
                    {columns.map((column) =>
                      renderGroup(column, column.primary, column.secondary, true)
                    )}
                  </motion.div>

                  {rows.map((row, r) => (
                    <motion.div
                      layout
                      role="row"
                      key={row.id}
                      className={cn('flex py-2.5 sm:py-3', r < rows.length - 1 && 'border-b')}
                      style={{ borderColor: v('border-default') }}
                    >
                      {columns.map((column) => {
                        if (column.key === 'status') {
                          const [fg, bg] = toneVars[row.status.tone];
                          return renderGroup(
                            column,
                            <span
                              className="inline-block whitespace-nowrap rounded-full px-1.5 py-0.5 text-[10.5px] leading-4 sm:px-2.5 sm:text-[12px]"
                              style={{ color: v(fg), background: v(bg) }}
                            >
                              {row.status.label}
                            </span>,
                            undefined,
                            false
                          );
                        }
                        const cell = row.cells[column.key];
                        return renderGroup(column, cell?.primary, cell?.secondary, false);
                      })}
                    </motion.div>
                  ))}
                </motion.div>
              </LayoutGroup>
            </MotionConfig>
          </div>
        </div>
      </div>
    </Panel>
  );
}
