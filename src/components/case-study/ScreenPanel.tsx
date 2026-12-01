'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { PanelTone, StoryImage } from '@/constants/caseStudyStories';
import { MonoLabel, Panel } from './primitives';

const LENS = 200;
const ZOOM = 2;

/** One dense screen in a tinted panel, with an optional 2x inspect lens. */
export default function ScreenPanel({
  image,
  tone,
  caption,
  lens = false,
  index,
}: {
  image: StoryImage;
  tone: PanelTone;
  caption: string;
  lens?: boolean;
  index?: number;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [finePointer, setFinePointer] = useState(false);
  const [state, setState] = useState<{
    x: number;
    y: number;
    w: number;
    h: number;
  } | null>(null);

  useEffect(() => {
    if (!lens) return;
    const query = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setFinePointer(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, [lens]);

  const lensOn = lens && finePointer;

  return (
    <Panel tone={tone} caption={caption} index={index}>
      {lensOn ? (
        <div className="mb-3 flex justify-end sm:mb-5" aria-hidden="true">
          <MonoLabel as="span" className="flex items-center gap-2 text-cs-ink">
            <span className="h-3 w-3 rounded-full ring-1 ring-cs-ink" />
            Inspect 2x
          </MonoLabel>
        </div>
      ) : null}
      <div
        ref={frameRef}
        className="relative overflow-hidden rounded-[10px] ring-1 ring-black/[0.06] sm:rounded-[14px]"
        style={{
          aspectRatio: `${image.width} / ${image.height}`,
          cursor: lensOn ? 'none' : undefined,
        }}
        onPointerMove={
          lensOn
            ? (event) => {
                if (event.pointerType !== 'mouse') return;
                const rect = event.currentTarget.getBoundingClientRect();
                const el = event.currentTarget;
                // Work in unscaled local pixels in case a parent is transformed.
                const k = rect.width / el.offsetWidth;
                setState({
                  x: (event.clientX - rect.left) / k,
                  y: (event.clientY - rect.top) / k,
                  w: el.offsetWidth,
                  h: el.offsetHeight,
                });
              }
            : undefined
        }
        onPointerLeave={lensOn ? () => setState(null) : undefined}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          sizes="(min-width: 1024px) 860px, 94vw"
          className="h-full w-full object-cover"
        />
        {lensOn && state ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full ring-2 ring-white"
            style={{
              width: LENS,
              height: LENS,
              left: state.x - LENS / 2,
              top: state.y - LENS / 2,
              backgroundColor: '#ffffff',
              backgroundImage: `url(${image.src})`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: `${state.w * ZOOM}px ${state.h * ZOOM}px`,
              backgroundPosition: `${-(state.x * ZOOM - LENS / 2)}px ${-(state.y * ZOOM - LENS / 2)}px`,
              boxShadow: '0 0 0 1px rgba(17,19,17,0.25)',
            }}
          />
        ) : null}
      </div>
    </Panel>
  );
}
