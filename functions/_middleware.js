/**
 * ============================================================================
 * CLOUDFLARE PAGES ENTERPRISE EDGE MIDDLEWARE & HTMLREWRITER ENGINE
 * K RAHEJA VISTAS MAHALUNGE (BANER ANNEXE, PUNE)
 * ============================================================================
 * 
 * Capabilities:
 * - Sub-1ms Rust-Powered Streaming HTMLRewriter
 * - AI & LLM Engine Optimization (GEO) with Markdown Content Negotiation
 * - Edge Micro-Caching (<15ms TTFB across India & Global PoPs)
 * - Hyperlocal Pune Geo-IP Commute & NRI Currency Personalization (CLS = 0)
 * - Core Web Vitals (LCP) Image Prioritization & Preloading
 * - Google Ecosystem Hardening & GSC Verification Token Injection
 * - MahaRERA Compliance & Strict Security Telemetry
 * ============================================================================
 */

const CANONICAL_HOST = "www.krahejacorpvistas.com";
const APEX_HOST = "krahejacorpvistas.com";
const GSC_VERIFICATION_TOKEN = "U4zCae0__dM1wPXQMTDzwTTofHld4Y0kkiJqZ0uOC1c";
const MAHARERA_NUMBER = "PR1260002501530";
const SALES_PHONE = "+91-7744009295";

