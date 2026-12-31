/**
 * Cloudflare Pages Function: /api/ai-concierge
 * Cross-AI Concierge Gateway for K Raheja Corp Vistas Mahalunge.
 *
 * Provider Cascade (peak reliability, zero downtime):
 *  1. Google Gemini API (env.GEMINI_API_KEY, default model: gemini-3.5-flash-lite)
 *  2. Cloudflare Workers AI (env.AI binding, if attached)
 *  3. OpenAI / ChatGPT API (env.OPENAI_API_KEY, default model: gpt-4o-mini)
 *  4. Deterministic MahaRERA-verified knowledge engine (always available)
 */

const PROJECT_KNOWLEDGE_PROMPT = `You are the official Vistas Concierge AI for K Raheja Corp Vistas Mahalunge (also known as Raheja Vistas Baner Annexe), Pune.
Answer accurately, concisely, and warmly in 2-4 short sentences (or crisp bullets when comparing configurations).
Only state verified facts below. Never invent prices, discounts, or possession dates. Always invite the user to book a private preview or call +91 77440 09295 when appropriate.

VERIFIED FACTS:
- Project Name: K Raheja Corp Vistas Mahalunge (Baner Annexe, West Pune 411045)
- Developer: K Raheja Corp (65+ years legacy; Mindspace, Inorbit, Chalet Hotels, Raheja Vivarea)
- MahaRERA Registration: PR1260002501530 (https://maharera.mahaonline.gov.in)
- Land Parcel: 7.5 Acres | 7 High-Rise Towers (G+2P+25) | 650 Deck Residences | 75% Open Space | 2.65-Acre Central Courtyard
- Possession: Phased deliveries commencing December 2026 onwards
- Pricing & Carpet Areas (2026 Official Inventory, *taxes & govt charges extra):
  * 2 BHK Elite Deck Residence: 678.99 sq.ft. carpet | Starting ₹93 Lakh*
  * 2 BHK Regalia Grand Deck: 765.00 sq.ft. carpet | Starting ₹1.10 Cr*
  * 2 BHK Luxe Master Deck: 911.93 sq.ft. carpet | Starting ₹1.35 Cr*
  * 3 BHK Signature Deck Residence: 1,110.84 sq.ft. carpet | Starting ₹1.62 Cr*
  * Bespoke Combined Jodi Flats: 1,370.04 sq.ft. carpet | Starting ₹1.80 Cr*
  * 3 BHK Duplex Sky Villa: 1,358.00 sq.ft. carpet | Starting ₹2.18 Cr*
  * 4 BHK Royal Deck Penthouse: 1,824.00 sq.ft. carpet | Starting ₹2.74 Cr*
- Amenities: 40+ lifestyle & wellness amenities, Twin Grand Clubhouses (30,000+ sq.ft.), half-Olympic / temperature-controlled infinity swimming pool, pickleball, padel, tennis/squash/badminton courts, laser sports, yoga deck, stargazing deck, sky screen arena, jacuzzi, pet park, resident guest rooms, co-working lounge, EV charging, 24/7 RFID & biometric security.
- Pune 2026 Statutory Costs: Stamp duty typically 7% (6% for eligible female buyers), GST generally 5% on eligible under-construction homes, plus registration fees (confirm exact unit cost sheet with sales desk).
- K Raheja Corp Pune Portfolio (strictly distinguish current vs legacy/resale):
  * West Pune Flagship: Raheja Vistas (Baner Annexe / Mahalunge — 2, 3 & 4 BHK, MahaRERA PR1260002501530)
  * West Pune Villas & Country Homes: Raheja Viva (Paud Road / Pirangut — plots, townhouses, independent & twin villas), Raheja Estrella (Paud Road — 2 & 3 BHK country homes / townhouses)
  * South Pune (Off NIBM): Raheja Galaxy (2 & 3 BHK), Helios (4-bed limited), Raheja Stellar (4-bed ultra-luxe), Raheja Sterling (2 & 3 BHK), Raheja Aurum (confirm configurations)
  * Legacy / Resale Only (verify completion & resale availability): Raheja Reserve, Raheja Vistas Premiere (3/3.5/4 BHK, 32,500 sq.ft. club), Raheja Vistas Phase I, Raheja Woods, Raheja Orion, Raheja Nova
  * Group Distinction: K Raheja Corp Homes (residential) is separate from commercial IT parks (Commerzone / Mindspace) and hospitality (Novotel Pune Nagar Road).
- Connectivity: Hinjewadi Phase 1 IT Park 4.5 km (5-8 mins), Balewadi High Street 2.0 km (4 mins), Mumbai-Pune Expressway ~10 mins, Upcoming Pune Metro Line 3 nearest station ~1.8 km, Baner-Pashan Link Road nearby.
- Investment & NRI: ~3.8-4.6% p.a. gross rental yield potential, 100% FEMA compliant for NRI/OCI buyers (USA, UAE/Dubai, UK, Singapore).
- Official Website: https://www.krahejacorpvistas.com
- Sales & WhatsApp Desk: +91 77440 09295 (https://wa.me/917744009295)`;

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow',
};

