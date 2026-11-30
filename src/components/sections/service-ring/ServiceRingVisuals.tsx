import type { ReactNode } from 'react';
import { Bot, Play } from 'lucide-react';
import { cn } from '@/lib/cn';

type ServiceRingVisualProps = {
  slug: string;
  active?: boolean;
};

const VISUAL_HEADERS: Record<string, string> = {
  'website-development': 'PROTO://DESK',
  'web-app-development': 'CORE://STACK',
  'mobile-app-development': 'MOBILE://OS',
  'custom-software': 'SYS://ARCH',
  'ai-automation': 'AI://AGENT',
  'digital-marketing': 'SEO://RANK',
  'branding-design': 'BRAND://SYS',
  'video-ugc-ads': 'REEL://UGC',
};

function VisualFrame({
  label,
  accentDotClass = 'bg-(--ring-cyan)/70',
  children,
}: {
  label: string;
  accentDotClass?: string;
  children: ReactNode;
}) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-[154px] w-full shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-black/50 p-3"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-white/25" />
          <span className="size-1.5 rounded-full bg-white/25" />
          <span className={cn('size-1.5 rounded-full', accentDotClass)} />
        </div>
        <span className="font-mono text-[9.5px] tracking-[0.1em] text-(--ring-meta) uppercase">
          {label}
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-center pt-2">{children}</div>
    </div>
  );
}

/**
 * Pure geometric SVG/CSS visuals inside a unified three-dot glass frame.
 * Intentionally contains zero stats or interactive text and is hidden from AT.
 */
