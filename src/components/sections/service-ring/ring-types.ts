import type { PillarId } from '@/content/types';

export type RingServiceItem = {
  slug: string;
  name: string;
  pillar: PillarId;
  description: string;
  chips: readonly string[];
  isLive: boolean;
  href: string;
  ctaLabel: 'Explore' | 'Ask about this';
  pillarIndex: number;
  cardImage?:
    | {
        url: string;
        alt: string;
      }
    | undefined;
};

export type RingPillarMeta = {
  id: PillarId;
  name: string;
  count: number;
  startIndex: number;
  tag: string;
  summary: string;
};
