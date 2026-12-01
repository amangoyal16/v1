'use client';

import Image from 'next/image';
import type {
  ComponentTile,
  PanelTone,
  SheetCrop,
  StoryImage,
} from '@/constants/caseStudyStories';
import { MonoLabel, Panel } from './primitives';

// Background colours of the exported sheets, so the crops sit flush.
const SHEET_LIGHT = '#F1EFEE';
const SHEET_DARK = '#101B14';
const TILE_RATIO = 0.75; // 4:3

/** Shows one region of a large component sheet, scaled to fill a 4:3 tile. */
function CroppedSheet({ image, crop }: { image: StoryImage; crop: SheetCrop }) {
  // Everything below is measured in tile widths.
  const imageHeight = image.height / image.width / crop.w;
  let top = TILE_RATIO / 2 - crop.y * imageHeight;
  if (imageHeight >= TILE_RATIO) {
    top = Math.min(0, Math.max(TILE_RATIO - imageHeight, top));
  } else {
    top = (TILE_RATIO - imageHeight) / 2;
  }

  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading="lazy"
      sizes={`(min-width: 1024px) ${Math.round(230 / crop.w)}px, ${Math.round(48 / crop.w)}vw`}
      className="absolute max-w-none"
      style={{
        width: `${100 / crop.w}%`,
        height: 'auto',
        left: `${(-crop.x / crop.w) * 100}%`,
        top: `${(top / TILE_RATIO) * 100}%`,
      }}
    />
  );
}

/** Component sheets as tiles. Hover or focus crossfades to the dark preview. */
export default function ComponentWall({
  tiles,
  tone,
  caption,
  note,
  index,
}: {
  tiles: ComponentTile[];
  tone: PanelTone;
  caption: string;
  note?: string;
  index?: number;
}) {
  return (
    <Panel tone={tone} caption={caption} note={note} index={index}>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
        {tiles.map((tile) => {
          const hasDark = Boolean(tile.dark);
          return (
            <li key={tile.name} className="min-w-0">
              <div
                tabIndex={hasDark ? 0 : undefined}
                role={hasDark ? 'group' : undefined}
                aria-label={
                  hasDark
                    ? `${tile.name}, light and dark. Hover or focus to see dark.`
                    : undefined
                }
                className="cs-focus group relative block aspect-[4/3] overflow-hidden rounded-[12px] ring-1 ring-black/[0.06]"
                style={{ background: SHEET_LIGHT }}
              >
                <CroppedSheet image={tile.light} crop={tile.lightCrop} />
                {tile.dark ? (
                  <div
                    className="absolute inset-0 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 group-focus-visible:opacity-100"
                    style={{ background: SHEET_DARK }}
                  >
                    <CroppedSheet
                      image={tile.dark}
                      crop={tile.darkCrop ?? tile.lightCrop}
                    />
                  </div>
                ) : null}
              </div>
              <div className="mt-2 flex items-center justify-between gap-2 px-0.5">
                <MonoLabel as="span" className="text-cs-ink">
                  {tile.name}
                </MonoLabel>
                {hasDark ? (
                  <span aria-hidden="true" className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-white ring-1 ring-black/25" />
                    <span className="h-2 w-2 rounded-full bg-cs-forest" />
                  </span>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}
