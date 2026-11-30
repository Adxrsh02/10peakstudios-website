'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useMotionEffect } from '@/components/motion/MotionProvider';
import { track } from '@/lib/analytics';
import cloudinaryLoader from '@/lib/cloudinary-loader';
import { cn } from '@/lib/cn';
import { MobileCoverflowTabs, useMobileCoverflow } from './MobileCoverflow';
import { RingFooterCta, RingNavControls } from './RingControls';
import { RingProgress } from './RingProgress';
import { ServiceRingCard } from './ServiceRingCard';
import type { RingPillarMeta, RingServiceItem } from './ring-types';

type RingStageProps = {
  items: readonly RingServiceItem[];
  pillars: readonly RingPillarMeta[];
  activeIndex: number;
  reducedMotion: boolean;
  stageFooterPrompt: string;
  stageFooterCtaLabel: string;
  stageFooterCtaHref: string;
  onIndexChange: (index: number, source: 'scroll' | 'nav' | 'pillar') => void;
};

function subscribeDesktop(callback: () => void) {
  const mq = window.matchMedia('(min-width: 1024px)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getDesktopSnapshot() {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(min-width: 1024px)').matches;
}

const DESKTOP_CARD_WIDTH = 340;
const RING_RADIUS = Math.round((DESKTOP_CARD_WIDTH / 2 / Math.tan(Math.PI / 8)) * 1.2); // ~493px

function getCardTransform(offset: number): React.CSSProperties {
  const abs = Math.abs(offset);
  const dir = offset > 0 ? 1 : -1;

  if (abs === 0) {
    return {
      transform: `translate3d(0px, -6px, ${-RING_RADIUS}px) rotateY(0deg) translateZ(${RING_RADIUS}px) scale(1.06)`,
      opacity: 1,
      filter: 'none',
      zIndex: 40,
      pointerEvents: 'auto',
    };
  }

  if (abs === 1) {
    return {
      transform: `translate3d(0px, 0px, ${-RING_RADIUS}px) rotateY(${dir * 45}deg) translateZ(${RING_RADIUS}px) scale(0.9)`,
      opacity: 0.5,
      filter: 'blur(2px)',
      zIndex: 25,
      pointerEvents: 'none',
    };
  }

  if (abs === 2) {
    return {
      transform: `translate3d(${dir * 65}px, 0px, ${-RING_RADIUS}px) rotateY(${dir * 62}deg) translateZ(${RING_RADIUS}px) scale(0.8)`,
      opacity: 0.2,
      filter: 'blur(3px)',
      zIndex: 15,
      pointerEvents: 'none',
    };
  }

  if (abs === 3) {
    return {
      transform: `translate3d(0px, 0px, ${-RING_RADIUS}px) rotateY(${dir * 86}deg) translateZ(${RING_RADIUS}px) scale(0.72)`,
      opacity: 0.06,
      filter: 'blur(3px)',
      zIndex: 5,
      pointerEvents: 'none',
    };
  }

  return {
    transform: `translate3d(0px, 0px, ${-RING_RADIUS}px) rotateY(180deg) translateZ(${RING_RADIUS}px) scale(0.65)`,
    opacity: 0,
    filter: 'blur(3px)',
    zIndex: 1,
    pointerEvents: 'none',
  };
}

function wrapOffset(index: number, activeIndex: number, total: number): number {
  let norm = (((index - activeIndex) % total) + total) % total;
  if (norm > total / 2) norm -= total;
  return norm;
}

