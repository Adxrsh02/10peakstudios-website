import '@/styles/service-ring.css';
import dynamic from 'next/dynamic';
import { Section } from '@/components/ui/primitives';
import { contactPath, routes } from '@/content/navigation';
import { pillars, servicePath, services } from '@/content/services';
import type { RingPillarMeta, RingServiceItem } from './ring-types';

/* Lazy-split client ring code WITH SSR enabled so all 8 service names, descriptions, and links
   render immediately in static HTML for SEO, zero CLS, and full no-JS usability. */
const ServiceRingInteractive = dynamic(() =>
  import('./ServiceRingInteractive').then((m) => m.ServiceRingInteractive),
);

type ServiceRingProps = {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  lead: string;
  stageFooterPrompt: string;
  stageFooterCta: { label: string; href: string };
};

export function ServiceRing({
  eyebrow,
  titleLead,
  titleAccent,
  lead,
  stageFooterPrompt,
  stageFooterCta,
}: ServiceRingProps) {
  const liveRoutes = new Set(routes.filter((r) => r.status === 'live').map((r) => r.path));
  const pillarIndexMap = new Map(pillars.map((p, idx) => [p.id, idx]));

  const items: RingServiceItem[] = services.map((service) => {
    const path = servicePath(service.slug);
    const isLive = liveRoutes.has(path);
    return {
      slug: service.slug,
      name: service.name,
      pillar: service.pillar,
      description: service.ringDescription ?? service.oneLine,
      chips: service.ringChips ?? service.offerings.slice(0, 3),
      isLive,
      href: isLive ? path : `${contactPath}?service=${service.slug}`,
      ctaLabel: isLive ? 'Explore' : 'Ask about this',
      pillarIndex: pillarIndexMap.get(service.pillar) ?? 0,
      cardImage: service.cardImage,
    };
  });

  const pillarMeta: RingPillarMeta[] = pillars.map((pillar) => {
    const count = items.filter((item) => item.pillar === pillar.id).length;
    const startIndex = Math.max(
      0,
      items.findIndex((item) => item.pillar === pillar.id),
    );
    return {
      id: pillar.id,
      name: pillar.name,
      count,
      startIndex,
      tag: pillar.ringTag ?? `PILLAR // ${pillar.name.toUpperCase()}`,
      summary: pillar.ringSummary ?? pillar.definition,
    };
  });

  return (
    <Section surface="paper" width="wide" aria-labelledby="pillars-title" data-service-ring="">
      <ServiceRingInteractive
        eyebrow={eyebrow}
        titleLead={titleLead}
        titleAccent={titleAccent}
        lead={lead}
        stageFooterPrompt={stageFooterPrompt}
        stageFooterCtaLabel={stageFooterCta.label}
        stageFooterCtaHref={stageFooterCta.href}
        items={items}
        pillars={pillarMeta}
      />
    </Section>
  );
}