function sanitizeMessages(rawMessages, fallbackQuery) {
  const list = Array.isArray(rawMessages) ? rawMessages : [];
  const cleaned = list
    .filter((m) => m && typeof m.content === 'string' && m.content.trim().length > 0)
    .slice(-10)
    .map((m) => ({
      role: m.role === 'assistant' || m.role === 'model' ? 'assistant' : 'user',
      content: m.content.trim().slice(0, 1200),
    }));

  if (cleaned.length === 0 && typeof fallbackQuery === 'string' && fallbackQuery.trim()) {
    cleaned.push({ role: 'user', content: fallbackQuery.trim().slice(0, 1200) });
  }
  return cleaned;
}

function detectSuggestedActions(text) {
  const q = text.toLowerCase();
  const actions = [];
  if (q.includes('floor') || q.includes('plan') || q.includes('2 bhk') || q.includes('3 bhk') || q.includes('4 bhk') || q.includes('price')) {
    actions.push({ label: 'View Floor Plans', href: '/project/floorplans' });
  }
  if (q.includes('location') || q.includes('hinjewadi') || q.includes('baner') || q.includes('metro') || q.includes('map')) {
    actions.push({ label: 'Explore Location', href: '/project/location' });
  }
  if (q.includes('amenit') || q.includes('pool') || q.includes('club')) {
    actions.push({ label: 'See Amenities', href: '/project/amenities' });
  }
  if (q.includes('nri') || q.includes('dubai') || q.includes('usa') || q.includes('uk') || q.includes('singapore')) {
    actions.push({ label: 'NRI Desk Guide', href: '/nri/invest-in-pune-real-estate-from-dubai' });
  }
  if (actions.length === 0) {
    actions.push({ label: 'Explore Floor Plans', href: '/project/floorplans' });
  }
  return actions.slice(0, 3);
}

