import AxeBuilder from '@axe-core/playwright';
import { devices, expect, test } from '@playwright/test';
import { routes } from '../../src/content/navigation';
import { servicePath, services } from '../../src/content/services';
import { isDesktop, quietVisit, waitForMotion } from './helpers';

test.describe('Home page (PRD 8.1)', () => {
  test('renders all sections in PRD order @smoke', async ({ page }) => {
    await quietVisit(page);
    const ids = await page
      .locator('main section[aria-labelledby]')
      .evaluateAll((els) => els.map((e) => e.getAttribute('aria-labelledby')));
    expect(ids).toEqual([
      'hero-title',
      'statement-title',
      'pillars-title',
      'build-title',
      'automate-title',
      'grow-title',
      'process-title',
      'audience-title',
      'why-title',
      'callout-title',
      'faq-title',
    ]);
    await expect(page.getByRole('region', { name: 'Security by design' })).toBeVisible();
    // Exactly two Obsidian surfaces: Automate spotlight + footer (Design.md 6.5)
    await expect(page.locator('.surface-inverse')).toHaveCount(2);
  });

  test('PRD-HOME-01: H1 is in server HTML and visible at first paint', async ({
    page,
    request,
  }) => {
    const html = await (await request.get('/')).text();
    expect(html).toMatch(/<h1[^>]*>.*Build\. Automate\..*Grow\./s);
    await page.goto('/', { waitUntil: 'commit' });
    const h1 = page.locator('h1');
    await h1.waitFor();
    expect(await h1.evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
    const lead = page.locator('#hero-title + p');
    expect(await lead.evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
  });

  test('PRD-HOME-04: What We Do derives live and stub links without linking to placeholders', async ({
    page,
  }) => {
    await quietVisit(page);
    const livePaths = new Set(routes.filter((r) => r.status === 'live').map((r) => r.path));
    const whatWeDo = page.locator('section[aria-labelledby="pillars-title"]');

    for (const service of services) {
      const slugPath = servicePath(service.slug);
      if (livePaths.has(slugPath)) {
        await expect(whatWeDo.locator(`a[href="${slugPath}"]`)).toBeAttached();
      } else {
        await expect(whatWeDo.locator(`a[href="/contact?service=${service.slug}"]`)).toBeAttached();
        await expect(whatWeDo.locator(`a[href="${slugPath}"]`)).toHaveCount(0);
      }
    }
  });

  test('PRD-HOME-05: no testimonials, client logos, metrics or awards', async ({ page }) => {
    await quietVisit(page);
    const text = (await page.locator('main').innerText()).toLowerCase();
    for (const banned of [
      'testimonial',
      'award',
      'certified',
      'trusted by',
      'clients served',
      '5-star',
    ]) {
      expect(text).not.toContain(banned);
    }
  });

  test('SEO metadata and JSON-LD (PRD 11)', async ({ page }) => {
    await quietVisit(page);
    await expect(page).toHaveTitle('Premium Websites, Web Apps & AI Automation | 10PeakStudio');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      /^10PeakStudio builds premium websites/,
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://10peakstudios.com',
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      /\/og\/home\.png$/,
    );
    const types = await page.locator('script[type="application/ld+json"]').evaluateAll((els) =>
      els.flatMap((e) => {
        const data = JSON.parse(e.textContent ?? '[]');
        return (Array.isArray(data) ? data : [data]).map((d: { '@type': string }) => d['@type']);
      }),
    );
    expect(types).toEqual(
      expect.arrayContaining(['Organization', 'WebSite', 'WebPage', 'FAQPage']),
    );
    expect(types).not.toContain('LocalBusiness');
  });

  test('sitemap, robots and llms.txt', async ({ request }) => {
    const sitemap = await (await request.get('/sitemap.xml')).text();
    expect(sitemap).toContain('<loc>https://10peakstudios.com</loc>');
    expect(sitemap).not.toContain('/services'); // stubs stay out until built
    const robots = await (await request.get('/robots.txt')).text();
    expect(robots).toContain('Disallow: /api/');
    expect(robots).toContain('Sitemap: https://10peakstudios.com/sitemap.xml');
    const llms = await (await request.get('/llms.txt')).text();
    expect(llms).toContain('10PeakStudio is a premium digital innovation and technology studio');
  });
});

test.describe('Viewport checks', () => {
  test('PRD-HOME-02: hero CTAs above the fold at 360 x 640', async ({ browser }) => {
    const page = await browser.newPage({ viewport: { width: 360, height: 640 } });
    await quietVisit(page);
    const box = await page.getByRole('link', { name: 'Explore services' }).first().boundingBox();
    expect(box && box.y + box.height).toBeLessThanOrEqual(640);
    await page.close();
  });

  test('PRD-HOME-02: hero CTAs above the fold at 1440 x 900', async ({ browser }) => {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await quietVisit(page);
    const box = await page.getByRole('link', { name: 'Explore services' }).first().boundingBox();
    expect(box && box.y + box.height).toBeLessThanOrEqual(900);
    await page.close();
  });

  test('RUL-ST-07: no horizontal scroll at 320 px', async ({ browser }) => {
    const page = await browser.newPage({ viewport: { width: 320, height: 700 } });
    await quietVisit(page);
    await page.mouse.wheel(0, 6000);
    const [sw, cw] = await page.evaluate(() => [
      document.documentElement.scrollWidth,
      document.documentElement.clientWidth,
    ]);
    expect(sw).toBeLessThanOrEqual(cw);
    await page.close();
  });
});

test.describe('Home Service Ring (What We Do)', () => {
  test('renders server-side links, computed pillar counts, and hero scene remains intact', async ({
    page,
  }) => {
    await quietVisit(page);
    await waitForMotion(page);

    const section = page.locator('section[aria-labelledby="pillars-title"]');
    await expect(section.getByRole('button', { name: /Build 4/i })).toBeVisible();
    await expect(section.getByRole('button', { name: /Automate 1/i })).toBeVisible();
    await expect(section.getByRole('button', { name: /Grow 3/i })).toBeVisible();

    await expect(page.locator('section[aria-labelledby="hero-title"] h1')).toBeVisible();
  });

  test('supports pillar jumps, arrows, keyboard, drag, scroll, and preselected stub links', async ({
    page,
  }) => {
    await quietVisit(page);
    await waitForMotion(page);

    const width = page.viewportSize()?.width ?? 1440;
    const section = page.locator('section[aria-labelledby="pillars-title"]');
    const stage = page.locator('#service-ring-stage');
    await stage.scrollIntoViewIfNeeded();

    if (isDesktop(width)) {
      const stageTop = await stage.evaluate((el) =>
        Math.round(window.scrollY + el.getBoundingClientRect().top),
      );

      // Pillar jump buttons rotate to first card of each pillar
      await section.getByRole('button', { name: /Automate 1/i }).click();
      await expect(stage.getByText('05 / 08')).toBeVisible();

      await section.getByRole('button', { name: /Grow 3/i }).click();
      await expect(stage.getByText('06 / 08')).toBeVisible();

      await section.getByRole('button', { name: /Build 4/i }).click();
      await expect(stage.getByText('01 / 08')).toBeVisible();

      // Position at pin start so bottom stage controls sit inside viewport without mid-pin autoscroll
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), stageTop);

      // Next / Prev arrows
      const nextBtn = stage.getByRole('button', { name: 'Next service' });
      const prevBtn = stage.getByRole('button', { name: 'Previous service' });
      await nextBtn.click();
      await expect(stage.getByText('02 / 08')).toBeVisible();
      await prevBtn.click();
      await expect(stage.getByText('01 / 08')).toBeVisible();

      // Keyboard ArrowRight / ArrowLeft on carousel region
      const carousel = stage.getByRole('region', { name: '10PeakStudio services' });
      await carousel.focus();
      await page.keyboard.press('ArrowRight');
      await expect(stage.getByText('02 / 08')).toBeVisible();

      // Scroll inside the 145vh pinned stage advances through cards cleanly
      await page.evaluate((y) => window.scrollTo({ top: y + 600, behavior: 'instant' }), stageTop);
      await expect(stage.getByText(/0[3-8] \/ 08/)).toBeVisible();
      await prevBtn.click();

      // Jump back cleanly then drag gesture rotates to card 03 (Mobile App Development - stub)
      await section.getByRole('button', { name: /Build 4/i }).click();
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), stageTop);
      await nextBtn.click();
      const box = await carousel.boundingBox();
      if (box) {
        const y = box.y + box.height / 2;
        await page.mouse.move(box.x + box.width * 0.7, y);
        await page.mouse.down();
        await page.mouse.move(box.x + box.width * 0.3, y, { steps: 5 });
        await page.mouse.up();
      }
      await expect(stage.getByText('03 / 08')).toBeVisible();

      // Clicking front stub card navigates to /contact?service=mobile-app-development with service preselected
      const askLink = stage.locator('[data-ring-card="mobile-app-development"] a').first();
      await askLink.click();
      await expect(page).toHaveURL(/\/contact\?service=mobile-app-development/);
      await expect(page.getByText('Mobile App Development').first()).toBeVisible();
    } else {
      // Mobile Pixel coverflow: sticky pillar tabs jump & scroll horizontally without pinning
      await stage.getByRole('button', { name: /Grow \(3\)/i }).click();
      await expect(stage.getByText('06 / 08')).toBeVisible();

      // Live card opens its dedicated page
      await stage.getByRole('button', { name: /Build \(4\)/i }).click();
      await expect(stage.getByText('01 / 08')).toBeVisible();
      await stage.locator('[data-ring-card="website-development"] a').click();
      await expect(page).toHaveURL(/\/services\/website-development/);
    }
  });

  test('renders mobile swipe coverflow cleanly on iPhone WebKit profile', async ({
    playwright,
    viewport,
    baseURL,
  }) => {
    test.skip(isDesktop(viewport?.width ?? 1440), 'Run mobile WebKit check once on mobile project');
    const browser = await playwright.webkit.launch();
    const context = await browser.newContext({ ...devices['iPhone 14'] });
    const page = await context.newPage();

    // Local wrangler dev serves HTTP with upgrade-insecure-requests; strip that single header
    // in test context so WebKit loads local CSS/JS chunks without SSL errors on http://localhost.
    await page.route('**/*', async (route) => {
      const response = await route.fetch();
      const headers = { ...response.headers() };
      if (headers['content-security-policy']) {
        headers['content-security-policy'] = headers['content-security-policy'].replace(
          /upgrade-insecure-requests;?/gi,
          '',
        );
      }
      await route.fulfill({ response, headers });
    });

    await page.addInitScript(() => {
      sessionStorage.setItem('tps.loader.seen', '1');
    });
    await page.goto(baseURL ?? 'http://localhost:8791/');
    await waitForMotion(page);

    const coverflow = page.locator('#service-ring-stage .ring-coverflow');
    await coverflow.scrollIntoViewIfNeeded();
    await expect(coverflow).toBeVisible();

    const metrics = await coverflow.evaluate((el) => {
      el.scrollLeft = 400;
      return { sw: el.scrollWidth, cw: el.clientWidth };
    });
    expect(metrics.sw).toBeGreaterThan(metrics.cw);

    const [docSw, docCw] = await page.evaluate(() => [
      document.documentElement.scrollWidth,
      document.documentElement.clientWidth,
    ]);
    expect(docSw).toBeLessThanOrEqual(docCw);

    await browser.close();
  });

  test('renders static grouped grid under reduced motion and passes WCAG 2.2 AA axe scan', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await quietVisit(page);
    await waitForMotion(page);

    const stage = page.locator('#service-ring-stage');
    await stage.scrollIntoViewIfNeeded();
    await expect(stage.getByRole('heading', { name: 'Build (4)' })).toBeVisible();
    await expect(stage.getByRole('heading', { name: 'Automate (1)' })).toBeVisible();
    await expect(stage.getByRole('heading', { name: 'Grow (3)' })).toBeVisible();
    await expect(stage.locator('[data-ring-card]')).toHaveCount(8);

    const scan = await new AxeBuilder({ page })
      .include('section[aria-labelledby="pillars-title"]')
      .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
      .analyze();
    const serious = scan.violations.filter(
      (v) => v.impact === 'serious' || v.impact === 'critical',
    );
    expect(serious, JSON.stringify(serious, null, 2)).toEqual([]);
  });
});
