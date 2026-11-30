import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { home } from '@/content/home';
import { routes } from '@/content/navigation';
import { pillars, servicePath, services, servicesByPillar } from '@/content/services';

const BANNED_WORDS = [
  'elevate',
  'unlock',
  'seamless',
  'cutting-edge',
  'revolutionize',
  'empower',
  'game-changer',
  'next-level',
  'synergy',
  'harness',
  'robust',
  'leverage',
];

describe('Home What We Do (Service Ring) integrity', () => {
  it('computes pillar counts cleanly from single-source services catalog', () => {
    expect(pillars.map((p) => [p.id, servicesByPillar(p.id).length])).toEqual([
      ['build', 4],
      ['automate', 1],
      ['grow', 3],
    ]);
    expect(services).toHaveLength(8);
  });

  it('provides concise ring descriptions and 3 chips per service with zero banned words or TikTok', () => {
    const combined = JSON.stringify({ services, pillars, section: home.pillars }).toLowerCase();
    expect(combined).not.toContain('tiktok');
    expect(combined).not.toContain('[placeholder');
    expect(combined).not.toContain('[confirm');

    for (const banned of BANNED_WORDS) {
      expect(combined).not.toContain(banned);
    }

    for (const s of services) {
      expect(s.ringDescription?.length ?? 0).toBeGreaterThan(20);
      expect(s.ringChips).toHaveLength(3);
    }
  });

  it('derives live vs stub route links automatically from navigation status', () => {
    const livePaths = new Set(routes.filter((r) => r.status === 'live').map((r) => r.path));
    const liveServices = services.filter((s) => livePaths.has(servicePath(s.slug)));
    const stubServices = services.filter((s) => !livePaths.has(servicePath(s.slug)));

    expect(liveServices.map((s) => s.slug)).toEqual([
      'website-development',
      'web-app-development',
      'digital-marketing',
    ]);
    expect(stubServices.length).toBe(5);
  });

  it('uses zero raw hex colors inside service-ring TSX components (RUL-ST-01)', () => {
    const dir = path.join(process.cwd(), 'src', 'components', 'sections', 'service-ring');
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.tsx'));
    for (const file of files) {
      const source = fs.readFileSync(path.join(dir, file), 'utf8');
      expect(source, file).not.toMatch(/#[0-9a-fA-F]{3,6}\b/);
    }
  });
});
