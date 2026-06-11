import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://yuvatech-ai-marketplace.vercel.app';
  const currentDate = new Date();

  const routes = [
    '',
    '/marketplace',
    '/agents',
    '/services',
    '/integrations',
    '/case-studies',
    '/pricing',
    '/about',
    '/contact',
    '/blog',
    '/dashboard'
  ];

  const sitemapEntries = routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : route === '/marketplace' || route === '/agents' ? 0.9 : 0.8
  }));

  // Dynamic products
  const productSlugs = ['ai-sales-closer', 'whatsapp-lead-nurturer', 'instagram-dm-automator', 'supersonic-lead-scraper', 'customer-support-hub', 'ai-voice-calling-scheduler'];
  const productEntries = productSlugs.map((slug) => ({
    url: `${baseUrl}/marketplace/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: 0.7
  }));

  // Dynamic blogs
  const blogSlugs = ['future-ai-agents-b2b-sales', 'automate-whatsapp-marketing-ai', 'building-automation-agency'];
  const blogEntries = blogSlugs.map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'monthly' as const,
    priority: 0.6
  }));

  return [...sitemapEntries, ...productEntries, ...blogEntries];
}
