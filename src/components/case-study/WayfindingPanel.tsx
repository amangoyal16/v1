'use client';

import Image from 'next/image';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef, useState } from 'react';
import type {
  PanelTone,
  StoryImage,
  WayfindingMarker,
} from '@/constants/caseStudyStories';
import { cn } from '@/lib/utils';
import { EASE, Panel } from './primitives';

/**
 * A real screen with quiet markers on its navigation. Each marker pulses once
 * when the panel enters view; hovering or focusing one dims the rest of the
 * screen so the marked region stands out. Positions are percentages of the
 * image box, so the markers stay aligned at every width.
 */
export default function WayfindingPanel({
  image,
  markers,
  tone,
  caption,
  index,
}: {
  image: StoryImage;
  markers: WayfindingMarker[];
  tone: PanelTone;
  caption: string;
  index?: number;
}) {
  const reduce = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const inView = useInView(frameRef, { once: true, amount: 0.45 });
  const [active, setActive] = useState<number | null>(null);

  return (
    <Panel tone={tone} caption={caption} index={index}>
      <div
        ref={frameRef}
        className="relative overflow-hidden rounded-[10px] ring-1 ring-black/[0.06] sm:rounded-[14px]"
        style={{ aspectRatio: `${image.width} / ${image.height}` }}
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

        {markers.map((marker, i) => {
          const isActive = active === i;
          return (
            <button
              key={marker.label}
              type="button"
              aria-label={`${marker.label}: ${marker.description}`}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive((current) => (current === i ? null : current))}
              onFocus={() => setActive(i)}
              onBlur={() => setActive((current) => (current === i ? null : current))}
              className={cn(
                'group absolute rounded-full outline-none',
                isActive ? 'z-20' : 'z-10'
              )}
              style={{
                left: `${marker.x - marker.w / 2}%`,
                top: `${marker.y - marker.h / 2}%`,
                width: `${marker.w}%`,
                height: `${marker.h}%`,
              }}
            >
              {/* Spotlight: dims everything outside the marked region. */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full transition-[box-shadow] duration-300 ease-out"
                style={{
                  boxShadow: isActive
                    ? '0 0 0 200vmax rgba(15, 26, 20, 0.32)'
                    : '0 0 0 200vmax rgba(15, 26, 20, 0)',
                }}
              />
              {/* Ring */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full ring-[1.5px] ring-cs-ink group-focus-visible:ring-2"
              />
              {/* One pulse when the panel enters view. */}
              {!reduce ? (
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-cs-ink"
                  initial={{ opacity: 0, scale: 1 }}
                  animate={
                    inView
                      ? { opacity: [0, 0.7, 0], scale: [1, 1.18, 1.32] }
                      : { opacity: 0, scale: 1 }
                  }
                  transition={{ duration: 1.1, ease: EASE, delay: 0.4 + i * 0.5 }}
                />
              ) : null}
              <span
                className={cn(
                  'absolute left-full top-1/2 ml-1.5 -translate-y-1/2 whitespace-nowrap rounded-full px-2 py-0.5 font-mono text-[10px] uppercase leading-4 tracking-[0.06em] transition-colors duration-300 sm:ml-2.5 sm:px-2.5 sm:py-1 sm:text-[12px]',
                  isActive ? 'bg-cs-ink text-white' : 'bg-white text-cs-ink ring-1 ring-black/15',
                  'group-focus-visible:ring-2 group-focus-visible:ring-white group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-cs-ink'
                )}
              >
                {marker.label}
              </span>
            </button>
          );
        })}
      </div>
    </Panel>
  );
}
