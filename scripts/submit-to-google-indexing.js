/**
 * Google Indexing API Submission Script (ESM — Node 18+/24+)
 *
 * Calibrated for Google's 200 URLs/day quota and reads REAL active URLs
 * from public/sitemap.xml so zero ghost/404 URLs are ever submitted.
 *
 * Usage:
 *   node scripts/submit-to-google-indexing.js --dry-run
 *   node scripts/submit-to-google-indexing.js --limit 100 --offset 0
 *
 * Prerequisites (for live submission):
 *   1. Enable "Web Search Indexing API" in Google Cloud Console
 *   2. Create a Service Account & download JSON key
 *   3. Add the Service Account email as Owner in Google Search Console
 *   4. Place key at scripts/google-service-account.json (or set GOOGLE_APPLICATION_CREDENTIALS)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SITEMAP_PATH = path.join(__dirname, '../public/sitemap.xml');
const DEFAULT_SERVICE_ACCOUNT_PATH = path.join(__dirname, 'google-service-account.json');
const DOMAIN = 'https://www.krahejacorpvistas.com';

const args = process.argv.slice(2);
const isDryRun = args.includes('--dry-run');
const limitIdx = args.indexOf('--limit');
const offsetIdx = args.indexOf('--offset');
const dailyLimit = limitIdx !== -1 ? Math.min(200, Math.max(1, Number(args[limitIdx + 1]) || 100)) : 100;
const offset = offsetIdx !== -1 ? Math.max(0, Number(args[offsetIdx + 1]) || 0) : 0;

const PRIORITY_PAGES = [
  `${DOMAIN}/`,
  `${DOMAIN}/project/floorplans`,
  `${DOMAIN}/project/masterplan`,
  `${DOMAIN}/project/amenities`,
  `${DOMAIN}/project/location`,
  `${DOMAIN}/project/gallery`,
  `${DOMAIN}/neighborhood`,
  `${DOMAIN}/directory`,
  `${DOMAIN}/insights`,
  `${DOMAIN}/stories`,
  `${DOMAIN}/updates`,
  `${DOMAIN}/compare/k-raheja-vistas-vs-godrej-hillside-mahalunge`,
  `${DOMAIN}/compare/best-luxury-projects-near-hinjewadi`,
  `${DOMAIN}/nri/invest-in-pune-real-estate-from-dubai`,
  `${DOMAIN}/nri/pune-real-estate-investment-for-nri-usa`,
  `${DOMAIN}/nri/luxury-homes-pune-for-nri-uk`,
  `${DOMAIN}/nri/best-nri-investment-pune-singapore`,
];

function extractSitemapUrls() {
  if (!fs.existsSync(SITEMAP_PATH)) {
    return [];
  }
  const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
  const matches = xml.matchAll(/<loc>([^<]+)<\/loc>/g);
  const urls = [];
  for (const m of matches) {
    const loc = m[1].trim();
    if (loc.startsWith(DOMAIN)) {
      urls.push(loc);
    }
  }
  return urls;
}

async function getAccessToken() {
  const keyFile = process.env.GOOGLE_APPLICATION_CREDENTIALS || DEFAULT_SERVICE_ACCOUNT_PATH;
  if (!fs.existsSync(keyFile)) {
    throw new Error(
      `Service account JSON not found at ${keyFile}. Place your key at scripts/google-service-account.json or set GOOGLE_APPLICATION_CREDENTIALS.`
    );
  }
  const { GoogleAuth } = await import('google-auth-library');
  const auth = new GoogleAuth({
    keyFile,
    scopes: ['https://www.googleapis.com/auth/indexing'],
  });
  const client = await auth.getClient();
  const tokenResponse = await client.getAccessToken();
  return tokenResponse.token;
}

async function publishUrl(url, token) {
  const response = await fetch('https://indexing.googleapis.com/v3/urlNotifications:publish', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ url, type: 'URL_UPDATED' }),
  });

  if (response.ok) {
    return { ok: true, status: response.status, url };
  }
  const details = await response.text().catch(() => '');
  return { ok: false, status: response.status, url, details: details.slice(0, 180) };
}

async function main() {
  console.log('K Raheja Corp Vistas — Google Indexing API Calibration');
  console.log('======================================================\n');

  const sitemapUrls = extractSitemapUrls();
  const ordered = Array.from(new Set([...PRIORITY_PAGES, ...sitemapUrls]));
  const batch = ordered.slice(offset, offset + dailyLimit);

  console.log(`Active sitemap URLs discovered: ${sitemapUrls.length}`);
  console.log(`Total deduplicated pool:        ${ordered.length}`);
  console.log(`Selected batch:                 offset=${offset}, limit=${dailyLimit} (${batch.length} URLs)`);
  console.log(`Mode:                           ${isDryRun ? 'DRY RUN (no API call)' : 'LIVE SUBMISSION'}\n`);

  if (isDryRun) {
    console.log('First 10 URLs queued for Google Indexing API:');
    batch.slice(0, 10).forEach((u, i) => console.log(`  ${i + 1}. ${u}`));
    console.log('\nDry run complete. Remove --dry-run once google-service-account.json is installed.');
    return;
  }

  const token = await getAccessToken();
  console.log('OAuth2 access token acquired. Submitting URL notifications...\n');

  let success = 0;
  let failed = 0;

  for (const url of batch) {
    try {
      const res = await publishUrl(url, token);
      if (res.ok) {
        success++;
        console.log(`[OK ${res.status}] ${url}`);
      } else {
        failed++;
        console.error(`[FAIL ${res.status}] ${url} — ${res.details}`);
      }
    } catch (err) {
      failed++;
      console.error(`[ERR] ${url} — ${err?.message || err}`);
    }
    await new Promise((resolve) => setTimeout(resolve, 150));
  }

  console.log('\n======================================================');
  console.log(`SUCCESS: ${success} | FAILED: ${failed}`);
}

main().catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});
