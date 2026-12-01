'use client';

import Image from 'next/image';
import type { StoryImage } from '@/constants/caseStudyStories';
import { Panel } from './primitives';
import type { PanelTone } from '@/constants/caseStudyStories';

const ROW_HEIGHT_CLASS = 'h-[92px] sm:h-[128px] lg:h-[148px]';

/** Rows of small screens drifting in opposite directions. Pauses on hover. */
export default function ScreenWall({
  rows,
  tone,
  caption,
  index,
}: {
  rows: StoryImage[][];
  tone: PanelTone;
  caption: string;
  index?: number;
}) {
  return (
    <Panel tone={tone} caption={caption} index={index} innerClassName="py-5 sm:py-8 lg:py-10">
      <div
        className="cs-wall flex flex-col gap-3 sm:gap-4"
        role="group"
        aria-label={`${rows.flat().length} product screens across admin, client portal and mobile`}
      >
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className="overflow-hidden">
            <div
              className="cs-drift flex w-max"
              data-direction={rowIndex % 2 === 1 ? 'reverse' : undefined}
              style={
                {
                  '--cs-drift-duration': `${70 + rowIndex * 18}s`,
                } as React.CSSProperties
              }
            >
              {/* The row is rendered twice so the loop is seamless. */}
              {[0, 1].map((copy) =>
                row.map((image) => (
                  <div
                    key={`${copy}-${image.src}`}
                    aria-hidden={copy === 1}
                    className={`${ROW_HEIGHT_CLASS} relative mr-3 shrink-0 sm:mr-4 overflow-hidden rounded-[8px] ring-1 ring-black/[0.06] sm:rounded-[10px]`}
                    style={{ aspectRatio: `${image.width} / ${image.height}` }}
                  >
                    <Image
                      src={image.src}
                      alt={copy === 0 ? image.alt : ''}
                      width={image.width}
                      height={image.height}
                      loading="lazy"
                      sizes="(min-width: 1024px) 220px, (min-width: 640px) 190px, 140px"
                      className="h-full w-full object-cover object-left-top"
                    />
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}