export function RingStage({
  items,
  pillars,
  activeIndex,
  reducedMotion,
  stageFooterPrompt,
  stageFooterCtaLabel,
  stageFooterCtaHref,
  onIndexChange,
}: RingStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<number | null>(null);
  const preloadedUrlsRef = useRef<Set<string>>(new Set());
  const [paused, setPaused] = useState(false);
  const [nearViewport, setNearViewport] = useState(false);
  const isDesktop = useSyncExternalStore(subscribeDesktop, getDesktopSnapshot, () => true);

  const activeItem = items[activeIndex] ?? items[0];
  const activePillarMeta = pillars.find((p) => p.id === activeItem?.pillar) ?? pillars[0];

  const total = items.length;
  const formattedIndex = `0${activeIndex + 1} / 0${total}`;

  const scrollMobileTo = useMobileCoverflow({
    scrollerRef: trackRef,
    enabled: !isDesktop && !reducedMotion,
    activeIndex,
    reducedMotion,
    onScrollSelect: useCallback((idx: number) => onIndexChange(idx, 'scroll'), [onIndexChange]),
  });

  // Pause decorative aurora glow animations when offscreen or tab is hidden
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    let offscreen = false;
    let hidden = document.hidden;
    const sync = () => setPaused(offscreen || hidden);

    const io = new IntersectionObserver(
      (entries) => {
        offscreen = !(entries[0]?.isIntersecting ?? false);
        sync();
      },
      { threshold: 0.01 },
    );
    io.observe(el);

    const onVis = () => {
      hidden = document.hidden;
      sync();
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  // Preload only the front card image once the ring approaches the viewport
  useEffect(() => {
    const el = stageRef.current;
    if (!el || nearViewport) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setNearViewport(true);
          io.disconnect();
        }
      },
      { rootMargin: '250px 0px', threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [nearViewport]);

  useEffect(() => {
    if (!nearViewport) return;
    const url = activeItem?.cardImage?.url;
    if (!url || preloadedUrlsRef.current.has(url)) return;

    preloadedUrlsRef.current.add(url);
    const img = new window.Image();
    img.sizes = '(min-width: 1024px) 400px, 85vw';
    img.srcset = [384, 640, 750, 828]
      .map((width) => `${cloudinaryLoader({ src: url, width })} ${width}w`)
      .join(', ');
  }, [nearViewport, activeItem]);

  // Desktop (>= 1024px) Tier 2 ScrollTrigger pin (145vh budget per PRD/Rules & Plan Q3)
  useMotionEffect(stageRef, ({ gsap, ScrollTrigger }, tier, root) => {
    if (tier === 0 || reducedMotion) return;

    const mm = gsap.matchMedia();

    if (tier === 2) {
      mm.add('(min-width: 1024px)', () => {
        gsap.fromTo(
          root,
          { scale: 0.96, opacity: 0.9 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.7,
            ease: 'peakRise',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: root, start: 'top 86%', once: true },
          },
        );

        let lastBucket = 0;
        const st = ScrollTrigger.create({
          trigger: root,
          start: 'top 76px',
          end: () => `+=${Math.round(window.innerHeight * 1.45)}`,
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (!self.isActive) return;
            const bucket = Math.min(
              total - 1,
              Math.max(0, Math.round(self.progress * (total - 1))),
            );
            if (bucket !== lastBucket) {
              lastBucket = bucket;
              onIndexChange(bucket, 'scroll');
            }
          },
        });

        return () => st.kill();
      });
    }

    return () => mm.revert();
  });

  const stepTo = useCallback(
    (target: number, source: 'scroll' | 'nav' | 'pillar' = 'nav') => {
      const wrapped = ((target % total) + total) % total;
      onIndexChange(wrapped, source);
      if (!isDesktop) {
        scrollMobileTo(wrapped);
      }
    },
    [isDesktop, onIndexChange, scrollMobileTo, total],
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepTo(activeIndex + 1, 'nav');
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepTo(activeIndex - 1, 'nav');
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDesktop) return;
    if (e.target instanceof Element && e.target.closest('a, button')) return;
    dragStartRef.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDesktop || dragStartRef.current === null) return;
    const dx = e.clientX - dragStartRef.current;
    dragStartRef.current = null;
    if (Math.abs(dx) > 40) {
      stepTo(dx < 0 ? activeIndex + 1 : activeIndex - 1, 'nav');
    }
  };

  // Reduced motion static grouped grid of all 8 services under the 3 pillar headings
  if (reducedMotion) {
    return (
      <div
        id="service-ring-stage"
        ref={stageRef}
        data-paused="true"
        className="ring-stage-shell relative mx-auto max-w-[1280px] overflow-hidden rounded-[24px] p-6 sm:p-10 md:rounded-[32px]"
      >
        <div className="space-y-10">
          {pillars.map((pillar) => {
            const pillarCards = items
              .map((item, idx) => ({ item, idx }))
              .filter(({ item }) => item.pillar === pillar.id);
            return (
              <div key={pillar.id} className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-3">
                  <h3 className="m-0 font-heading text-h4 font-bold text-(--ring-text)">
                    {pillar.name} ({pillar.count})
                  </h3>
                  <p className="text-small text-(--ring-text-muted)">{pillar.summary}</p>
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                  {pillarCards.map(({ item, idx }) => (
                    <ServiceRingCard
                      key={item.slug}
                      item={item}
                      index={idx}
                      total={total}
                      isActive
                      reducedMotion
                      onSelectCard={(i) => stepTo(i, 'nav')}
                      className="min-h-[420px]"
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      id="service-ring-stage"
      ref={stageRef}
      data-paused={paused ? 'true' : undefined}
      data-active-pillar={activePillarMeta?.id ?? 'build'}
      className="ring-stage-shell relative mx-auto flex min-h-[670px] max-w-[1280px] flex-col justify-between overflow-hidden rounded-[24px] p-4 select-none sm:p-7 md:rounded-[32px] lg:min-h-[750px] lg:p-11"
    >
      {/* Dynamic pillar-blended aurora orbs (opacity transitions only) */}
      <div
        aria-hidden="true"
        className={cn(
          'ring-aurora-orb pointer-events-none absolute -top-36 left-1/4 size-[30rem] rounded-full bg-(--color-peak-violet)/30 blur-[120px]',
          activePillarMeta?.id === 'build' ? 'opacity-100' : 'opacity-35',
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          'ring-aurora-orb pointer-events-none absolute -right-12 -bottom-32 size-[28rem] rounded-full bg-(--ring-magenta)/25 blur-[130px]',
          activePillarMeta?.id === 'automate' ? 'opacity-100' : 'opacity-30',
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          'ring-aurora-orb pointer-events-none absolute top-1/2 left-1/2 size-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--ring-cyan)/20 blur-[120px]',
          activePillarMeta?.id === 'grow' ? 'opacity-100' : 'opacity-25',
        )}
      />
      <div aria-hidden="true" className="ring-dot-matrix pointer-events-none absolute inset-0" />

      {/* Stage Header: Crossfading Pillar Readout & Telemetry Index */}
      <div className="relative z-10 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="ring-pulse-dot size-2 rounded-full bg-(--color-lilac-spark)"
            />
            <span className="font-mono text-caption font-medium tracking-[0.08em] text-(--ring-link) uppercase">
              {activePillarMeta?.tag}
            </span>
          </div>
          <h3 className="m-0 mt-1 font-heading text-h2 font-bold tracking-tight text-(--ring-text)">
            {activePillarMeta?.name.toUpperCase()}
          </h3>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 md:justify-end">
          <div className="ring-pill-glass rounded-pill px-4 py-1.5">
            <p className="m-0 text-small text-(--ring-text-muted)">{activePillarMeta?.summary}</p>
          </div>
          <span className="rounded-pill bg-black/45 px-3 py-1 font-mono text-caption text-(--ring-text-muted)">
            {formattedIndex}
          </span>
        </div>
      </div>

      {/* Screen reader live announcement when active card changes */}
      <div aria-live="polite" className="sr-only">
        {activeItem
          ? `${activeItem.name}, ${activePillarMeta?.name} pillar, ${activeIndex + 1} of ${total}`
          : ''}
      </div>

      {/* Mobile / tablet sticky pillar tabs (< 1024px) */}
      <MobileCoverflowTabs
        pillars={pillars}
        activePillar={activePillarMeta?.id ?? 'build'}
        onSelectPillar={(startIndex, pillarId) => {
          track('home_pillar_jump', { pillar: pillarId });
          stepTo(startIndex, 'pillar');
        }}
      />

      {/* Single 8-card semantic DOM list shared cleanly by Desktop CSS 3D Ring & Mobile Coverflow */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="10PeakStudio services"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragStartRef.current = null;
        }}
        className="ring-viewport relative my-3 w-full outline-none lg:my-4 lg:flex lg:min-h-[480px] lg:items-center lg:justify-center lg:overflow-x-clip lg:overflow-y-visible"
      >
        <div
          ref={trackRef}
          className="ring-coverflow ring-track relative flex w-full items-stretch gap-4 overflow-x-auto px-[7.5vw] py-3 lg:h-[460px] lg:items-center lg:justify-center lg:overflow-visible lg:px-0 lg:py-0"
        >
          {items.map((item, idx) => {
            const offset = wrapOffset(idx, activeIndex, total);
            const isFront = offset === 0;

            return (
              <ServiceRingCard
                key={item.slug}
                item={item}
                index={idx}
                total={total}
                isActive={isFront}
                reducedMotion={false}
                onSelectCard={(targetIdx) => stepTo(targetIdx, 'nav')}
                style={isDesktop ? getCardTransform(offset) : {}}
                className="ring-coverflow-item h-[464px] w-[85%] max-w-[340px] shrink-0 lg:absolute lg:h-[420px] lg:w-[340px]"
              />
            );
          })}
        </div>
      </div>

      {/* Stage Bottom Bar: Desktop grid [Nav + hint | Progress dots | Prompt + CTA]; Mobile [Dots top | Controls bottom] */}
      <div className="relative z-10 grid grid-cols-1 items-center gap-4 pt-3 lg:grid-cols-3">
        <div className="order-2 justify-self-center lg:order-1 lg:justify-self-start">
          <RingNavControls
            onPrev={() => stepTo(activeIndex - 1, 'nav')}
            onNext={() => stepTo(activeIndex + 1, 'nav')}
          />
        </div>

        <div className="order-1 justify-self-center lg:order-2">
          <RingProgress
            items={items}
            pillars={pillars}
            activeIndex={activeIndex}
            onSelect={(idx) => stepTo(idx, 'nav')}
          />
        </div>

        <div className="order-3 hidden justify-self-center sm:block lg:justify-self-end">
          <RingFooterCta
            prompt={stageFooterPrompt}
            ctaLabel={stageFooterCtaLabel}
            ctaHref={stageFooterCtaHref}
          />
        </div>
      </div>
    </div>
  );
}
