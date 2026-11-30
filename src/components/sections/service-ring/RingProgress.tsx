'use client';

import { Fragment } from 'react';
import { cn } from '@/lib/cn';
import type { RingPillarMeta, RingServiceItem } from './ring-types';

type RingProgressProps = {
  items: readonly RingServiceItem[];
  pillars: readonly RingPillarMeta[];
  activeIndex: number;
  onSelect: (index: number) => void;
};

export function RingProgress({ items, pillars, activeIndex, onSelect }: RingProgressProps) {
  return (
    <div
      role="group"
      aria-label="Service progress"
      className="relative z-10 flex items-center gap-2 rounded-pill border border-white/10 bg-white/[0.04] px-3 py-1"
    >
      {pillars.map((pillar, pIdx) => {
        const pillarItems = items
          .map((item, idx) => ({ item, idx }))
          .filter(({ item }) => item.pillar === pillar.id);

        return (
          <Fragment key={pillar.id}>
            {pIdx > 0 && <span aria-hidden="true" className="h-3 w-px bg-white/20" />}
            <div className="flex items-center" title={`${pillar.name} services`}>
              {pillarItems.map(({ item, idx }) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    aria-label={`Select ${item.name}, ${idx + 1} of ${items.length}`}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => onSelect(idx)}
                    className="flex size-6 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--ring-link)"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'block rounded-full transition-all duration-300',
                        isActive
                          ? 'h-2 w-4 bg-gradient-to-r from-(--color-inverse-link) to-(--ring-cyan) shadow-[0_0_8px_var(--ring-cyan)]'
                          : 'size-1.5 bg-white/30 hover:bg-white/55',
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}