export function ServiceRingVisual({ slug, active = false }: ServiceRingVisualProps) {
  const label = VISUAL_HEADERS[slug] ?? 'SYS://NODE';
  const liftClass = active
    ? 'transition-transform duration-300 group-hover/card:-translate-y-0.5'
    : '';

  if (slug === 'website-development') {
    return (
      <VisualFrame label={label}>
        <div className={cn('space-y-2.5', liftClass)}>
          <div className="h-3 w-3/5 rounded-full bg-gradient-to-r from-(--color-peak-violet)/65 to-(--color-lilac-spark)/55" />
          <div className="grid grid-cols-3 gap-2">
            <div className="h-14 rounded-lg border border-white/8 bg-white/[0.08]" />
            <div className="h-14 rounded-lg border border-white/10 bg-white/[0.11]" />
            <div className="h-14 rounded-lg border border-white/8 bg-white/[0.06]" />
          </div>
        </div>
      </VisualFrame>
    );
  }

  if (slug === 'web-app-development') {
    return (
      <VisualFrame label={label}>
        <div className={cn('space-y-2.5', liftClass)}>
          <div className="grid grid-cols-4 gap-2">
            <div className="col-span-1 flex h-16 flex-col justify-between rounded-lg bg-white/10 p-2">
              <span className="h-1 w-4 rounded bg-white/35" />
              <span className="h-1.5 w-full rounded bg-(--color-lilac-spark)/65" />
            </div>
            <div className="col-span-3 flex h-16 items-end gap-1.5 rounded-lg bg-white/10 p-2">
              <span className="h-[35%] flex-1 rounded-t bg-(--ring-cyan)/40" />
              <span className="h-[58%] flex-1 rounded-t bg-(--ring-cyan)/60" />
              <span className="h-[82%] flex-1 rounded-t bg-(--ring-cyan)/85" />
              <span className="h-[46%] flex-1 rounded-t bg-(--ring-cyan)/50" />
              <span className="h-full flex-1 rounded-t bg-(--color-lilac-spark)" />
              <span className="h-[72%] flex-1 rounded-t bg-(--ring-cyan)/70" />
            </div>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-3/4 rounded-full bg-(--color-peak-violet)" />
          </div>
        </div>
      </VisualFrame>
    );
  }

  if (slug === 'mobile-app-development') {
    return (
      <VisualFrame label={label}>
        <div className="flex items-center justify-center">
          <div
            className={cn(
              'flex h-[106px] w-[78px] flex-col justify-between rounded-xl border border-white/15 bg-black/55 p-2 shadow-lg',
              liftClass,
            )}
          >
            <span className="mx-auto h-1 w-6 rounded-full bg-white/30" />
            <div className="space-y-1.5">
              <div className="flex h-7 items-center gap-1.5 rounded-md bg-(--color-peak-violet)/35 p-1">
                <span className="size-3 shrink-0 rounded-full bg-(--color-lilac-spark)/75" />
                <span className="h-1 w-full rounded bg-white/45" />
              </div>
              <div className="h-5 w-full rounded-md bg-white/8" />
            </div>
            <span className="mx-auto h-1 w-7 rounded-full bg-white/25" />
          </div>
        </div>
      </VisualFrame>
    );
  }

  if (slug === 'custom-software') {
    return (
      <VisualFrame label={label}>
        <div className={cn('space-y-3', liftClass)}>
          <div className="flex items-center justify-center gap-2">
            <span className="size-8 rounded-full border border-(--color-lilac-spark)/50 bg-(--color-peak-violet)/25" />
            <span className="h-0.5 w-7 bg-gradient-to-r from-(--color-peak-violet) to-(--color-lilac-spark)" />
            <span className="size-10 rounded-xl border border-white/25 bg-white/10" />
            <span className="h-0.5 w-7 bg-gradient-to-r from-(--color-lilac-spark) to-(--ring-cyan)" />
            <span className="size-8 rounded-full border border-(--ring-cyan)/50 bg-(--ring-cyan)/20" />
          </div>
          <div className="flex gap-1.5">
            <span className="h-1.5 w-1/4 rounded-full bg-white/20" />
            <span className="h-1.5 w-1/2 rounded-full bg-white/35" />
            <span className="h-1.5 w-1/4 rounded-full bg-white/20" />
          </div>
        </div>
      </VisualFrame>
    );
  }

  if (slug === 'ai-automation') {
    return (
      <VisualFrame label={label} accentDotClass="bg-(--ring-magenta)/80">
        <div className={cn('flex flex-col items-center justify-center gap-3', liftClass)}>
          <div className="flex size-14 items-center justify-center rounded-full bg-(--ring-magenta)/14">
            <div className="flex size-10 items-center justify-center rounded-full border border-(--ring-magenta)/50 bg-(--color-peak-violet)/40 text-(--color-inverse-link)">
              <Bot className="size-5" strokeWidth={1.75} />
            </div>
          </div>
          <div className="flex w-full justify-between px-1">
            <span className="h-1.5 w-14 rounded-full bg-white/25" />
            <span className="h-1.5 w-14 rounded-full bg-(--ring-cyan)/50" />
          </div>
        </div>
      </VisualFrame>
    );
  }

  if (slug === 'digital-marketing') {
    return (
      <VisualFrame label={label}>
        <div className={cn('space-y-2.5', liftClass)}>
          <div className="flex h-16 items-end gap-1.5 pt-1">
            <span className="h-[24%] flex-1 rounded-t bg-white/15" />
            <span className="h-[38%] flex-1 rounded-t bg-white/25" />
            <span className="h-[54%] flex-1 rounded-t bg-(--color-peak-violet)/50" />
            <span className="h-[70%] flex-1 rounded-t bg-(--color-lilac-spark)/70" />
            <span className="h-[86%] flex-1 rounded-t bg-(--ring-magenta)/80" />
            <span className="h-full flex-1 rounded-t bg-(--ring-cyan)" />
          </div>
          <div className="flex justify-between">
            <span className="h-1.5 w-14 rounded-full bg-white/20" />
            <span className="h-1.5 w-14 rounded-full bg-white/35" />
          </div>
        </div>
      </VisualFrame>
    );
  }

  if (slug === 'branding-design') {
    return (
      <VisualFrame label={label} accentDotClass="bg-(--color-lilac-spark)">
        <div className={cn('space-y-3', liftClass)}>
          <div className="flex items-center justify-center gap-3.5 pt-1">
            <span className="size-12 rounded-xl border border-white/20 bg-gradient-to-br from-(--color-peak-violet)/65 to-(--ring-magenta)/50" />
            <div className="space-y-2">
              <span className="block h-3 w-20 rounded-full bg-white/60" />
              <span className="block h-2 w-14 rounded-full bg-white/30" />
            </div>
          </div>
          <div className="flex justify-between">
            <span className="h-1.5 w-14 rounded-full bg-white/20" />
            <span className="h-1.5 w-14 rounded-full bg-(--ring-cyan)/45" />
          </div>
        </div>
      </VisualFrame>
    );
  }

  // video-ugc-ads
  return (
    <VisualFrame label={label} accentDotClass="bg-(--ring-magenta)/80">
      <div className="flex items-center justify-center">
        <div
          className={cn(
            'flex h-[104px] w-[76px] flex-col justify-between rounded-xl border border-white/15 bg-white/[0.08] p-2 shadow-lg',
            liftClass,
          )}
        >
          <div className="flex items-center justify-between">
            <span className="size-1.5 rounded-full bg-(--ring-magenta)" />
            <span className="h-1 w-6 rounded-full bg-white/35" />
          </div>
          <div className="mx-auto flex size-7 items-center justify-center rounded-full bg-white/20 text-white">
            <Play className="size-3.5 fill-current" strokeWidth={1.75} />
          </div>
          <div className="space-y-1">
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/20">
              <div className="h-full w-2/3 rounded-full bg-(--ring-magenta)" />
            </div>
            <div className="h-1 w-8 rounded-full bg-white/30" />
          </div>
        </div>
      </div>
    </VisualFrame>
  );
}
