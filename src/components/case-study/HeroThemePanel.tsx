'use client';

import Image from 'next/image';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { CaseStudyStory } from '@/constants/caseStudyStories';
import { EASE, MonoLabel, ThemeSwitch, toneClass } from './primitives';
import { cn } from '@/lib/utils';

type Mode = 'light' | 'dark';

/**
 * Full width panel with the hero screen. Switching theme wipes the dark
 * version in (or out) with a circular clip-path that grows from the switch.
 */
export default function HeroThemePanel({
  hero,
}: {
  hero: CaseStudyStory['hero'];
}) {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<Mode>('light');
  const [clip, setClip] = useState({ x: 0, y: 0, r: 0 });
  const touched = useRef(false);
  const screenRef = useRef<HTMLDivElement>(null);
  const switchRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();
  const [viewport, setViewport] = useState(900);
  useEffect(() => {
    const update = () => setViewport(window.innerHeight || 900);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  const scale = useTransform(scrollY, [0, viewport], [0.94, 1], {
    clamp: true,
  });

  // Wipe origin: centre of the switch, in the screen's coordinate space.
  const measure = useCallback(() => {
    const el = screenRef.current;
    const screen = el?.getBoundingClientRect();
    const toggle = switchRef.current?.getBoundingClientRect();
    if (!el || !screen || !toggle || el.offsetWidth === 0) return null;
    // The panel is scaled while scrolling; convert to unscaled local pixels.
    const k = screen.width / el.offsetWidth;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    const x = (toggle.left + toggle.width / 2 - screen.left) / k;
    const y = (toggle.top + toggle.height / 2 - screen.top) / k;
    const r = Math.hypot(Math.max(x, w - x), Math.max(y, h - y));
    return { x, y, r };
  }, []);

  const apply = useCallback(
    (next: Mode) => {
      const m = measure();
      if (m) setClip(m);
      setMode(next);
    },
    [measure]
  );

  useEffect(() => {
    const m = measure();
    if (m) setClip(m);
    const onResize = () => {
      const fresh = measure();
      if (fresh) setClip(fresh);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [measure]);

  // Run the wipe once on its own so visitors see it without touching anything.
  // Timed from when the screen is properly in view, so it is not missed on
  // short viewports where the hero starts below the fold.
  const heroInView = useInView(screenRef, { amount: 0.2, once: true });
  useEffect(() => {
    if (reduce || !heroInView) return;
    const timer = window.setTimeout(() => {
      if (!touched.current) apply('dark');
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [apply, reduce, heroInView]);

  const radius = mode === 'dark' ? clip.r : 0;

  return (
    <motion.div style={reduce ? undefined : { scale }} className="origin-top">
      <motion.section
        aria-label="Hero screen"
        initial={
          reduce
            ? { opacity: 0 }
            : { opacity: 0, scale: 1.03, filter: 'blur(16px)' }
        }
        animate={
          reduce
            ? { opacity: 1 }
            : { opacity: 1, scale: 1, filter: 'blur(0px)' }
        }
        transition={{ duration: 1.1, ease: EASE, delay: 0.25 }}
        className={cn(
          'relative overflow-hidden rounded-[20px] px-3 pb-3 pt-3 sm:px-8 sm:pb-8 sm:pt-6 lg:px-14 lg:pb-14 lg:pt-8',
          toneClass[hero.tone]
        )}
      >
        <div className="mb-3 flex items-center justify-between gap-4 sm:mb-6 lg:mb-8">
          <MonoLabel className="text-white/70">{hero.caption}</MonoLabel>
          <ThemeSwitch
            buttonRef={switchRef}
            value={mode}
            onDark
            label="Hero screen theme"
            onChange={(next) => {
              touched.current = true;
              apply(next);
            }}
          />
        </div>

        <div
          ref={screenRef}
          className="relative overflow-hidden rounded-[10px] ring-1 ring-white/10 sm:rounded-[14px]"
          style={{
            aspectRatio: `${hero.image.light.width} / ${hero.image.light.height}`,
          }}
        >
          <Image
            src={hero.image.light.src}
            alt={hero.image.light.alt}
            width={hero.image.light.width}
            height={hero.image.light.height}
            priority
            sizes="(min-width: 1280px) 1180px, 94vw"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            aria-hidden={mode !== 'dark'}
            className="absolute inset-0"
            style={{
              clipPath: `circle(${radius}px at ${clip.x}px ${clip.y}px)`,
              transition: reduce
                ? 'none'
                : 'clip-path 700ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <Image
              src={hero.image.dark.src}
              alt={mode === 'dark' ? hero.image.dark.alt : ''}
              width={hero.image.dark.width}
              height={hero.image.dark.height}
              priority
              sizes="(min-width: 1280px) 1180px, 94vw"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
}