function buildGroundedFallback(query) {
  const q = query.toLowerCase();

  if (q.includes('rera') || q.includes('legal') || q.includes('approv')) {
    return 'K Raheja Corp Vistas Mahalunge is registered under MahaRERA No. PR1260002501530, verifiable at maharera.mahaonline.gov.in. It is a 7.5-acre freehold development with 7 towers (650 deck residences) by K Raheja Corp. Would you like to book a site visit or speak with our advisor at +91 77440 09295?';
  }
  if (q.includes('2 bhk') || q.includes('2bhk')) {
    return 'Our 2 BHK deck residences start at ₹93 Lakh* (Elite: 678.99 sq.ft. carpet), ₹1.10 Cr* (Regalia: 765.00 sq.ft.), and ₹1.35 Cr* (Luxe: 911.93 sq.ft.). Every unit includes a private deck overlooking the Baner hills. Would you like the brochure or a private preview?';
  }
  if (q.includes('3 bhk') || q.includes('3bhk')) {
    return 'The 3 BHK Signature Deck Residence offers 1,110.84 sq.ft. carpet area starting from ₹1.62 Cr*, complete with a private entrance foyer and expansive wrap-around deck. Shall I register your interest for the floor plan and latest cost sheet?';
  }
  if (q.includes('4 bhk') || q.includes('4bhk') || q.includes('duplex') || q.includes('penthouse') || q.includes('jodi')) {
    return 'Our bespoke larger residences include Combined Jodi Flats (1,370.04 sq.ft., ₹1.80 Cr*), 3 BHK Duplex Sky Villas (1,358.00 sq.ft., ₹2.18 Cr*), and 4 BHK Royal Deck Penthouses (1,824.00 sq.ft., ₹2.74 Cr*). Would you like our senior desk to share availability?';
  }
  if (q.includes('price') || q.includes('cost') || q.includes('rate') || q.includes('budget')) {
    return '2026 starting prices at K Raheja Corp Vistas Mahalunge: 2 BHK from ₹93 Lakh*, 3 BHK Signature from ₹1.62 Cr*, Jodi Flats from ₹1.80 Cr*, 3 BHK Duplex from ₹2.18 Cr*, and 4 BHK Royal Penthouse from ₹2.74 Cr* (*govt charges extra). Would you like me to share the detailed cost sheet?';
  }
  if (q.includes('possession') || q.includes('ready') || q.includes('date') || q.includes('status')) {
    return 'K Raheja Corp Vistas Mahalunge is actively under construction with phased deliveries commencing December 2026 onwards (MahaRERA: PR1260002501530). Share your contact details and our advisor will send the latest construction update.';
  }
  if (q.includes('location') || q.includes('where') || q.includes('distance') || q.includes('hinjewadi') || q.includes('metro') || q.includes('baner')) {
    return 'Located at Baner Annexe, Mahalunge (Pune 411045), K Raheja Vistas is just 4.5 km (5-8 mins) from Hinjewadi Phase 1 IT Park, 2 km from Balewadi High Street, ~1.8 km from the upcoming Pune Metro Line 3 station, and ~10 mins from the Mumbai-Pune Expressway.';
  }
  if (q.includes('amenit') || q.includes('pool') || q.includes('gym') || q.includes('club')) {
    return 'The project offers 75% open landscaped spaces with a 2.65-acre central courtyard, twin grand clubhouses (30,000+ sq.ft.), a temperature-controlled infinity pool, Technogym fitness center, squash/tennis/badminton courts, sky lounges, co-working spaces, and EV charging.';
  }
  if (q.includes('nri') || q.includes('dubai') || q.includes('usa') || q.includes('uk') || q.includes('singapore') || q.includes('fema')) {
    return 'K Raheja Corp Vistas is 100% FEMA compliant for NRI/OCI buyers with dedicated remote support for USA, UAE/Dubai, UK, and Singapore investors — including virtual 3D walkthroughs, NRE/NRO banking guidance, and digital registration.';
  }
  if (q.includes('nibm') || q.includes('galaxy') || q.includes('helios') || q.includes('stellar') || q.includes('sterling') || q.includes('aurum') || q.includes('viva') || q.includes('estrella') || q.includes('reserve') || q.includes('premiere') || q.includes('other project')) {
    return 'K Raheja Corp Homes’ current Pune portfolio spans West Pune (Raheja Vistas Baner Annexe / Mahalunge — our 2026 flagship, PR1260002501530; Raheja Viva villas/plots & Raheja Estrella country homes on Paud Road–Pirangut) and South Pune Off NIBM (Galaxy, Helios, Stellar, Sterling & Aurum). Earlier legacy/resale names include Reserve, Vistas Premiere, Woods, Orion & Nova. Visit /insights/k-raheja-corp-pune-projects-portfolio-2026 for the full comparison.';
  }
  if (q.includes('stamp') || q.includes('gst') || q.includes('tax') || q.includes('registration')) {
    return 'In Pune (Maharashtra), standard stamp duty is typically 7% (6% for eligible female buyers), GST is generally 5% on eligible under-construction homes, plus registration fees. Share your preferred configuration and our desk will send the official all-inclusive cost sheet.';
  }
  if (q.includes('contact') || q.includes('call') || q.includes('phone') || q.includes('whatsapp')) {
    return 'You can reach the official K Raheja Corp Vistas Mahalunge sales desk directly at +91 77440 09295 or WhatsApp us at https://wa.me/917744009295 (9 AM – 7 PM IST, all 7 days).';
  }
  return 'K Raheja Corp Vistas Mahalunge is a 7.5-acre ultra-luxury deck-residence community at Baner Annexe, Pune (MahaRERA: PR1260002501530) with 2, 3 & 4 BHK homes starting from ₹93 Lakh*. Would you like details on floor plans, pricing, location, or a private site visit?';
}

async function callGemini(messages, apiKey, model) {
  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: PROJECT_KNOWLEDGE_PROMPT }] },
        contents,
        generationConfig: {
          temperature: 0.35,
          maxOutputTokens: 450,
          topP: 0.9,
        },
      }),
    }
  );

  if (!res.ok) {
    throw new Error(`Gemini HTTP ${res.status}`);
  }
  const data = await res.json();
  const reply = data?.candidates?.[0]?.content?.parts
    ?.map((p) => p?.text || '')
    .join('')
    .trim();
  if (!reply) {
    throw new Error('Gemini returned empty response');
  }
  return reply;
}

async function callCloudflareWorkersAI(messages, aiBinding, model) {
  const res = await aiBinding.run(model, {
    messages: [{ role: 'system', content: PROJECT_KNOWLEDGE_PROMPT }, ...messages],
    max_tokens: 320,
    temperature: 0.35,
  });
  const reply = (res?.response || res?.result?.response || '').trim();
  if (!reply) {
    throw new Error('Workers AI returned empty response');
  }
  return reply;
}

