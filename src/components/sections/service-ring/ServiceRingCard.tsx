'use client';

import type React from 'react';
import { useState } from 'react';
import Image from 'next/image';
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
  reducedMotion,
  onSelectCard,
  style,
  className,
}: ServiceRingCardProps) {
  const router = useRouter();
  const [imageFailed, setImageFailed] = useState(false);
  const nodeLabel = `NODE.0${index + 1}`;
  const showCardImage = Boolean(item.cardImage && !imageFailed);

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

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };
    if (typeof doc.startViewTransition === 'function' && !reducedMotion) {
      doc.startViewTransition(() => {
        router.push(item.href);
      });
    } else {
      router.push(item.href);
    }
  };

  const accentTagClass =
    item.pillar === 'automate'
      ? 'text-(--ring-magenta)'
      : item.pillar === 'grow'
        ? 'text-(--ring-cyan)'
        : 'text-(--ring-link)';

  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={`${item.name}, ${index + 1} of ${total}`}
      data-ring-card={item.slug}
      data-active={isActive ? 'true' : undefined}
      style={style}
      className={cn('ring-card-slot group/card text-left', className)}
    >
      {/* Inner clipped 2D card body: single Ink glass surface with gradient border on active front card */}
      <div
        data-active={isActive ? 'true' : undefined}
        className="ring-card-face flex h-full w-full flex-col overflow-hidden rounded-[24px] p-5 lg:p-6"
      >
        {showCardImage && item.cardImage ? (
          <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-(--ring-canvas-mid)">
            <Image
              src={item.cardImage.url}
              alt={item.cardImage.alt}
              fill
              loading="lazy"
              priority={false}
              sizes="(min-width: 1024px) 400px, 85vw"
              className="object-cover"
              onError={() => setImageFailed(true)}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-(--ring-canvas-top)/80 via-(--ring-canvas-mid)/25 to-transparent"
            />
          </div>
        ) : (
          <ServiceRingVisual slug={item.slug} active={isActive} />
        )}

        <div className="mt-3 flex shrink-0 items-center justify-between gap-2 lg:mt-3.5">
          <span
            className={cn(
              'font-mono text-[10px] font-medium tracking-[0.12em] uppercase',
              isActive ? accentTagClass : 'text-(--ring-meta)',
            )}
          >
            [ {item.pillar} ]
          </span>
          <span
            aria-hidden="true"
            className={cn(
              'size-1.5 rounded-full',
              isActive ? 'bg-(--ring-cyan) shadow-[0_0_8px_var(--ring-cyan)]' : 'bg-white/25',
            )}
          />
        </div>

        <h4
          className={cn(
            'm-0 mt-1 shrink-0 font-heading text-[18px] leading-[1.22] font-bold tracking-[-0.01em]',
            isActive ? 'text-(--ring-text)' : 'text-white/75',
          )}
        >
          {item.name}
        </h4>

        <p
          className={cn(
            'mt-1.5 line-clamp-3 shrink-0 text-[12px] leading-[1.42]',
            isActive ? 'text-(--ring-text-muted)' : 'text-white/55',
          )}
        >
          {item.description}
        </p>

        <div className="mt-auto pt-2">
          <div className="flex flex-wrap gap-1.5">
            {item.chips.map((chip) => (
              <span
                key={chip}
                className={cn(
                  'rounded-md border border-white/10 bg-white/[0.06] px-2 py-0.5 text-[10.5px] font-medium',
                  isActive ? 'text-(--ring-text-muted)' : 'text-white/55',
                )}
              >
                {chip}
              </span>
            ))}
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-white/10 pt-2">
            <Link
              href={item.href}
              onClick={handleLinkClick}
              onFocus={() => {
                if (!isActive) onSelectCard(index);
              }}
              className={cn(
                'inline-flex min-h-7 items-center gap-1.5 text-[12.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ring-link)',
                isActive
                  ? 'text-(--ring-text) hover:text-(--ring-link)'
                  : 'text-white/60 hover:text-(--ring-text)',
              )}
            >
              <span>{item.ctaLabel}</span>
              <span className="sr-only"> {item.name}</span>
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-200 group-hover/card:translate-x-1"
                strokeWidth={1.75}
              />
            </Link>

            <span className="font-mono text-[10px] tracking-[0.08em] text-(--ring-meta)">
              {nodeLabel}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
