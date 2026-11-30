'use client';

import { useEffect, useRef } from 'react';
import type { PillarId } from '@/content/types';
import { cn } from '@/lib/cn';
import { ServiceRingCard } from './ServiceRingCard';
import type { RingPillarMeta, RingServiceItem } from './ring-types';

type MobileCoverflowProps = {
  items: readonly RingServiceItem[];
  pillars: readonly RingPillarMeta[];
  activeIndex: number;
  activePillar: PillarId;
  reducedMotion: boolean;
  onActiveChange: (index: number, source: 'scroll' | 'pillar') => void;
};

export function MobileCoverflow({
  items,
  pillars,
  activeIndex,
  activePillar,
  reducedMotion,
  onActiveChange,
}: MobileCoverflowProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);
  const programmaticRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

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
        const ratio = Math.max(-1, Math.min(1, dist / (scroller.clientWidth * 0.72)));
        const inner = child.firstElementChild as HTMLElement | null;
        if (inner && !reducedMotion) {
          const scale = (1 - Math.abs(ratio) * 0.08).toFixed(3);
          const rotY = (-ratio * 14).toFixed(2);
          const opacity = Math.max(0.58, 1 - Math.abs(ratio) * 0.36).toFixed(2);
          inner.style.transform = `perspective(900px) rotateY(${rotY}deg) scale(${scale})`;
          inner.style.opacity = opacity;
        }
      });

      if (!programmaticRef.current && closestIdx !== activeIndex) {
        onActiveChange(closestIdx, 'scroll');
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
  }, [activeIndex, onActiveChange, reducedMotion]);

  const scrollToIndex = (index: number, source: 'scroll' | 'pillar' = 'pillar') => {
    const scroller = scrollerRef.current;
    const target = scroller?.children[index] as HTMLElement | undefined;
    if (scroller && target) {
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
    }
    onActiveChange(index, source);
  };

  return (
    <div className="lg:hidden">
      {/* Sticky pillar tabs inside mobile/tablet stage */}
      <div
        role="group"
        aria-label="Jump to pillar"
        className="sticky top-2 z-20 mb-4 flex items-center justify-center gap-1.5"
      >
        <div className="ring-pill-glass inline-flex items-center gap-1 rounded-pill p-1">
          {pillars.map((pillar) => {
            const isActive = pillar.id === activePillar;
            return (
              <button
                key={pillar.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => scrollToIndex(pillar.startIndex, 'pillar')}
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

      <div
        ref={scrollerRef}
        aria-label="Services coverflow"
        className="ring-coverflow flex items-stretch gap-3.5 overflow-x-auto px-[7.5vw] py-2"
      >
        {items.map((item, idx) => (
          <div key={item.slug} className="ring-coverflow-item w-[85%] max-w-[336px] shrink-0">
            <ServiceRingCard
              item={item}
              index={idx}
              total={items.length}
              isActive={idx === activeIndex}
              isClickableSide={false}
              reducedMotion={reducedMotion}
              onSelectCard={(target) => scrollToIndex(target, 'scroll')}
              className="h-[420px]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
