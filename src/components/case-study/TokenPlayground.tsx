'use client';

import { useState } from 'react';
import type { PanelTone, ThemeToken } from '@/constants/caseStudyStories';
import { MonoLabel, Panel, ThemeSwitch } from './primitives';

type Mode = 'light' | 'dark';

const v = (name: string) => `var(--${name})`;

/**
 * A small product composition built in HTML and styled only through CSS
 * variables named after the product's semantic tokens. Flipping the theme
 * swaps the variable set; the list on the side shows the live values.
 */
export default function TokenPlayground({
  tokens,
  tone,
  caption,
  index,
}: {
  tokens: ThemeToken[];
  tone: PanelTone;
  caption: string;
  index?: number;
}) {
  const [mode, setMode] = useState<Mode>('light');

  const vars = Object.fromEntries(
    tokens.map((token) => [`--${token.name}`, token[mode]])
  ) as React.CSSProperties;

  const transition =
    'background-color 350ms ease, color 350ms ease, border-color 350ms ease';

  return (
    <Panel tone={tone} caption={caption} index={index}>
      <div className="mb-4 flex items-center justify-between gap-4 sm:mb-6">
        <MonoLabel>Live preview</MonoLabel>
        <ThemeSwitch value={mode} onChange={setMode} label="Token preview theme" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-6">
        {/* Composition */}
        <div
          style={{ ...vars, background: v('bg-page'), transition }}
          className="flex flex-col justify-center rounded-[14px] p-4 sm:p-6"
          aria-label="Example interface styled by the tokens"
          role="img"
        >
          <div
            className="grid gap-4 sm:grid-cols-[1.1fr_1fr] lg:grid-cols-1 min-[1400px]:grid-cols-[1.1fr_1fr]"
            aria-hidden="true"
          >
            {/* KPI tile */}
            <div
              style={{
                background: v('bg-card'),
                borderColor: v('border-default'),
                transition,
              }}
              className="rounded-[12px] border p-4"
            >
              <p
                style={{ color: v('text-secondary'), transition }}
                className="text-[12px] uppercase tracking-[0.04em]"
              >
                Total AUM
              </p>
              <p
                style={{ color: v('text-heading'), transition }}
                className="mt-2 text-[24px] font-medium leading-none tracking-[-0.03em]"
              >
                $ 48,210,330
              </p>
              <div className="mt-4 flex items-end justify-between gap-3">
                <span
                  style={{
                    color: v('status-success-fg'),
                    background: v('status-success-bg'),
                    transition,
                  }}
                  className="rounded-full px-2.5 py-1 text-[12px] leading-none"
                >
                  +0.28%
                </span>
                <div className="flex h-9 items-end gap-1">
                  {[42, 58, 50, 70, 64, 82, 100].map((h, i) => (
                    <span
                      key={i}
                      style={{ height: `${h}%`, background: v('brand-primary') }}
                      className="w-2 rounded-t-[2px]"
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Input and buttons */}
            <div
              style={{
                background: v('bg-card'),
                borderColor: v('border-default'),
                transition,
              }}
              className="flex flex-col justify-between gap-3 rounded-[12px] border p-4"
            >
              <div
                style={{
                  borderColor: v('border-default'),
                  color: v('text-secondary'),
                  background: v('bg-card'),
                  transition,
                }}
                className="flex items-center gap-2 rounded-[8px] border px-3 py-2 text-[13px]"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                  <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                Search account
              </div>
              <div className="flex gap-2">
                <span
                  style={{
                    background: v('action-solid'),
                    color: v('action-on-solid'),
                    transition,
                  }}
                  className="flex-1 rounded-[8px] px-3 py-2 text-center text-[13px] font-medium"
                >
                  Approve
                </span>
                <span
                  style={{
                    borderColor: v('border-default'),
                    color: v('text-primary'),
                    background: v('bg-card'),
                    transition,
                  }}
                  className="flex-1 rounded-[8px] border px-3 py-2 text-center text-[13px] font-medium"
                >
                  Cancel
                </span>
              </div>
            </div>

            {/* Table row */}
            <div
              style={{
                background: v('bg-card'),
                borderColor: v('border-default'),
                transition,
              }}
              className="overflow-hidden rounded-[12px] border sm:col-span-2"
            >
              <div
                style={{ color: v('text-secondary'), borderColor: v('border-default'), transition }}
                className="grid grid-cols-[1.4fr_1fr_1fr] gap-3 border-b px-4 py-2.5 text-[12px]"
              >
                <span>Client</span>
                <span>Status</span>
                <span>AML</span>
              </div>
              <div className="grid grid-cols-[1.4fr_1fr_1fr] items-center gap-3 px-4 py-3 text-[13px]">
                <span className="min-w-0">
                  <span style={{ color: v('text-primary'), transition }} className="block truncate">
                    Natali Craig
                  </span>
                  <span style={{ color: v('text-secondary'), transition }} className="block truncate text-[12px]">
                    SCA-IND-2181
                  </span>
                </span>
                <span>
                  <span
                    style={{
                      color: v('status-warning-fg'),
                      background: v('status-warning-bg'),
                      transition,
                    }}
                    className="inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] leading-none"
                  >
                    Pending
                  </span>
                </span>
                <span className="flex flex-wrap gap-1.5">
                  <span
                    style={{
                      color: v('status-success-fg'),
                      background: v('status-success-bg'),
                      transition,
                    }}
                    className="whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] leading-none"
                  >
                    Clear
                  </span>
                  <span
                    style={{
                      color: v('status-danger-fg'),
                      background: v('status-danger-bg'),
                      transition,
                    }}
                    className="whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] leading-none"
                  >
                    Failed
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Live token list */}
        <ul
          className="grid grid-cols-1 gap-x-6 font-mono text-[12px] leading-5 sm:grid-cols-2 lg:grid-cols-1"
          aria-label={`Token values, ${mode} theme`}
        >
          {tokens.map((token) => (
            <li
              key={token.name}
              className="flex items-center justify-between gap-3 border-b border-black/[0.07] py-[5px]"
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <span
                  aria-hidden="true"
                  style={{ background: token[mode], transition }}
                  className="h-3.5 w-3.5 shrink-0 rounded-[4px] ring-1 ring-inset ring-black/10"
                />
                <span className="truncate text-cs-ink">{token.name}</span>
              </span>
              <span className="tabular-nums text-cs-muted">{token[mode]}</span>
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  );
}
