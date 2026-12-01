'use client';

import Image from 'next/image';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { useRef } from 'react';
import type { PanelTone, StoryImage } from '@/constants/caseStudyStories';
import { Panel } from './primitives';

// Resting offsets (px) for the staggered heights, and parallax travel.
const OFFSETS = [0, 56, 16, 72];
const TRAVEL = [-28, 22, -18, 30];

function Phone({
  image,
  i,
  progress,
  reduce,
}: {
  image: StoryImage;
  i: number;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const y = useTransform(progress, [0, 1], [TRAVEL[i], -TRAVEL[i]]);
  return (
    <motion.div
      style={reduce ? undefined : { y }}
      className="min-w-0"
    >
      <div
        className="relative overflow-hidden rounded-[18px] ring-1 ring-white/15 sm:rounded-[26px]"
        style={{
          aspectRatio: `${image.width} / ${image.height}`,
          marginTop: `calc(${OFFSETS[i % OFFSETS.length]} * var(--cs-phone-unit, 1px))`,
        }}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          sizes="(min-width: 1024px) 200px, (min-width: 640px) 22vw, 44vw"
          className="h-full w-full object-cover"
        />
      </div>
    </motion.div>
  );
}

/** Phone screens at staggered heights with a gentle scroll parallax. */
export default function PhoneGroup({
  phones,
  tone,
  caption,
  index,
}: {
  phones: StoryImage[];
  tone: PanelTone;
  caption: string;
  index?: number;
}) {
  const reduce = Boolean(useReducedMotion());
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  return (
    <Panel
      tone={tone}
      caption={caption}
      index={index}
      innerClassName="px-5 pb-10 pt-8 sm:px-10 sm:pb-16 sm:pt-12 lg:px-14"
    >
      <div
        ref={ref}
        className="relative grid grid-cols-2 gap-4 [--cs-phone-unit:0.5px] sm:grid-cols-4 sm:gap-6 sm:[--cs-phone-unit:1px] lg:gap-8"
      >
        {phones.map((image, i) => (
          <Phone
            key={image.src}
            image={image}
            i={i}
            progress={scrollYProgress}
            reduce={reduce}
          />
        ))}
      </div>
    </Panel>
  );
}
