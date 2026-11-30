'use client';

import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { track } from '@/lib/analytics';

type RingControlsProps = {
  onPrev: () => void;
  onNext: () => void;
  prompt: string;
  ctaLabel: string;
  ctaHref: string;
};

export function RingControls({ onPrev, onNext, prompt, ctaLabel, ctaHref }: RingControlsProps) {
  return (
    <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-4">
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous service"
          className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-(--ring-text) transition-colors hover:border-(--ring-link) hover:bg-(--color-peak-violet)/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ring-link)"
        >
          <ChevronLeft aria-hidden="true" className="size-5" strokeWidth={1.75} />
        </button>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next service"
          className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-(--ring-text) transition-colors hover:border-(--ring-link) hover:bg-(--color-peak-violet)/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ring-link)"
        >
          <ChevronRight aria-hidden="true" className="size-5" strokeWidth={1.75} />
        </button>

        <span className="ml-1 hidden font-mono text-[11px] text-(--ring-text-muted) md:inline">
          Swipe or use arrows
        </span>
      </div>

      <div className="hidden items-center gap-3 lg:flex">
        <span className="font-mono text-[11px] tracking-wider text-(--ring-meta) uppercase">
          {prompt}
        </span>
        <Link
          href={ctaHref}
          onClick={() => track('cta_click', { cta_id: 'ring-talk', location: 'what_we_do' })}
          className="inline-flex min-h-11 items-center rounded-pill border border-white/20 bg-white/10 px-5 py-2 text-small font-semibold text-(--ring-text) transition-colors hover:border-white/40 hover:bg-white/18"
        >
          {ctaLabel}
        </Link>
      </div>
    </div>
  );
}