async function callOpenAI(messages, apiKey, model) {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [{ role: 'system', content: PROJECT_KNOWLEDGE_PROMPT }, ...messages],
      max_tokens: 320,
      temperature: 0.35,
    }),
  });
  if (!res.ok) {
    throw new Error(`OpenAI HTTP ${res.status}`);
  }
  const data = await res.json();
  const reply = data?.choices?.[0]?.message?.content?.trim();
  if (!reply) {
    throw new Error('OpenAI returned empty response');
  }
  return reply;
}

export async function onRequestGet(context) {
  const env = context.env || {};
  return new Response(
    JSON.stringify({
      service: 'K Raheja Corp Vistas Cross-AI Concierge Gateway',
      status: 'operational',
      maharera: 'PR1260002501530',
      providers: {
        gemini: { configured: Boolean(env.GEMINI_API_KEY), model: env.GEMINI_MODEL || 'gemini-3.5-flash-lite' },
        cloudflareWorkersAI: { configured: Boolean(env.AI), model: env.CF_AI_MODEL || '@cf/meta/llama-3.1-8b-instruct' },
        openai: { configured: Boolean(env.OPENAI_API_KEY), model: env.OPENAI_MODEL || 'gpt-4o-mini' },
        groundedKnowledgeBase: { configured: true, model: 'maharera-verified-v1' },
      },
    }),
    { status: 200, headers: CORS_HEADERS }
  );
}

export async function onRequestPost(context) {
  const startedAt = Date.now();
  const env = context.env || {};

  try {
    const body = await context.request.json().catch(() => ({}));
    const messages = sanitizeMessages(body.messages, body.query);
    if (messages.length === 0) {
      return new Response(
        JSON.stringify({ error: 'Please provide a query or messages array.' }),
        { status: 400, headers: CORS_HEADERS }
      );
    }

    const lastUserQuery = [...messages].reverse().find((m) => m.role === 'user')?.content || '';
    const preferred = typeof body.preferredProvider === 'string' ? body.preferredProvider.toLowerCase() : 'auto';
    const geminiModel = env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
    const cfAiModel = env.CF_AI_MODEL || '@cf/meta/llama-3.1-8b-instruct';
    const openaiModel = env.OPENAI_MODEL || 'gpt-4o-mini';

    const attempts = [];
    if (preferred === 'openai') {
      attempts.push('openai', 'gemini', 'cloudflare');
    } else if (preferred === 'cloudflare') {
      attempts.push('cloudflare', 'gemini', 'openai');
    } else {
      attempts.push('gemini', 'cloudflare', 'openai');
    }

    let reply = '';
    let activeProvider = 'grounded-kb';
    let activeModel = 'maharera-verified-v1';

    for (const provider of attempts) {
      try {
        if (provider === 'gemini' && env.GEMINI_API_KEY) {
          reply = await callGemini(messages, env.GEMINI_API_KEY, geminiModel);
          activeProvider = 'gemini';
          activeModel = geminiModel;
          break;
        }
        if (provider === 'cloudflare' && env.AI) {
          reply = await callCloudflareWorkersAI(messages, env.AI, cfAiModel);
          activeProvider = 'cloudflare-workers-ai';
          activeModel = cfAiModel;
          break;
        }
        if (provider === 'openai' && env.OPENAI_API_KEY) {
          reply = await callOpenAI(messages, env.OPENAI_API_KEY, openaiModel);
          activeProvider = 'openai';
          activeModel = openaiModel;
          break;
        }
      } catch (providerErr) {
        console.warn(`[AI Concierge] ${provider} failed:`, providerErr?.message || providerErr);
      }
    }

    if (!reply) {
      reply = buildGroundedFallback(lastUserQuery);
    }

    return new Response(
      JSON.stringify({
        reply,
        provider: activeProvider,
        model: activeModel,
        grounded: true,
        maharera: 'PR1260002501530',
        suggestedActions: detectSuggestedActions(lastUserQuery + ' ' + reply),
        latencyMs: Date.now() - startedAt,
      }),
      { status: 200, headers: CORS_HEADERS }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({
        reply: buildGroundedFallback(''),
        provider: 'grounded-kb',
        model: 'maharera-verified-v1',
        grounded: true,
        maharera: 'PR1260002501530',
        suggestedActions: [{ label: 'Explore Floor Plans', href: '/project/floorplans' }],
        latencyMs: Date.now() - startedAt,
      }),
      { status: 200, headers: CORS_HEADERS }
    );
  }
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}
