import { Bot, Play } from 'lucide-react';
import { cn } from '@/lib/cn';

type ServiceRingVisualProps = {
  slug: string;
  active?: boolean;
};

/**
 * Pure geometric SVG/CSS glass visuals for each of the 8 services.
 * Intentionally contains zero text characters or synthetic stats, and is hidden from AT.
 */
export function ServiceRingVisual({ slug, active = false }: ServiceRingVisualProps) {
  const liftClass = active
    ? 'transition-transform duration-300 group-hover/card:-translate-y-1'
    : '';

  if (slug === 'website-development') {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-32 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-3.5"
      >
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-white/25" />
          <span className="size-2 rounded-full bg-white/25" />
          <span className="size-2 rounded-full bg-(--ring-cyan)/60" />
        </div>
        <div className={cn('space-y-2', liftClass)}>
          <div className="h-3 w-2/3 rounded-full bg-gradient-to-r from-(--color-peak-violet)/55 to-(--color-lilac-spark)/45" />
          <div className="grid grid-cols-3 gap-2">
            <div className="h-10 rounded-md bg-white/10" />
            <div className="h-10 rounded-md bg-white/12" />
            <div className="h-10 rounded-md bg-white/8" />
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'web-app-development') {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-32 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-3.5"
      >
        <div className="flex items-center justify-between">
          <span className="h-1.5 w-14 rounded-full bg-(--ring-cyan)/50" />
          <span className="size-2 rounded-full bg-(--ring-cyan)" />
        </div>
        <div className={cn('grid grid-cols-4 gap-2', liftClass)}>
          <div className="col-span-1 flex h-12 flex-col justify-between rounded-md bg-white/10 p-1.5">
            <span className="h-1 w-4 rounded bg-white/30" />
            <span className="h-1.5 w-full rounded bg-(--color-lilac-spark)/55" />
          </div>
          <div className="col-span-3 flex h-12 items-end gap-1 rounded-md bg-white/10 p-1.5">
            <span className="h-[35%] w-1/6 rounded-t bg-(--ring-cyan)/40" />
            <span className="h-[55%] w-1/6 rounded-t bg-(--ring-cyan)/60" />
            <span className="h-[80%] w-1/6 rounded-t bg-(--ring-cyan)/85" />
            <span className="h-[45%] w-1/6 rounded-t bg-(--ring-cyan)/50" />
            <span className="h-[95%] w-1/6 rounded-t bg-(--color-lilac-spark)" />
            <span className="h-[70%] w-1/6 rounded-t bg-(--ring-cyan)/70" />
          </div>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-3/4 rounded-full bg-(--color-peak-violet)" />
        </div>
      </div>
    );
  }

  if (slug === 'mobile-app-development') {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-2.5"
      >
        <div
          className={cn(
            'flex h-28 w-20 flex-col justify-between rounded-xl border border-white/15 bg-black/45 p-2 shadow-lg',
            liftClass,
          )}
        >
          <span className="mx-auto h-1 w-6 rounded-full bg-white/30" />
          <div className="space-y-1.5">
            <div className="flex h-7 items-center gap-1.5 rounded-md bg-(--color-peak-violet)/30 p-1">
              <span className="size-3 shrink-0 rounded-full bg-(--color-lilac-spark)/70" />
              <span className="h-1 w-full rounded bg-white/45" />
            </div>
            <div className="h-5 w-full rounded-md bg-white/8" />
          </div>
          <span className="mx-auto h-1 w-7 rounded-full bg-white/25" />
        </div>
      </div>
    );
  }

  if (slug === 'custom-software') {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-32 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-3.5"
      >
        <div className="flex items-center justify-between">
          <span className="h-1.5 w-12 rounded-full bg-white/25" />
          <span className="h-1.5 w-8 rounded-full bg-(--ring-cyan)/60" />
        </div>
        <div className={cn('flex items-center justify-center gap-2 py-1', liftClass)}>
          <span className="size-7 rounded-full border border-(--color-lilac-spark)/45 bg-(--color-peak-violet)/25" />
          <span className="h-0.5 w-7 bg-gradient-to-r from-(--color-peak-violet) to-(--color-lilac-spark)" />
          <span className="size-9 rounded-lg border border-white/25 bg-white/10" />
          <span className="h-0.5 w-7 bg-gradient-to-r from-(--color-lilac-spark) to-(--ring-cyan)" />
          <span className="size-7 rounded-full border border-(--ring-cyan)/45 bg-(--ring-cyan)/20" />
        </div>
        <div className="flex gap-1.5">
          <span className="h-1 w-1/4 rounded-full bg-white/20" />
          <span className="h-1 w-1/2 rounded-full bg-white/35" />
          <span className="h-1 w-1/4 rounded-full bg-white/20" />
        </div>
      </div>
    );
  }

  if (slug === 'ai-automation') {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-32 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-3.5"
      >
        <div className="flex items-center justify-between">
          <span className="h-1.5 w-16 rounded-full bg-(--ring-magenta)/50" />
          <span className="size-2 rounded-full bg-(--ring-magenta)" />
        </div>
        <div className={cn('flex items-center justify-center', liftClass)}>
          <div className="flex size-14 items-center justify-center rounded-full bg-(--ring-magenta)/12">
            <div className="flex size-10 items-center justify-center rounded-full border border-(--ring-magenta)/45 bg-(--color-peak-violet)/35 text-(--color-inverse-link)">
              <Bot className="size-5" strokeWidth={1.75} />
            </div>
          </div>
        </div>
        <div className="flex justify-between">
          <span className="h-1 w-12 rounded-full bg-white/25" />
          <span className="h-1 w-12 rounded-full bg-(--ring-cyan)/45" />
        </div>
      </div>
    );
  }

  if (slug === 'digital-marketing') {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-32 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-3.5"
      >
        <div className="flex items-center justify-between">
          <span className="h-1.5 w-16 rounded-full bg-(--ring-cyan)/50" />
          <span className="h-1.5 w-8 rounded-full bg-(--color-lilac-spark)/60" />
        </div>
        <div className={cn('flex h-14 items-end gap-1.5 pt-2', liftClass)}>
          <span className="h-[22%] flex-1 rounded-t bg-white/15" />
          <span className="h-[38%] flex-1 rounded-t bg-white/25" />
          <span className="h-[52%] flex-1 rounded-t bg-(--color-peak-violet)/45" />
          <span className="h-[68%] flex-1 rounded-t bg-(--color-lilac-spark)/65" />
          <span className="h-[85%] flex-1 rounded-t bg-(--ring-magenta)/75" />
          <span className="h-full flex-1 rounded-t bg-(--ring-cyan)" />
        </div>
        <div className="flex justify-between">
          <span className="h-1 w-14 rounded-full bg-white/20" />
          <span className="h-1 w-14 rounded-full bg-white/30" />
        </div>
      </div>
    );
  }

  if (slug === 'branding-design') {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-32 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-3.5"
      >
        <div className="flex items-center justify-between">
          <span className="h-1.5 w-14 rounded-full bg-white/25" />
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-(--color-peak-violet)" />
            <span className="size-2.5 rounded-full bg-(--ring-magenta)" />
            <span className="size-2.5 rounded-full bg-(--ring-cyan)" />
          </div>
        </div>
        <div className={cn('flex items-center justify-center gap-3', liftClass)}>
          <span className="size-10 rounded-lg border border-white/20 bg-gradient-to-br from-(--color-peak-violet)/60 to-(--ring-magenta)/45" />
          <div className="space-y-1.5">
            <span className="block h-2.5 w-16 rounded-full bg-white/60" />
            <span className="block h-2 w-12 rounded-full bg-white/30" />
          </div>
        </div>
        <div className="flex justify-between">
          <span className="h-1 w-14 rounded-full bg-white/20" />
          <span className="h-1 w-14 rounded-full bg-(--ring-cyan)/40" />
        </div>
      </div>
    );
  }

  // video-ugc-ads
  return (
    <div
      aria-hidden="true"
      className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-2.5"
    >
      <div
        className={cn(
          'flex h-28 w-20 flex-col justify-between rounded-lg border border-white/15 bg-white/10 p-2 shadow-lg',
          liftClass,
        )}
      >
        <div className="flex items-center justify-between">
          <span className="size-1.5 rounded-full bg-(--ring-magenta)" />
          <span className="h-1 w-5 rounded-full bg-white/30" />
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
  );
}
