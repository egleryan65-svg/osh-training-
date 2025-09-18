// pages/sitemap.xml.js - Dynamic sitemap generation
export async function getServerSideProps({ res }) {
  const BASE_URL = 'https://www.oshtrainings.uk';
  
  // Static pages
  const staticPages = [
    { url: '', changefreq: 'daily', priority: '1.0' },
    { url: '/qualifications', changefreq: 'weekly', priority: '0.9' },
    { url: '/aboutUs', changefreq: 'monthly', priority: '0.7' },
    { url: '/contact', changefreq: 'monthly', priority: '0.8' },
    { url: '/verification', changefreq: 'monthly', priority: '0.6' },
  ];

  // Dynamic qualification pages (in real app, fetch from database/CMS)
  const qualifications = [
    'osha-10-hour-general-industry',
    'osha-30-hour-general-industry',
    'fire-safety-level-2',
    'first-aid-level-2',
    'construction-safety-level-3',
    'iso-45001-lead-auditor',
    // Add all your qualification slugs
  ];

  const qualificationPages = qualifications.map(slug => ({
    url: `/qualifications/${slug}`,
    changefreq: 'monthly',
    priority: '0.8'
  }));

  // Category pages
  const categoryPages = [
    { url: '/categories/safety-training', changefreq: 'weekly', priority: '0.7' },
    { url: '/categories/fire-safety', changefreq: 'weekly', priority: '0.7' },
    { url: '/categories/first-aid', changefreq: 'weekly', priority: '0.7' },
    { url: '/categories/construction-safety', changefreq: 'weekly', priority: '0.7' },
    { url: '/categories/oil-gas-safety', changefreq: 'weekly', priority: '0.7' },
    { url: '/categories/iso-certifications', changefreq: 'weekly', priority: '0.7' },
  ];

  const allPages = [...staticPages, ...qualificationPages, ...categoryPages];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages
  .map(page => {
    return `
  <url>
    <loc>${BASE_URL}${page.url}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
  })
  .join('')}
</urlset>`;

  res.setHeader('Content-Type', 'text/xml');
  // res.setHeader('Cache-Control', 'public, s-maxage=1200, stale-while-revalidate');
  res.write(sitemap);
  res.end();

  return {
    props: {},
  };
}

export default function Sitemap() {
  // This component will never be rendered
  return null;
}