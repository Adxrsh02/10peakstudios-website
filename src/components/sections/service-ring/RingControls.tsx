'use client';

import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { track } from '@/lib/analytics';

type RingNavControlsProps = {
  onPrev: () => void;
  onNext: () => void;
};

export function RingNavControls({ onPrev, onNext }: RingNavControlsProps) {
  return (
    <div className="flex items-center gap-2.5">
      <button
        type="button"
        onClick={onPrev}
        aria-label="Previous service"
        className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-(--ring-text) transition-colors hover:border-(--ring-link) hover:bg-(--color-peak-violet)/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ring-link)"
      >
        <ChevronLeft aria-hidden="true" className="size-5" strokeWidth={1.75} />
      </button>

      <button
        type="button"
        onClick={onNext}
        aria-label="Next service"
        className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-(--ring-text) transition-colors hover:border-(--ring-link) hover:bg-(--color-peak-violet)/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ring-link)"
      >
        <ChevronRight aria-hidden="true" className="size-5" strokeWidth={1.75} />
      </button>

      <span className="ml-1 hidden font-mono text-[11px] tracking-[0.02em] text-(--ring-text-muted) sm:inline">
        Swipe or use arrows
      </span>
    </div>
  );
}

type RingFooterCtaProps = {
  prompt: string;
  ctaLabel: string;
  ctaHref: string;
};

export function RingFooterCta({ prompt, ctaLabel, ctaHref }: RingFooterCtaProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-mono text-[10.5px] tracking-[0.08em] text-(--ring-meta) uppercase">
        {prompt}
      </span>
      <Link
        href={ctaHref}
        onClick={() => track('cta_click', { cta_id: 'ring-talk', location: 'what_we_do' })}
        className="inline-flex min-h-10 items-center rounded-pill border border-white/20 bg-white/10 px-4 py-1.5 text-small font-semibold text-(--ring-text) transition-colors hover:border-white/40 hover:bg-white/18"
      >
        {ctaLabel}
      </Link>
    </div>
  );
}