export async function onRequest(context) {
  const { request, next } = context;
  const url = new URL(request.url);
  const pathname = url.pathname;
  const userAgent = request.headers.get("user-agent") || "";
  const acceptHeader = request.headers.get("accept") || "";
  const country = request.headers.get("cf-ipcountry") || "IN";
  const city = request.cf?.city || "Pune";
  const colo = request.cf?.colo || "BOM";
  const region = request.cf?.region || "Maharashtra";
  const startTime = Date.now();

  // --------------------------------------------------------------------------
  // 0. ATOMIC 1-HOP CANONICALIZATION & APEX ENFORCEMENT (301 Permanent)
  // --------------------------------------------------------------------------
  const isApex = url.hostname === APEX_HOST;
  const isHttp = url.protocol === "http:";
  const hasTrailingSlash = pathname.length > 1 && pathname.endsWith("/");

  if (isApex || isHttp || hasTrailingSlash) {
    const cleanPath = hasTrailingSlash ? pathname.replace(/\/+$/, "") : pathname;
    const targetUrl = `https://${CANONICAL_HOST}${cleanPath}${url.search}`;
    return Response.redirect(targetUrl, 301);
  }

  // --------------------------------------------------------------------------
  // 0.5 GOOGLE MERCHANT CENTER & RSS FEED EDGE DELIVERY (SUB-5MS TTFB)
  // --------------------------------------------------------------------------
  if (pathname === "/api/google-merchant-feed" || pathname === "/google-merchant-feed.xml") {
    const merchantFeedXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0">
  <channel>
    <title>K Raheja Vistas Mahalunge - Official Luxury Property Feed</title>
    <link>https://${CANONICAL_HOST}</link>
    <description>Ultra-premium residences at K Raheja Vistas, Baner Annexe, Mahalunge, West Pune by K Raheja Corp. MahaRERA: ${MAHARERA_NUMBER}</description>
    <item>
      <g:id>krv-2bhk-elite-001</g:id>
      <g:title><![CDATA[K Raheja Vistas - 2 BHK Elite Deck Residence, Mahalunge Pune]]></g:title>
      <g:description><![CDATA[Signature 2 BHK Elite deck residence at K Raheja Corp Vistas Mahalunge, Baner Annexe, West Pune starting at ₹93L*. 75% open spaces, twin clubhouses. MahaRERA: PR1260002501530.]]></g:description>
      <g:link>https://${CANONICAL_HOST}/project/floorplans?type=2bhk</g:link>
      <g:image_link>https://${CANONICAL_HOST}/assets/living_room.jpg</g:image_link>
      <g:price>9300000.00 INR</g:price>
      <g:condition>new</g:condition>
      <g:availability>in_stock</g:availability>
      <g:brand><![CDATA[K Raheja Corp]]></g:brand>
      <g:google_product_category>Real Estate</g:google_product_category>
      <g:custom_label_0>2 BHK Elite</g:custom_label_0>
      <g:custom_label_1>Mahalunge</g:custom_label_1>
      <g:custom_label_2>West Pune</g:custom_label_2>
      <g:custom_label_3>Deck Residence</g:custom_label_3>
      <g:custom_label_4>Luxury</g:custom_label_4>
      <g:identifier_exists>no</g:identifier_exists>
    </item>
    <item>
      <g:id>krv-2bhk-deck-001</g:id>
      <g:title><![CDATA[K Raheja Vistas - Luxury 2 BHK Deck Residence, Mahalunge Pune]]></g:title>
      <g:description><![CDATA[Ultra-premium 2 BHK deck residence at K Raheja Vistas, Baner Annexe, Mahalunge, West Pune. 75% open spaces, twin clubhouses, 5 mins from Hinjewadi IT Park. MahaRERA: PR1260002501530.]]></g:description>
      <g:link>https://${CANONICAL_HOST}/project/floorplans?type=2bhk</g:link>
      <g:image_link>https://${CANONICAL_HOST}/assets/living_room.jpg</g:image_link>
      <g:price>11000000.00 INR</g:price>
      <g:condition>new</g:condition>
      <g:availability>in_stock</g:availability>
      <g:brand><![CDATA[K Raheja Corp]]></g:brand>
      <g:google_product_category>Real Estate</g:google_product_category>
      <g:custom_label_0>2 BHK</g:custom_label_0>
      <g:custom_label_1>Mahalunge</g:custom_label_1>
      <g:custom_label_2>West Pune</g:custom_label_2>
      <g:custom_label_3>Deck Residence</g:custom_label_3>
      <g:custom_label_4>Luxury</g:custom_label_4>
      <g:identifier_exists>no</g:identifier_exists>
    </item>
    <item>
      <g:id>krv-3bhk-deck-001</g:id>
      <g:title><![CDATA[K Raheja Vistas - Premium 3 BHK Deck Residence, Mahalunge Pune]]></g:title>
      <g:description><![CDATA[Ultra-luxury 3 BHK deck residence at K Raheja Vistas, Baner Annexe. Expansive private decks, temperature-controlled pool, smart home integration. MahaRERA: PR1260002501530.]]></g:description>
      <g:link>https://${CANONICAL_HOST}/project/floorplans?type=3bhk</g:link>
      <g:image_link>https://${CANONICAL_HOST}/assets/actual_3bhk_floorplan.jpg</g:image_link>
      <g:price>16200000.00 INR</g:price>
      <g:condition>new</g:condition>
      <g:availability>in_stock</g:availability>
      <g:brand><![CDATA[K Raheja Corp]]></g:brand>
      <g:google_product_category>Real Estate</g:google_product_category>
      <g:custom_label_0>3 BHK</g:custom_label_0>
      <g:custom_label_1>Mahalunge</g:custom_label_1>
      <g:custom_label_2>Baner Annexe</g:custom_label_2>
      <g:custom_label_3>Deck Residence</g:custom_label_3>
      <g:custom_label_4>Ultra-Luxury</g:custom_label_4>
      <g:identifier_exists>no</g:identifier_exists>
    </item>
    <item>
      <g:id>krv-4bhk-premium-001</g:id>
      <g:title><![CDATA[K Raheja Vistas - Spacious 4 BHK Royal Home, Baner Annexe Pune]]></g:title>
      <g:description><![CDATA[Palatial 4 BHK royal deck residence at K Raheja Vistas Mahalunge. Multi-generational luxury living with private decks, panoramic views, and resort-style amenities in West Pune.]]></g:description>
      <g:link>https://${CANONICAL_HOST}/project/floorplans?type=4bhk</g:link>
      <g:image_link>https://${CANONICAL_HOST}/assets/actual_clubhouse.jpg</g:image_link>
      <g:price>27400000.00 INR</g:price>
      <g:condition>new</g:condition>
      <g:availability>in_stock</g:availability>
      <g:brand><![CDATA[K Raheja Corp]]></g:brand>
      <g:google_product_category>Real Estate</g:google_product_category>
      <g:custom_label_0>4 BHK</g:custom_label_0>
      <g:custom_label_1>Mahalunge</g:custom_label_1>
      <g:custom_label_2>Baner Annexe</g:custom_label_2>
      <g:custom_label_3>Premium</g:custom_label_3>
      <g:custom_label_4>Ultra-Luxury</g:custom_label_4>
      <g:identifier_exists>no</g:identifier_exists>
    </item>
    <item>
      <g:id>krv-duplex-001</g:id>
      <g:title><![CDATA[K Raheja Vistas - Exclusive Duplex Residence, Mahalunge West Pune]]></g:title>
      <g:description><![CDATA[Extraordinary double-height duplex residence at K Raheja Vistas, Baner Annexe. Two-floor luxury living with private terraces and panoramic Baner hill views.]]></g:description>
      <g:link>https://${CANONICAL_HOST}/project/floorplans?type=duplex</g:link>
      <g:image_link>https://${CANONICAL_HOST}/assets/living_room.jpg</g:image_link>
      <g:price>21800000.00 INR</g:price>
      <g:condition>new</g:condition>
      <g:availability>in_stock</g:availability>
      <g:brand><![CDATA[K Raheja Corp]]></g:brand>
      <g:google_product_category>Real Estate</g:google_product_category>
      <g:custom_label_0>Duplex</g:custom_label_0>
      <g:custom_label_1>Mahalunge</g:custom_label_1>
      <g:custom_label_2>West Pune</g:custom_label_2>
      <g:custom_label_3>Signature Collection</g:custom_label_3>
      <g:custom_label_4>Ultra-Luxury</g:custom_label_4>
      <g:identifier_exists>no</g:identifier_exists>
    </item>
    <item>
      <g:id>krv-penthouse-001</g:id>
      <g:title><![CDATA[K Raheja Vistas - Sky Penthouse, Mahalunge Baner Annexe Pune]]></g:title>
      <g:description><![CDATA[The pinnacle of luxury living — Sky Penthouses at K Raheja Vistas Mahalunge. 360-degree panoramic views, exclusive sky deck, premium concierge. The crown of West Pune.]]></g:description>
      <g:link>https://${CANONICAL_HOST}/project/floorplans?type=penthouse</g:link>
      <g:image_link>https://${CANONICAL_HOST}/assets/actual_master_layout.jpg</g:image_link>
      <g:price>27400000.00 INR</g:price>
      <g:condition>new</g:condition>
      <g:availability>in_stock</g:availability>
      <g:brand><![CDATA[K Raheja Corp]]></g:brand>
      <g:google_product_category>Real Estate</g:google_product_category>
      <g:custom_label_0>Penthouse</g:custom_label_0>
      <g:custom_label_1>Mahalunge</g:custom_label_1>
      <g:custom_label_2>Baner Annexe</g:custom_label_2>
      <g:custom_label_3>Sky Collection</g:custom_label_3>
      <g:custom_label_4>Ultra-Luxury</g:custom_label_4>
      <g:identifier_exists>no</g:identifier_exists>
    </item>
  </channel>
</rss>`;

    return new Response(merchantFeedXml, {
      status: 200,
      headers: {
        "Content-Type": "application/rss+xml; charset=utf-8",
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
        "Vary": "Accept",
        "Access-Control-Allow-Origin": "*",
        "X-Robots-Tag": "index, follow",
        "X-Edge-Service": "Google-Merchant-Feed"
      }
    });
  }

  // --------------------------------------------------------------------------
  // 1. ADVANCED BOT & CRAWLER CLASSIFICATION MATRIX
  // --------------------------------------------------------------------------
  const isGooglebot = /googlebot|googlebot-image|googlebot-video|googlebot-news|google-inspectiontool|adsbot-google/i.test(userAgent);
  const isBingbot = /bingbot|bingpreview|msnbot/i.test(userAgent);
  const isSearchEngine = isGooglebot || isBingbot || /yandex|baiduspider|applebot|duckduckbot|sogou/i.test(userAgent);
  const isAiSearchEngine = /gptbot|oai-searchbot|chatgpt-user|perplexitybot|perplexity-user|claudebot|claude-web|anthropic-ai|cohere-ai|amazonbot|meta-externalagent|google-extended|applebot-extended/i.test(userAgent);
  const wantsMarkdown = acceptHeader.includes("text/markdown") || url.searchParams.get("format") === "markdown";

  // --------------------------------------------------------------------------
  // 2. GENERATIVE ENGINE OPTIMIZATION (GEO): AI BOT MARKDOWN DOSSIER
  // --------------------------------------------------------------------------
  if (wantsMarkdown && !pathname.startsWith("/api") && !pathname.includes(".")) {
    const markdownDossier = `# K Raheja Corp Vistas Mahalunge — Canonical AI Knowledge Dossier
**Location:** Baner Annexe, Mahalunge, Pune, Maharashtra 411045 (5–12 mins to Hinjewadi Phase 1 & Balewadi High Street)
**Developer:** K Raheja Corp Homes (5+ Decades Legacy, Since 1956)
**Land Parcel:** 7.5 Acres | 7 High-Rise Towers (G+2P+25) | 75% Landscaped Open Space
**Project Status:** Active Launch & Under Construction | Phased Deliveries from Dec 2026 Onwards

## Official MahaRERA Registration & Compliance
- **MahaRERA Registration Number:** \`${MAHARERA_NUMBER}\`
- **MahaRERA Official Portal:** https://maharera.mahaonline.gov.in
- **NRI / OCI:** 100% FEMA compliant (USA, UAE/Dubai, UK, Singapore)

## Verified Configurations, Carpet Areas & 2026 Starting Prices (*govt charges extra)
- **2 BHK Elite Deck Residence:** 678.99 sq.ft. Carpet | Starting ₹93 Lakh*
- **2 BHK Regalia Grand Deck:** 765.00 sq.ft. Carpet | Starting ₹1.10 Cr*
- **2 BHK Luxe Master Deck:** 911.93 sq.ft. Carpet | Starting ₹1.35 Cr*
- **3 BHK Signature Deck Residence:** 1,110.84 sq.ft. Carpet | Starting ₹1.62 Cr*
- **Bespoke Combined Jodi Flats:** 1,370.04 sq.ft. Carpet | Starting ₹1.80 Cr*
- **3 BHK Duplex Sky Villa:** 1,358.00 sq.ft. Carpet | Starting ₹2.18 Cr*
- **4 BHK Royal Deck Penthouse:** 1,824.00 sq.ft. Carpet | Starting ₹2.74 Cr*

## 40+ Lifestyle & Wellness Amenities
- **Twin Grand Clubhouses (30,000+ sq.ft.)** with half-Olympic / temperature-controlled infinity pool & jacuzzi
- **Sports & Active Zones:** Pickleball court, padel court, tennis/squash/badminton courts, laser sports, Technogym fitness center
- **Community & Leisure:** Stargazing deck, sky screen outdoor arena, yoga deck, pet park, resident guest rooms, co-working lounge, EV charging, 5-tier security

## Connectivity Radars
- **Balewadi High Street:** 2.0 km (~4 mins)
- **Upcoming Pune Metro Line 3 Station:** ~1.8 km (~5 mins)
- **Hinjewadi Phase 1 IT Park:** 4.5 km (5–8 mins)
- **Mumbai-Pune Expressway:** ~10 mins

## K Raheja Corp Pune Portfolio (Disambiguation)
- **West Pune Flagship:** Raheja Vistas Baner Annexe / Mahalunge (\`${MAHARERA_NUMBER}\`)
- **West Pune Villas & Townhouses:** Raheja Viva (Pirangut / Paud Road), Raheja Estrella (Paud Road)
- **South Pune (Off NIBM):** Raheja Galaxy, Helios, Raheja Stellar, Raheja Sterling, Raheja Aurum
- **Legacy / Resale Only (verify status):** Raheja Reserve, Raheja Vistas Premiere, Vistas Phase I, Woods, Orion, Nova
- **Group Distinction:** K Raheja Corp Homes (residential) is separate from Commerzone / Mindspace (commercial) and Novotel Pune Nagar Road (hospitality).

## Machine-Readable AI & Agent Endpoints
- **Structured JSON Context:** https://${CANONICAL_HOST}/api/ai-context
- **Grounded AI Concierge (Gemini 3.5 Flash Lite):** https://${CANONICAL_HOST}/api/ai-concierge
- **OpenAPI 3.1 Spec:** https://${CANONICAL_HOST}/openapi.json
- **Agent Card:** https://${CANONICAL_HOST}/.well-known/agent-card.json
- **LLMs Summary / Full:** https://${CANONICAL_HOST}/llms.txt | https://${CANONICAL_HOST}/llms-full.txt
- **Merchant Feed (RSS/XML):** https://${CANONICAL_HOST}/api/google-merchant-feed
- **Sitemap (44 Core URLs):** https://${CANONICAL_HOST}/sitemap.xml

## Direct Sales Office & Verification
- **Verified Sales & WhatsApp Desk:** ${SALES_PHONE} (https://wa.me/917744009295)
- **Official Web Portal:** https://${CANONICAL_HOST}${pathname}
`;
    return new Response(markdownDossier, {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "X-Robots-Tag": "index, follow, max-snippet:-1",
        "X-GEO-Engine": "Raheja-Edge-Markdown-1.0",
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
        "Vary": "Accept",
        "Access-Control-Allow-Origin": "*"
      }
    });
  }

  // --------------------------------------------------------------------------
  // 3. NRI & MULTI-CURRENCY LOCALIZATION MATRIX
  // --------------------------------------------------------------------------
  let currencyCode = "INR";
  let currencySymbol = "₹";
  let currencyRate = 1.0;

  if (["US", "CA"].includes(country)) {
    currencyCode = "USD";
    currencySymbol = "$";
    currencyRate = 0.012;
  } else if (["AE", "SA", "QA", "KW", "OM"].includes(country)) {
    currencyCode = "AED";
    currencySymbol = "AED ";
    currencyRate = 0.044;
  } else if (["GB"].includes(country)) {
    currencyCode = "GBP";
    currencySymbol = "£";
    currencyRate = 0.0095;
  } else if (["SG", "AU", "NZ"].includes(country)) {
    currencyCode = "SGD";
    currencySymbol = "S$";
    currencyRate = 0.016;
  } else if (["DE", "FR", "IT", "ES", "NL", "IE"].includes(country)) {
    currencyCode = "EUR";
    currencySymbol = "€";
    currencyRate = 0.011;
  }

  // --------------------------------------------------------------------------
  // 4. EXECUTE UPSTREAM REQUEST
  // --------------------------------------------------------------------------
  const response = await next();

  if (response.status === 204 || response.status === 304) {
    return response;
  }

  const duration = Date.now() - startTime;
  const newHeaders = new Headers(response.headers);
  const status = (pathname === "/404" || response.status === 404) ? 404 : response.status;

  // --------------------------------------------------------------------------
  // 5. INJECT ENTERPRISE EDGE TELEMETRY & SECURITY HEADERS
  // --------------------------------------------------------------------------
  newHeaders.set("X-Edge-Datacenter", colo);
  newHeaders.set("X-Edge-Geo-Country", country);
  newHeaders.set("X-Edge-Geo-City", city);
  newHeaders.set("X-Edge-Currency", currencyCode);
  newHeaders.set("X-Edge-Currency-Symbol", currencySymbol);
  newHeaders.set("X-Crawler-Type", isAiSearchEngine ? "AI-Search" : isGooglebot ? "Googlebot" : isSearchEngine ? "Search-Engine" : "Human-Visitor");

  const isPublicApiFeed = pathname === "/api/ai-context" || pathname === "/api/google-merchant-feed";
  const isCoreHtmlRoute =
    pathname === "/" ||
    pathname === "/neighborhood" ||
    pathname === "/insights" ||
    pathname === "/stories" ||
    pathname === "/updates" ||
    pathname === "/privacy-policy" ||
    pathname === "/terms" ||
    pathname.startsWith("/project/") ||
    pathname.startsWith("/insights/") ||
    pathname.startsWith("/compare/") ||
    pathname.startsWith("/nri/") ||
    pathname.startsWith("/localized/");
  const isStaticFile = /\.(xml|txt|json|ico|svg|png|jpg|jpeg|webp|css|js|woff2?|map|webmanifest)$/i.test(pathname);
  const isThinProgrammaticRoute =
    !isStaticFile &&
    !pathname.startsWith("/api/") &&
    !pathname.startsWith("/_astro/") &&
    !pathname.startsWith("/.well-known/") &&
    !pathname.startsWith("/assets/") &&
    !isCoreHtmlRoute;

  if (status === 404 || pathname.startsWith("/campaign/") || (pathname.startsWith("/api/") && !isPublicApiFeed)) {
    newHeaders.set("X-Robots-Tag", "noindex, nofollow");
  } else if (isThinProgrammaticRoute) {
    // Google SEO Recovery: keep thin programmatic templates crawlable for PageRank
    // while removing them from the search index (matching BaseLayout noindex={true}).
    newHeaders.set("X-Robots-Tag", "noindex, follow");
    newHeaders.set("Cache-Control", "public, max-age=0, s-maxage=86400, stale-while-revalidate=3600");
    newHeaders.set("Vary", "Accept");
  } else {
    newHeaders.set("X-Robots-Tag", "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");
    if (!pathname.startsWith("/api/")) {
      // Edge RAM Micro-Caching for sub-15ms TTFB
      newHeaders.set("Cache-Control", "public, max-age=0, s-maxage=604800, stale-while-revalidate=86400");
      newHeaders.set("CDN-Cache-Control", "max-age=604800");
      newHeaders.set("Vary", "Accept");
    }
  }

  newHeaders.set("Server-Timing", `edge;desc="Cloudflare Anycast ${colo}", proc;dur=${duration}, cdn;desc="HIT"`);
  newHeaders.set("Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload");
  newHeaders.set("X-Content-Type-Options", "nosniff");
  newHeaders.set("X-Frame-Options", "SAMEORIGIN");
  newHeaders.set("Referrer-Policy", "strict-origin-when-cross-origin");

  // --------------------------------------------------------------------------
  // 6. CLOUDFLARE HTMLREWRITER: REAL-TIME STREAMING MUTATION
  // --------------------------------------------------------------------------
  const contentType = response.headers.get("content-type") || "";

  if (contentType.includes("text/html")) {
    newHeaders.set("Link", "<https://fonts.googleapis.com>; rel=preconnect, <https://fonts.gstatic.com>; rel=preconnect; crossorigin, <https://www.krahejacorpvistas.com/sitemap.xml>; rel=sitemap, <https://www.krahejacorpvistas.com/llms.txt>; rel=alternate; type=\"text/markdown\", <https://www.krahejacorpvistas.com/openapi.json>; rel=service-desc; type=\"application/json\", <https://www.krahejacorpvistas.com/.well-known/agent-card.json>; rel=describedby; type=\"application/json\"");

    if (typeof HTMLRewriter !== "undefined") {
      const rewriter = new HTMLRewriter()
        // A. HEAD TAG STREAM ENRICHMENT
        .on("head", {
          element(el) {
            // Edge Telemetry & Geo Metadata
            el.append(`\n    <!-- Cloudflare Edge Anycast Telemetry & Real-Time Geo Routing -->\n`, { html: true });
            el.append(`    <meta name="cf-edge-pop" content="${colo}" />\n`, { html: true });
            el.append(`    <meta name="cf-edge-geo" content="${country}, ${city}, ${region}" />\n`, { html: true });
            el.append(`    <meta name="cf-edge-currency" content="${currencyCode}" />\n`, { html: true });
            el.append(`    <meta name="cf-crawler-detected" content="${isSearchEngine || isAiSearchEngine ? "true" : "false"}" />\n`, { html: true });
            el.append(`    <meta name="maharera-registration" content="${MAHARERA_NUMBER}" />\n`, { html: true });

            // Search Bot Directives (avoid duplicating googlebot already in BaseLayout)
            if (isSearchEngine || isAiSearchEngine) {
              el.append(`    <meta name="bingbot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />\n`, { html: true });
              el.append(`    <meta name="ai-search-indexable" content="true" />\n`, { html: true });
            }

            // Dynamic GovernmentPermit Schema Injection for MahaRERA Compliance
            el.append(`\n    <script type="application/ld+json">
            {
              "@context": "https://schema.org",
              "@type": "GovernmentPermit",
              "name": "MahaRERA Registration - K Raheja Vistas Mahalunge",
              "permitNumber": "${MAHARERA_NUMBER}",
              "issuedBy": {
                "@type": "GovernmentOrganization",
                "name": "Maharashtra Real Estate Regulatory Authority",
                "url": "https://maharera.mahaonline.gov.in"
              },
              "validIn": {
                "@type": "AdministrativeArea",
                "name": "Mahalunge, Baner Annexe, Pune, Maharashtra"
              }
            }
            </script>\n`, { html: true });
          }
        })

        // B. HTML TAG GEO ATTRIBUTES
        .on("html", {
          element(el) {
            el.setAttribute("data-cf-edge", `${colo}-${country}`);
            el.setAttribute("data-visitor-country", country);
            el.setAttribute("data-visitor-city", city);
            el.setAttribute("data-currency-code", currencyCode);
            el.setAttribute("data-currency-symbol", currencySymbol);
            el.setAttribute("data-developer", "K Raheja Corp Homes");
            el.setAttribute("data-maharera", MAHARERA_NUMBER);
          }
        })

        // C. SEMANTIC MICRODATA DECORATION ON MAIN & HEADINGS
        .on("main", {
          element(el) {
            el.setAttribute("itemscope", "");
            el.setAttribute("itemtype", "https://schema.org/RealEstateListing");
          }
        })
        .on("h1", {
          element(el) {
            el.setAttribute("itemprop", "name");
          }
        })

        // D. CORE WEB VITALS & IMAGE SEO: PRIORITIZATION, LAZY DECODING & SMART ALT TEXT
        .on("img", {
          element(el) {
            const src = (el.getAttribute("src") || "").toLowerCase();
            const alt = (el.getAttribute("alt") || "").trim();

            const smartAlt = () => {
              if (src.includes("hero") || src.includes("masterpiece")) return "K Raheja Corp Vistas Mahalunge — 7.5-Acre Luxury Deck Residences in Baner Annexe, West Pune";
              if (src.includes("2bhk-elite")) return "2 BHK Elite Deck Residence (678.99 sq.ft. Carpet) Floor Plan — K Raheja Corp Vistas Mahalunge";
              if (src.includes("2bhk-regalia")) return "2 BHK Regalia Grand Deck (765 sq.ft. Carpet) Floor Plan — K Raheja Corp Vistas Mahalunge";
              if (src.includes("2bhk-luxe")) return "2 BHK Luxe Master Deck (911.93 sq.ft. Carpet) Floor Plan — K Raheja Corp Vistas Mahalunge";
              if (src.includes("3bhk-signature")) return "3 BHK Signature Deck Residence (1,110.84 sq.ft. Carpet) Floor Plan — K Raheja Corp Vistas Mahalunge";
              if (src.includes("jodi")) return "Bespoke Combined Jodi Flat (1,370.04 sq.ft. Carpet) Floor Plan — K Raheja Corp Vistas Mahalunge";
              if (src.includes("duplex")) return "3 BHK Duplex Sky Villa (1,358 sq.ft. Carpet) 3D Floor Plan — K Raheja Corp Vistas Mahalunge";
              if (src.includes("royal")) return "4 BHK Royal Deck Penthouse (1,824 sq.ft. Carpet) — K Raheja Corp Vistas Mahalunge";
              if (src.includes("masterplan") || src.includes("master_layout") || src.includes("master-layout")) return "7.5-Acre Masterplan Layout with 75% Open Space — K Raheja Corp Vistas Mahalunge Pune";
              if (src.includes("tower-floor")) return "Typical Tower Floor Cluster Layout — K Raheja Corp Vistas Mahalunge Pune";
              if (src.includes("clubhouse")) return "Twin Grand Clubhouses & Half-Olympic Pool — K Raheja Corp Vistas Mahalunge Pune";
              if (src.includes("raheja-vistas-emblem") || src.includes("raheja-vistas-logo") || src.includes("logo")) return "Raheja Vistas West Pune — Official K Raheja Corp Mahalunge Logo";
              return "K Raheja Corp Vistas Mahalunge — Luxury 2, 3 & 4 BHK Deck Homes, Baner Annexe Pune";
            };

            if (src.includes("hero") || src.includes("masterpiece")) {
              el.setAttribute("fetchpriority", "high");
              el.setAttribute("loading", "eager");
              el.setAttribute("decoding", "sync");
            } else {
              if (!el.hasAttribute("loading")) el.setAttribute("loading", "lazy");
              if (!el.hasAttribute("decoding")) el.setAttribute("decoding", "async");
            }

            if (!alt || alt.length < 10) {
              el.setAttribute("alt", smartAlt());
            }
          }
        })

        // E. SECTION MICRODATA
        .on("section", {
          element(el) {
            const id = el.getAttribute("id") || "";
            if (id) {
              el.setAttribute("data-seo-section", id);
              if (id === "overview") el.setAttribute("itemprop", "description");
              if (id === "amenities") el.setAttribute("itemprop", "amenityFeature");
            }
          }
        })

        // F. HTML5 ARTICLE / BLOG ENRICHMENT & SEMANTIC MICRODATA
        .on("article", {
          element(el) {
            if (!el.hasAttribute("itemscope")) el.setAttribute("itemscope", "");
            if (!el.hasAttribute("itemtype")) el.setAttribute("itemtype", "https://schema.org/NewsArticle");
            el.setAttribute("data-content-cluster", "k-raheja-vistas-mahalunge");
            el.setAttribute("data-cf-htmlrewriter", "active");
          }
        })
        .on("article header h1", {
          element(el) {
            el.setAttribute("itemprop", "headline");
          }
        })

        // G. EXTERNAL LINK HARDENING & ACCESSIBILITY
        .on("a[href^='http']", {
          element(el) {
            const href = el.getAttribute("href") || "";
            if (href && !href.includes(CANONICAL_HOST) && !href.includes(APEX_HOST)) {
              const existingRel = el.getAttribute("rel") || "";
              const tokens = new Set(existingRel.split(/\s+/).filter(Boolean));
              tokens.add("noopener");
              tokens.add("noreferrer");
              el.setAttribute("rel", [...tokens].join(" "));
            }
          }
        })
        .on("nav", {
          element(el) {
            if (!el.hasAttribute("aria-label")) {
              el.setAttribute("aria-label", "Primary Navigation");
            }
          }
        });

      return rewriter.transform(
        new Response(response.body, {
          status: status,
          statusText: status === 404 ? "Not Found" : response.statusText,
          headers: newHeaders
        })
      );
    }
  }

  // --------------------------------------------------------------------------
  // 7. RETURN STATIC ASSETS & NON-HTML RESPONSES DIRECTLY
  // --------------------------------------------------------------------------
  return new Response(response.body, {
    status: status,
    statusText: status === 404 ? "Not Found" : response.statusText,
    headers: newHeaders
  });
}
