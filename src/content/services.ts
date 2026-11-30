import type { Pillar, PillarId, Service } from './types';

/** Pillars (user decision D3). Placement of Mobile, Custom Software, Branding, Video: PRD OQ-17. */
export const pillars: Pillar[] = [
  {
    id: 'build',
    name: 'Build',
    role: 'primary',
    definition: 'Premium websites and full-stack web applications.',
    // DRAFT copy (needs approval)
    title: 'Premium websites and full-stack web applications.',
    description:
      'Websites, web apps, mobile apps and custom software, planned, designed and engineered end to end.',
    ringTag: 'PILLAR 01 // CORE ARCHITECTURE',
    ringSummary: 'Premium websites and full-stack web applications.',
  },
  {
    id: 'automate',
    name: 'Automate',
    role: 'primary',
    definition: 'AI-powered solutions, intelligent workflows and business automation.',
    title: 'AI-powered solutions and intelligent workflows.',
    description:
      'Chatbots, assistants, AI integrations and workflow automation that take repetitive work off your team.',
    ringTag: 'PILLAR 02 // INTELLIGENCE & PIPELINES',
    ringSummary: 'AI chatbots, assistants, integrations and workflow automation.',
  },
  {
    id: 'grow',
    name: 'Grow',
    role: 'supporting',
    definition: 'SEO, GEO, AEO, digital marketing and ongoing optimisation.',
    title: 'SEO, GEO, AEO and ongoing optimisation.',
    description:
      'Digital marketing, branding and video that help the right customers find you and choose you.',
    ringTag: 'PILLAR 03 // TRACTION & REVENUE',
    ringSummary: 'SEO, AEO, GEO, branding, video and performance campaigns.',
  },
];

