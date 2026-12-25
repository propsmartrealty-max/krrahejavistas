import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

let passed = 0;
let failed = 0;

function check(condition, label) {
  if (condition) {
    console.log(`[PASS] ${label}`);
    passed++;
  } else {
    console.error(`[FAIL] ${label}`);
    failed++;
  }
}

console.log('======================================================');
console.log('  Cross-Ecosystem Health & Calibration Verification   ');
console.log('======================================================\n');

// 1. Edge Functions
for (const fn of ['_middleware.js', 'api/leads.js', 'api/ai-concierge.js', 'api/ai-context.js', 'api/indexing.js']) {
  check(fs.existsSync(path.join(rootDir, 'functions', fn)), `Cloudflare Function exists: functions/${fn}`);
}

// 2. AI & Agent Discovery Manifests
const manifests = [
  'public/llms.txt',
  'public/llms-full.txt',
  'public/openapi.json',
  'public/.well-known/ai-plugin.json',
  'public/.well-known/agent-card.json',
  'public/robots.txt',
  'public/sitemap.xml',
  'public/_routes.json',
  'public/_headers',
];
for (const m of manifests) {
  check(fs.existsSync(path.join(rootDir, m)), `Manifest/config exists: ${m}`);
}

// 3. Validate JSON manifests parse cleanly
for (const jf of ['public/openapi.json', 'public/.well-known/ai-plugin.json', 'public/.well-known/agent-card.json', 'public/_routes.json']) {
  try {
    JSON.parse(fs.readFileSync(path.join(rootDir, jf), 'utf8'));
    check(true, `Valid JSON syntax: ${jf}`);
  } catch (e) {
    check(false, `Valid JSON syntax: ${jf} (${e.message})`);
  }
}

// 4. Verify Middleware Calibration
const mw = fs.readFileSync(path.join(rootDir, 'functions/_middleware.js'), 'utf8');
check(mw.includes('"Vary", "Accept"'), 'Middleware sets Vary: Accept for Markdown negotiation cache safety');
check(mw.includes('/api/ai-context'), 'Middleware treats /api/ai-context as indexable public feed');
check(mw.includes('oai-searchbot'), 'Middleware classifies OAI-SearchBot for ChatGPT Search');
check(mw.includes('agent-card.json'), 'Middleware emits agent-card Link discovery header');

// 5. Verify robots.txt AI alignment
const robots = fs.readFileSync(path.join(rootDir, 'public/robots.txt'), 'utf8');
for (const bot of ['Googlebot', 'Google-Extended', 'OAI-SearchBot', 'GPTBot', 'ChatGPT-User', 'ClaudeBot', 'PerplexityBot']) {
  check(robots.includes(bot), `robots.txt allows ${bot}`);
}

// 6. Verify BaseLayout discovery links
const layout = fs.readFileSync(path.join(rootDir, 'src/layouts/BaseLayout.astro'), 'utf8');
check(layout.includes('rel="service-desc"'), 'BaseLayout links OpenAPI service-desc');
check(layout.includes('rel="describedby"'), 'BaseLayout links agent-card describedby');
check(layout.includes('type="text/markdown"'), 'BaseLayout links llms.txt markdown alternate');

// 7. Verify secret safety: no hardcoded Gemini API key in tracked dirs
const scanFiles = [
  'functions/api/ai-concierge.js',
  'functions/api/ai-context.js',
  'functions/api/indexing.js',
  'functions/_middleware.js',
  'src/components/ui/AiChatWidget.tsx',
  'public/openapi.json',
  'public/.well-known/ai-plugin.json',
  'public/.well-known/agent-card.json',
];
let leaked = false;
for (const f of scanFiles) {
  const txt = fs.readFileSync(path.join(rootDir, f), 'utf8');
  if (/AQ\.[A-Za-z0-9_\-]{20,}/.test(txt) || /AIza[A-Za-z0-9_\-]{20,}/.test(txt)) {
    leaked = true;
    console.error(`[FAIL] Hardcoded API key detected in ${f}`);
  }
}
check(!leaked, 'No hardcoded Google/Gemini API keys in source or public files');

// 8. Verify ESM Indexing Script
const idxScript = fs.readFileSync(path.join(rootDir, 'scripts/submit-to-google-indexing.js'), 'utf8');
check(idxScript.includes("import fs from 'node:fs'") && !idxScript.includes('require('), 'Google Indexing API script uses valid ESM imports');

// 9. Verify 360° SEO & Core Web Vitals Hardening
check(layout.includes('media="print" onload="this.media=\'all\'"'), 'BaseLayout loads Google Fonts non-blocking for CWV');
check(layout.includes('{isHomePage && <link rel="preload" as="image" href="/assets/hero-masterpiece.jpg"'), 'BaseLayout scopes LCP hero preload to homepage only');
check(!mw.includes('<meta name="googlebot"'), 'Middleware avoids duplicate googlebot meta tag');
for (const p of ['floorplans.astro', 'masterplan.astro', 'amenities.astro', 'location.astro', 'gallery.astro']) {
  const txt = fs.readFileSync(path.join(rootDir, 'src/pages/project', p), 'utf8');
  check(txt.includes('BreadcrumbList'), `Project page has BreadcrumbList schema: ${p}`);
}
const indexTxt = fs.readFileSync(path.join(rootDir, 'src/pages/index.astro'), 'utf8');
const descMatch = indexTxt.match(/description="([^"]+)"/);
check(Boolean(descMatch && descMatch[1].length <= 160), `Homepage meta description is non-truncated (${descMatch ? descMatch[1].length : 0} chars <= 160)`);

console.log('\n------------------------------------------------------');
console.log(`Summary: ${passed} PASSED | ${failed} FAILED`);
console.log('------------------------------------------------------\n');

process.exit(failed > 0 ? 1 : 0);
