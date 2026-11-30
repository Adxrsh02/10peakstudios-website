'use client';

import { useEffect, useRef, type RefObject } from 'react';
import type { PillarId } from '@/content/types';
import { cn } from '@/lib/cn';
import type { RingPillarMeta } from './ring-types';

type StickyCoverflowTabsProps = {
  pillars: readonly RingPillarMeta[];
  activePillar: PillarId;
  onSelectPillar: (startIndex: number, pillarId: PillarId) => void;
};

/** Sticky pillar jump bar shown inside the dark inset stage on mobile & tablet (< 1024px). */
export function MobileCoverflowTabs({
  pillars,
  activePillar,
  onSelectPillar,
}: StickyCoverflowTabsProps) {
  return (
    <div
      role="group"
      aria-label="Jump to pillar"
      className="sticky top-2 z-20 mb-4 flex items-center justify-center gap-1.5 lg:hidden"
    >
      <div className="ring-pill-glass inline-flex items-center gap-1 rounded-pill p-1">
        {pillars.map((pillar) => {
          const isActive = pillar.id === activePillar;
          return (
            <button
              key={pillar.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectPillar(pillar.startIndex, pillar.id)}
              className={cn(
                'min-h-10 rounded-pill px-3.5 py-1.5 text-caption font-semibold transition-colors',
                isActive
                  ? 'bg-(--color-peak-violet) text-white'
                  : 'text-(--ring-text-muted) hover:text-(--ring-text)',
              )}
            >
              {pillar.name} ({pillar.count})
            </button>
          );
        })}
      </div>
    </div>
  );
}

type UseMobileCoverflowArgs = {
  scrollerRef: RefObject<HTMLDivElement | null>;
  enabled: boolean;
  activeIndex: number;
  reducedMotion: boolean;
  onScrollSelect: (index: number) => void;
};

/**
 * Passive CSS scroll-snap coverflow controller for `< 1024px` viewports.
 * Shares the single 8-card DOM track so screen readers, Tab order, and SEO see exactly 8 services.
 */
export function useMobileCoverflow({
  scrollerRef,
  enabled,
  activeIndex,
  reducedMotion,
  onScrollSelect,
}: UseMobileCoverflowArgs) {
  const rafRef = useRef(0);
  const programmaticRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller || !enabled) {
      if (scroller) {
        Array.from(scroller.children).forEach((child) => {
          const el = child as HTMLElement;
          if (el.dataset.mobileCoverflow) {
            el.style.transform = '';
            el.style.opacity = '';
            delete el.dataset.mobileCoverflow;
          }
        });
      }
      return;
    }

    const applyCoverflowTransforms = () => {
      rafRef.current = 0;
      const children = Array.from(scroller.children) as HTMLElement[];
      if (children.length === 0) return;

      const center = scroller.scrollLeft + scroller.clientWidth / 2;
      let closestIdx = 0;
      let minDist = Infinity;

      children.forEach((child, idx) => {
        const cardCenter = child.offsetLeft + child.offsetWidth / 2;
        const dist = cardCenter - center;
        const absDist = Math.abs(dist);
        if (absDist < minDist) {
          minDist = absDist;
          closestIdx = idx;
        }
        if (!reducedMotion) {
          const ratio = Math.max(-1, Math.min(1, dist / Math.max(1, scroller.clientWidth * 0.72)));
          const scale = (1 - Math.abs(ratio) * 0.08).toFixed(3);
          const rotY = (-ratio * 14).toFixed(2);
          const opacity = Math.max(0.58, 1 - Math.abs(ratio) * 0.36).toFixed(2);
          child.dataset.mobileCoverflow = '1';
          child.style.transform = `perspective(900px) rotateY(${rotY}deg) scale(${scale})`;
          child.style.opacity = opacity;
        }
      });

      if (!programmaticRef.current && closestIdx !== activeIndex) {
        onScrollSelect(closestIdx);
      }
    };

    applyCoverflowTransforms();

    const onScroll = () => {
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(applyCoverflowTransforms);
      }
    };

    scroller.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      scroller.removeEventListener('scroll', onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [activeIndex, enabled, onScrollSelect, reducedMotion, scrollerRef]);

  return (index: number) => {
    const scroller = scrollerRef.current;
    const target = scroller?.children[index] as HTMLElement | undefined;
    if (!scroller || !target || !enabled) return;

    programmaticRef.current = true;
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      programmaticRef.current = false;
    }, 550);

    const left = target.offsetLeft - (scroller.clientWidth - target.offsetWidth) / 2;
    scroller.scrollTo({
      left: Math.max(0, left),
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };
}
