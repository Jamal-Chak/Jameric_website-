import fs from 'node:fs';
import path from 'node:path';

const publicDir = path.resolve('public');
const sourcePath = path.join(path.resolve('scripts'), 'sitemap.template.xml');
const origin = (process.env.VITE_SITE_ORIGIN || '').replace(/\/$/, '');

if (!origin) {
  fs.rmSync(path.join(publicDir, 'sitemap.xml'), { force: true });
  console.warn('Sitemap not generated: set VITE_SITE_ORIGIN to the production domain.');
} else {
  const sitemap = fs.readFileSync(sourcePath, 'utf8').replaceAll('__SITE_ORIGIN__', origin);
  fs.writeFileSync(sourcePath, sitemap);
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
  console.log(`Sitemap generated for ${origin}`);
}
