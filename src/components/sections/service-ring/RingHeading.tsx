'use client';

import type { PillarId } from '@/content/types';
import { cn } from '@/lib/cn';
import type { RingPillarMeta } from './ring-types';

type RingHeadingProps = {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  lead: string;
  pillars: readonly RingPillarMeta[];
  activePillar: PillarId;
  onSelectPillar?: (pillar: RingPillarMeta) => void;
};

function PillarDot({ id }: { id: PillarId }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'size-2 rounded-full',
        id === 'build' && 'bg-(--ring-cyan)',
        id === 'automate' && 'bg-(--color-lilac-spark)',
        id === 'grow' && 'bg-(--color-peak-violet)',
      )}
    />
  );
}

export function RingHeading({
  eyebrow,
  titleLead,
  titleAccent,
  lead,
  pillars,
  activePillar,
  onSelectPillar,
}: RingHeadingProps) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center lg:mb-12">
      <div className="mb-4 inline-flex items-center rounded-pill border border-(--color-peak-violet)/20 bg-(--color-peak-violet)/8 px-3.5 py-1">
        <span className="font-mono text-caption font-semibold tracking-[0.08em] text-(--color-deep-violet) uppercase">
          [ {eyebrow} ]
        </span>
      </div>

      <h2
        id="pillars-title"
        className="m-0 font-heading text-h1 font-bold tracking-tight text-foreground"
      >
        {titleLead} <span className="block text-arrow-rise sm:inline">{titleAccent}</span>
      </h2>

      <p className="mx-auto mt-4 max-w-2xl text-body-lg leading-relaxed text-muted-foreground">
        {lead}
      </p>

      <div
        role="group"
        aria-label="Filter by pillar"
        className="mt-7 flex flex-wrap items-center justify-center gap-2.5"
      >
        {pillars.map((pillar) => {
          const isActive = pillar.id === activePillar;
          return (
            <button
              key={pillar.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectPillar?.(pillar)}
              className={cn(
                'inline-flex min-h-11 items-center gap-2 rounded-pill px-5 py-2 text-small font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-peak-violet)',
                isActive
                  ? 'bg-(--color-peak-violet) text-white shadow-(--shadow-glow)'
                  : 'border border-border bg-background text-muted-foreground shadow-xs hover:border-(--color-peak-violet)/35 hover:text-foreground',
              )}
            >
              <span>{pillar.name}</span>
              <PillarDot id={pillar.id} />
              <span
                className={cn('text-caption', isActive ? 'text-white/90' : 'text-muted-foreground')}
              >
                {pillar.count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
