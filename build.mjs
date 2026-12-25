import { mkdirSync, copyFileSync, writeFileSync } from 'node:fs';
const origin = process.env.SHOPBILLING_ADMIN_API_ORIGIN || '';
if (!/^https:\/\/[a-z0-9.-]+$/.test(origin) || new URL(origin).origin !== origin)
  throw Error('Set SHOPBILLING_ADMIN_API_ORIGIN to the HTTPS origin of the ShopBilling admin API, without a trailing slash.');
if (process.env.CONTEXT && process.env.CONTEXT !== 'production')
  throw Error('Admin API proxy disabled for previews and branch deploys.');
mkdirSync('dist', { recursive: true });
for (const name of ['index.html','styles.css','account.js','app.js','charts.js','core.js','pages.js','shops.js','support.js'])
  copyFileSync('public/' + name, 'dist/' + name);
writeFileSync('dist/_redirects', '/api/* ' + origin + '/api/:splat 200!\n');
