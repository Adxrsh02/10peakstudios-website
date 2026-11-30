'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { track } from '@/lib/analytics';
import { cn } from '@/lib/cn';
import { ServiceRingVisual } from './ServiceRingVisuals';
import type { RingServiceItem } from './ring-types';

type ServiceRingCardProps = {
  item: RingServiceItem;
  index: number;
  total: number;
  isActive: boolean;
  isClickableSide: boolean;
  reducedMotion: boolean;
  onSelectCard: (index: number) => void;
  style?: React.CSSProperties;
  className?: string;
};

export function ServiceRingCard({
  item,
  index,
  total,
  isActive,
  isClickableSide,
  reducedMotion,
  onSelectCard,
  style,
  className,
}: ServiceRingCardProps) {
  const router = useRouter();
  const cardRef = useRef<HTMLDivElement>(null);
  const [launching, setLaunching] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isActive || reducedMotion) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    const rotY = ((nx - 0.5) * 18).toFixed(2);
    const rotX = ((0.5 - ny) * 14).toFixed(2);
    el.style.setProperty('--tilt-x', `${rotX}deg`);
    el.style.setProperty('--tilt-y', `${rotY}deg`);
    el.style.setProperty('--sheen-x', `${(nx * 100).toFixed(1)}%`);
    el.style.setProperty('--sheen-y', `${(ny * 100).toFixed(1)}%`);
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
  };

  const navigateWithTransition = () => {
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };
    setLaunching(true);
    window.setTimeout(() => {
      if (typeof doc.startViewTransition === 'function' && !reducedMotion) {
        doc.startViewTransition(() => {
          router.push(item.href);
        });
      } else {
        router.push(item.href);
      }
    }, 150);
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Allow Ctrl/Cmd/Shift/Alt/middle-click to open natively in a new tab
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    if (!isActive) {
      onSelectCard(index);
      return;
    }
    track('home_service_click', {
      service_slug: item.slug,
      link_kind: item.isLive ? 'live' : 'ask',
    });
    navigateWithTransition();
  };

  const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target instanceof Element && e.target.closest('a')) return;
    if (!isActive && isClickableSide) {
      onSelectCard(index);
    }
  };

  const nodeLabel = `0${index + 1}`;
  const accentText =
    item.pillar === 'automate'
      ? 'text-(--ring-magenta)'
      : item.pillar === 'grow'
        ? 'text-(--ring-cyan)'
        : 'text-(--ring-link)';

  const accentDot =
    item.pillar === 'automate'
      ? 'bg-(--ring-magenta)'
      : item.pillar === 'grow'
        ? 'bg-(--ring-cyan)'
        : 'bg-(--color-lilac-spark)';

  return (
    <div
      ref={cardRef}
      role="group"
      aria-roledescription="slide"
      aria-label={`${item.name}, ${index + 1} of ${total}`}
      data-ring-card={item.slug}
      data-active={isActive ? 'true' : undefined}
      data-launching={launching ? 'true' : undefined}
      onClick={handleCardClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={cn(
        'group/card relative flex flex-col justify-between overflow-hidden rounded-[22px] p-5 text-left ring-card sm:p-6',
        isClickableSide && !isActive && 'cursor-pointer',
        className,
      )}
    >
      {/* Interactive fine-pointer sheen on the front card */}
      {isActive && !reducedMotion && (
        <div
          aria-hidden="true"
          className="ring-card-sheen pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
        />
      )}

      <div
        className="relative z-10 flex flex-1 flex-col justify-between gap-4"
        style={
          isActive && !reducedMotion
            ? {
                transform: 'rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg))',
                transition: 'transform 160ms ease-out',
              }
            : undefined
        }
      >
        <div>
          <div className="mb-4">
            <ServiceRingVisual slug={item.slug} active={isActive} />
          </div>

          <div className="mb-2 flex items-center justify-between">
            <span
              className={cn(
                'font-mono text-[11px] font-medium tracking-[0.08em] uppercase',
                accentText,
              )}
            >
              [ {item.pillar} ]
            </span>
            <span aria-hidden="true" className={cn('size-1.5 rounded-full', accentDot)} />
          </div>

          <h4 className="m-0 font-heading text-h5 font-semibold text-(--ring-text)">{item.name}</h4>

          <p className="mt-2 line-clamp-3 text-small leading-relaxed text-(--ring-text-muted)">
            {item.description}
          </p>
        </div>

        <div className="pt-2">
          <div className="mb-4 flex flex-wrap gap-1.5">
            {item.chips.map((chip) => (
              <span
                key={chip}
                className="rounded-pill bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-(--ring-text-muted)"
              >
                {chip}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-3">
            <Link
              href={item.href}
              onClick={handleLinkClick}
              onFocus={() => {
                if (!isActive) onSelectCard(index);
              }}
              className={cn(
                'inline-flex min-h-11 items-center gap-1.5 text-small font-semibold text-(--ring-text) transition-colors hover:text-(--ring-link) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ring-link)',
              )}
            >
              <span>{item.ctaLabel}</span>
              <span className="sr-only"> {item.name}</span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover/card:translate-x-1"
                strokeWidth={1.75}
              />
            </Link>

            <span className="font-mono text-[11px] text-(--ring-meta)">{nodeLabel}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
