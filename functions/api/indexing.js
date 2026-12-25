/**
 * Cloudflare Pages Function: /api/indexing
 * Unified IndexNow & Indexing Status Endpoint (Cloudflare Edge).
 *
 * GET  /api/indexing        -> Health & discovery summary
 * POST /api/indexing        -> Broadcast URLs to IndexNow endpoints (optionally guarded by env.INDEXING_SECRET)
 */

const CANONICAL_HOST = 'www.krahejacorpvistas.com';
const DEFAULT_URLS = [
  `https://${CANONICAL_HOST}/`,
  `https://${CANONICAL_HOST}/project/masterplan`,
  `https://${CANONICAL_HOST}/project/floorplans`,
  `https://${CANONICAL_HOST}/project/amenities`,
  `https://${CANONICAL_HOST}/project/location`,
  `https://${CANONICAL_HOST}/project/gallery`,
  `https://${CANONICAL_HOST}/neighborhood`,
  `https://${CANONICAL_HOST}/directory`,
  `https://${CANONICAL_HOST}/insights`,
  `https://${CANONICAL_HOST}/stories`,
  `https://${CANONICAL_HOST}/updates`,
  `https://${CANONICAL_HOST}/nri/invest-in-pune-real-estate-from-dubai`,
  `https://${CANONICAL_HOST}/nri/luxury-homes-pune-for-nri-uk`,
  `https://${CANONICAL_HOST}/nri/best-nri-investment-pune-singapore`,
  `https://${CANONICAL_HOST}/nri/pune-real-estate-investment-for-nri-usa`,
];

const HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Indexing-Secret',
  'X-Robots-Tag': 'noindex, nofollow',
  'Cache-Control': 'no-store',
};

export async function onRequestGet(context) {
  const env = context.env || {};
  return new Response(
    JSON.stringify({
      service: 'Unified Indexing Hub (IndexNow + Google Indexing Script)',
      canonicalHost: CANONICAL_HOST,
      sitemapUrl: `https://${CANONICAL_HOST}/sitemap.xml`,
      indexNowKeyConfigured: Boolean(env.INDEXNOW_KEY),
      authRequiredForPost: true,
      authConfigured: Boolean(env.INDEXING_SECRET),
      googleIndexingApiMode: 'CLI / Service Account via scripts/submit-to-google-indexing.js',
      defaultUrlCount: DEFAULT_URLS.length,
    }),
    { status: 200, headers: HEADERS }
  );
}

export async function onRequestPost(context) {
  const env = context.env || {};
  const secret = env.INDEXING_SECRET;

  if (!secret) {
    return new Response(
      JSON.stringify({
        success: false,
        error: 'Indexing endpoint disabled: INDEXING_SECRET is not configured.',
      }),
      { status: 503, headers: HEADERS }
    );
  }

  const authHeader = context.request.headers.get('Authorization') || '';
  const customHeader = context.request.headers.get('X-Indexing-Secret') || '';
  const token = authHeader.replace(/^Bearer\s+/i, '').trim() || customHeader.trim();
  if (token !== secret) {
    return new Response(JSON.stringify({ success: false, error: 'Unauthorized' }), {
      status: 401,
      headers: HEADERS,
    });
  }

  const body = await context.request.json().catch(() => ({}));
  const rawUrls = Array.isArray(body.urls) && body.urls.length > 0 ? body.urls : DEFAULT_URLS;
  const safeUrls = rawUrls
    .filter((u) => typeof u === 'string' && u.startsWith(`https://${CANONICAL_HOST}/`))
    .slice(0, 500);

  if (safeUrls.length === 0) {
    return new Response(
      JSON.stringify({ success: false, error: 'No valid canonical URLs provided.' }),
      { status: 400, headers: HEADERS }
    );
  }

  if (body.dryRun === true) {
    return new Response(
      JSON.stringify({ success: true, dryRun: true, urlCount: safeUrls.length, sample: safeUrls.slice(0, 5) }),
      { status: 200, headers: HEADERS }
    );
  }

  const key = env.INDEXNOW_KEY;
  if (!key || key === 'default-indexnow-key') {
    return new Response(
      JSON.stringify({
        success: false,
        error: 'INDEXNOW_KEY is not configured with a real verification key.',
      }),
      { status: 503, headers: HEADERS }
    );
  }

  const payload = {
    host: CANONICAL_HOST,
    key,
    keyLocation: `https://${CANONICAL_HOST}/${key}.txt`,
    urlList: safeUrls,
  };

  const endpoints = [
    'https://api.indexnow.org/indexnow',
    'https://www.bing.com/indexnow',
  ];

  const results = [];
  for (const endpoint of endpoints) {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(payload),
      });
      results.push({ endpoint, status: res.status, ok: res.ok });
    } catch (err) {
      results.push({ endpoint, status: 0, ok: false, error: err?.message || 'Fetch error' });
    }
  }

  return new Response(
    JSON.stringify({
      success: results.some((r) => r.ok),
      urlCount: safeUrls.length,
      results,
    }),
    { status: 200, headers: HEADERS }
  );
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: HEADERS });
}
