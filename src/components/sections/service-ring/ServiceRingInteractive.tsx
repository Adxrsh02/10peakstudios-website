'use client';

import { useCallback, useState, useSyncExternalStore } from 'react';
import { track } from '@/lib/analytics';
import { RingHeading } from './RingHeading';
import { RingStage } from './RingStage';
import type { RingPillarMeta, RingServiceItem } from './ring-types';

type ServiceRingInteractiveProps = {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  lead: string;
  stageFooterPrompt: string;
  stageFooterCtaLabel: string;
  stageFooterCtaHref: string;
  items: readonly RingServiceItem[];
  pillars: readonly RingPillarMeta[];
};

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', callback);

  const obs = new MutationObserver(callback);
  obs.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-motion-tier'],
  });

  return () => {
    mq.removeEventListener('change', callback);
    obs.disconnect();
  };
}

function getReducedMotionSnapshot() {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.documentElement.dataset.motionTier === '0'
  );
}

export function ServiceRingInteractive({
  eyebrow,
  titleLead,
  titleAccent,
  lead,
  stageFooterPrompt,
  stageFooterCtaLabel,
  stageFooterCtaHref,
  items,
  pillars,
}: ServiceRingInteractiveProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );

  const activeItem = items[activeIndex] ?? items[0];
  const activePillar = activeItem?.pillar ?? 'build';

  const handleIndexChange = useCallback(
    (nextIdx: number, source: 'scroll' | 'nav' | 'pillar') => {
      const clamped = ((nextIdx % items.length) + items.length) % items.length;
      const nextItem = items[clamped];
      setActiveIndex(clamped);
      if (nextItem && source !== 'scroll') {
        track('home_service_ring_rotate', {
          pillar: nextItem.pillar,
          service_slug: nextItem.slug,
        });
      }
    },
    [items],
  );

  const handleSelectPillar = useCallback(
    (pillar: RingPillarMeta) => {
      track('home_pillar_jump', { pillar: pillar.id });
      handleIndexChange(pillar.startIndex, 'pillar');
    },
    [handleIndexChange],
  );

  return (
    <div>
      <RingHeading
        eyebrow={eyebrow}
        titleLead={titleLead}
        titleAccent={titleAccent}
        lead={lead}
        pillars={pillars}
        activePillar={activePillar}
        onSelectPillar={handleSelectPillar}
      />

      <RingStage
        items={items}
        pillars={pillars}
        activeIndex={activeIndex}
        reducedMotion={reducedMotion}
        stageFooterPrompt={stageFooterPrompt}
        stageFooterCtaLabel={stageFooterCtaLabel}
        stageFooterCtaHref={stageFooterCtaHref}
        onIndexChange={handleIndexChange}
      />
    </div>
  );
}