/** Service catalogue (PRD 5.2, Company_info.md section 1). Slugs are fixed (PRD-NAV-04). */
export const services: Service[] = [
  {
    slug: 'website-development',
    name: 'Website Development',
    pillar: 'build',
    oneLine: 'Premium business, corporate and e-commerce websites.',
    ringDescription:
      'Premium business, corporate and e-commerce websites that load fast and bring enquiries.',
    ringChips: ['Custom design', 'Mobile-first', 'SEO-ready'],
    cardImage: {
      url: 'https://res.cloudinary.com/lta722n4/image/upload/v1796057553/Gemini_Generated_Image_to9jxito9jxito9j.png',
      alt: 'Laptop and smartphone displaying a modern business website layout',
    },
    offerings: [
      'Premium business websites',
      'Corporate websites',
      'E-commerce websites',
      'Responsive websites',
    ],
    icon: 'globe',
  },
  {
    slug: 'web-app-development',
    name: 'Full-Stack Web Applications',
    pillar: 'build',
    oneLine: 'SaaS platforms, CRMs, admin dashboards and portals.',
    ringDescription: 'SaaS platforms, CRMs, dashboards and portals built around how you work.',
    ringChips: ['SaaS & CRM', 'Scalable Data', 'API Core'],
    cardImage: {
      url: 'https://res.cloudinary.com/lta722n4/image/upload/v1796057553/Gemini_Generated_Image_aday59aday59aday.png',
      alt: 'Interactive analytics dashboard and web application interface on a desktop monitor',
    },
    offerings: ['SaaS platforms', 'CRM systems', 'Admin dashboards', 'Portals', 'Custom apps'],
    icon: 'layout-dashboard',
  },
  {
    slug: 'mobile-app-development',
    name: 'Mobile App Development',
    pillar: 'build',
    oneLine: 'Android, iOS and cross-platform apps.',
    ringDescription:
      'Android, iOS and cross-platform mobile experiences your customers keep using.',
    ringChips: ['iOS & Android', 'Cross-Platform', 'Offline Sync'],
    cardImage: {
      url: 'https://res.cloudinary.com/lta722n4/image/upload/v1796057552/Gemini_Generated_Image_vx44cbvx44cbvx44.png',
      alt: 'Mobile application screens arranged across sleek smartphone frames',
    },
    offerings: ['Android', 'iOS', 'Cross-platform'],
    icon: 'smartphone',
  },
  {
    slug: 'custom-software',
    name: 'Custom Software Development',
    pillar: 'build',
    oneLine: 'Business systems, integrations and tailored software.',
    ringDescription:
      'Tailored business systems, internal tool suites, and high-load backend integrations.',
    ringChips: ['Internal Ops', 'Integrations', 'Database'],
    cardImage: {
      url: 'https://res.cloudinary.com/lta722n4/image/upload/v1796057663/Gemini_Generated_Image_vtx8zevtx8zevtx8.png',
      alt: 'Connected software architecture nodes and system integration pipeline diagram',
    },
    offerings: ['Business management systems', 'Integrations', 'Tailored software'],
    icon: 'boxes',
  },
  {
    slug: 'ai-automation',
    name: 'AI and Automation',
    pillar: 'automate',
    oneLine: 'Chatbots, assistants, AI integrations and workflows.',
    ringDescription:
      'Workflow integrations, custom AI assistants, and back-office automation that save manual effort.',
    ringChips: ['AI Assistants', 'Workflow Sync', 'Automation'],
    cardImage: {
      url: 'https://res.cloudinary.com/lta722n4/image/upload/v1796058134/Gemini_Generated_Image_jdcy0jdcy0jdcy0j.png',
      alt: 'Automated assistant workflow connecting tasks and data pipelines',
    },
    offerings: ['AI chatbots', 'Intelligent assistants', 'AI integrations', 'Workflow automation'],
    icon: 'bot',
  },
  {
    slug: 'digital-marketing',
    name: 'Digital Marketing',
    pillar: 'grow',
    oneLine: 'SEO, GEO, AEO, social and paid campaigns.',
    ringDescription:
      'Paid acquisition channels, technical SEO, AEO, GEO, and conversion-focused growth programs.',
    ringChips: ['Paid Social', 'Search Ads', 'SEO & GEO'],
    cardImage: {
      url: 'https://res.cloudinary.com/lta722n4/image/upload/v1796058308/Gemini_Generated_Image_94vjec94vjec94vj.png',
      alt: 'Search visibility, growth charts, and campaign performance metrics display',
    },
    offerings: [
      'SEO, GEO and AEO',
      'Social media marketing',
      'Google Ads',
      'Meta Ads',
      'Lead generation',
      'Ongoing optimisation',
    ],
    icon: 'trending-up',
  },
  {
    slug: 'branding-design',
    name: 'Branding and Creative Design',
    pillar: 'grow',
    oneLine: 'Logos, brand identity and visual communication.',
    ringDescription:
      'Visual identities, cohesive design systems, and brand collateral built for clarity.',
    ringChips: ['Identity', 'Typography', 'Design System'],
    cardImage: {
      url: 'https://res.cloudinary.com/lta722n4/image/upload/v1796057651/Gemini_Generated_Image_wh7p9twh7p9twh7p.png',
      alt: 'Brand identity colour palette, typography specimens, and visual layout grid',
    },
    offerings: ['Logo design', 'Brand identity', 'Graphics', 'Visual communication'],
    icon: 'palette',
  },
  {
    slug: 'video-ugc-ads',
    name: 'Video and UGC Ads',
    pillar: 'grow',
    oneLine: 'Promotional videos and creator-style ad campaigns.',
    ringDescription:
      'Promo reels and creator-style ads built for Reels, Shorts and paid performance feeds.',
    ringChips: ['Paid UGC', 'Reels / Shorts', 'Script-to-Cut'],
    cardImage: {
      url: 'https://res.cloudinary.com/lta722n4/image/upload/v1796057641/Gemini_Generated_Image_pwu8r6pwu8r6pwu8.png',
      alt: 'Short-form vertical video reel player and campaign timeline frame',
    },
    offerings: ['Promotional videos', 'AI-generated ads', 'Creator-style ad campaigns'],
    icon: 'clapperboard',
  },
];

export const servicePath = (slug: string) => `/services/${slug}`;

export function servicesByPillar(id: PillarId): Service[] {
  return services.filter((s) => s.pillar === id);
}
