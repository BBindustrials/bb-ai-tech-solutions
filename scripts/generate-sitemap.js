import { writeFileSync } from 'fs'
import { join } from 'path'

// Your website domain - replace with your actual domain
const DOMAIN = 'https://bbaitechsolutions.com'

// Define all your routes
const routes = [
  { path: '/', priority: 1.0, changefreq: 'daily' },
  { path: '/about', priority: 0.8, changefreq: 'weekly' },
  { path: '/solutions', priority: 0.9, changefreq: 'weekly' },
  { path: '/services', priority: 0.7, changefreq: 'monthly' },
  { path: '/industries', priority: 0.7, changefreq: 'monthly' },
  { path: '/training', priority: 0.8, changefreq: 'weekly' },
  { path: '/blog', priority: 0.8, changefreq: 'daily' },
  { path: '/contact', priority: 0.6, changefreq: 'monthly' },
  { path: '/request-demo', priority: 0.7, changefreq: 'monthly' },
  { path: '/taiwo-bright-ajayi', priority: 0.6, changefreq: 'monthly' },
  { path: '/hackathon-2026', priority: 0.9, changefreq: 'weekly' },
]

const today = new Date().toISOString().split('T')[0]

// Generate sitemap XML
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(route => `  <url>
    <loc>${DOMAIN}${route.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`).join('\n')}
</urlset>`

// Write to public directory
const outputPath = join(process.cwd(), 'public', 'sitemap.xml')
writeFileSync(outputPath, sitemap)
console.log(`✅ Sitemap generated successfully at ${outputPath}`)