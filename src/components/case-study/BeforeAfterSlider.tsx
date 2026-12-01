'use client';

import Image from 'next/image';
import { useCallback, useRef, useState } from 'react';
import type { PanelTone, StoryImage } from '@/constants/caseStudyStories';
import { MonoLabel, Panel } from './primitives';

/** Current and proposed screens in one frame with a draggable divider. */
export default function BeforeAfterSlider({
  before,
  after,
  beforeLabel,
  afterLabel,
  tone,
  caption,
  index,
}: {
  before: StoryImage;
  after: StoryImage;
  beforeLabel: string;
  afterLabel: string;
  tone: PanelTone;
  caption: string;
  index?: number;
}) {
  const [position, setPosition] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const setFromClientX = useCallback((clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, next)));
  }, []);

  const sizes = '(min-width: 1024px) 860px, 94vw';

  return (
    <Panel tone={tone} caption={caption} index={index}>
      <div className="mb-3 flex items-center justify-between gap-4 sm:mb-5" aria-hidden="true">
        <MonoLabel as="span" className="flex items-center gap-2 text-cs-ink">
          <span className="h-2 w-2 rounded-full bg-cs-ink" />
          {beforeLabel}
        </MonoLabel>
        <MonoLabel as="span" className="flex items-center gap-2 text-cs-ink">
          {afterLabel}
          <span className="h-2 w-2 rounded-full ring-1 ring-cs-ink" />
        </MonoLabel>
      </div>
      <div
        ref={frameRef}
        className="relative select-none overflow-hidden rounded-[10px] ring-1 ring-black/[0.06] sm:rounded-[14px]"
        style={{ aspectRatio: `${after.width} / ${after.height}`, touchAction: 'pan-y' }}
        onPointerDown={(event) => {
          dragging.current = true;
          event.currentTarget.setPointerCapture(event.pointerId);
          setFromClientX(event.clientX);
        }}
        onPointerMove={(event) => {
          if (dragging.current) setFromClientX(event.clientX);
        }}
        onPointerUp={() => {
          dragging.current = false;
        }}
        onPointerCancel={() => {
          dragging.current = false;
        }}
      >
        <Image
          src={after.src}
          alt={after.alt}
          width={after.width}
          height={after.height}
          loading="lazy"
          sizes={sizes}
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={before.src}
            alt={before.alt}
            width={before.width}
            height={before.height}
            loading="lazy"
            sizes={sizes}
            draggable={false}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Divider and handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-px bg-cs-ink"
          style={{ left: `${position}%` }}
        />
        <div
          role="slider"
          tabIndex={0}
          aria-label={`Compare ${beforeLabel.toLowerCase()} and ${afterLabel.toLowerCase()} tables`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          aria-valuetext={`${Math.round(position)}% ${beforeLabel}`}
          onKeyDown={(event) => {
            const step = event.shiftKey ? 10 : 4;
            let next: number | null = null;
            if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = position - step;
            if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = position + step;
            if (event.key === 'Home') next = 0;
            if (event.key === 'End') next = 100;
            if (next !== null) {
              event.preventDefault();
              setPosition(Math.min(100, Math.max(0, next)));
            }
          }}
          className="cs-focus absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full bg-cs-ink text-white"
          style={{ left: `${position}%`, touchAction: 'none' }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </Panel>
  );
}
