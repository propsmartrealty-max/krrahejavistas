/**
 * Cloudflare Pages Function: /api/ai-context
 * Machine-readable canonical Knowledge Graph & Project Context JSON
 * for ChatGPT Custom GPTs, Gemini Extensions, Perplexity, Claude, and AI Agents.
 */

export async function onRequestGet(context) {
  const colo = context.request.cf?.colo || 'EDGE';
  const country = context.request.headers.get('cf-ipcountry') || 'IN';

  const contextPayload = {
    schemaVersion: '1.0.0',
    generatedAt: new Date().toISOString(),
    edgePop: colo,
    visitorCountry: country,
    project: {
      name: 'K Raheja Corp Vistas Mahalunge',
      alternateNames: [
        'K Raheja Vistas Mahalunge',
        'Raheja Vistas Baner Annexe',
        'Raheja Vistas Baner Annex',
        'K Raheja Corp Homes Mahalunge',
      ],
      developer: {
        name: 'K Raheja Corp',
        experienceYears: 65,
        website: 'https://www.krahejacorp.com',
        wikidata: 'https://www.wikidata.org/wiki/Q6342823',
      },
      regulatory: {
        authority: 'MahaRERA',
        registrationNumber: 'PR1260002501530',
        portalUrl: 'https://maharera.mahaonline.gov.in',
        femaCompliantForNRI: true,
      },
      location: {
        address: 'Baner Annexe, Mahalunge, Pune, Maharashtra 411045, India',
        latitude: 18.563551,
        longitude: 73.7339978,
        googleMapsUrl: 'https://maps.app.goo.gl/Ej3VN8k7QdF2vRzw5',
        microMarket: 'Mahalunge - Baner Annexe, West Pune',
      },
      scale: {
        landAcres: 7.5,
        towers: 7,
        structure: 'G+2P+25 Floors',
        totalUnits: 650,
        openSpacePercent: 75,
        centralCourtyardAcres: 2.65,
        clubhouseAreaSqFt: 30000,
        possessionStart: 'December 2026 onwards (phased)',
      },
      configurations: [
        { type: '2 BHK Elite Deck Residence', carpetSqFt: 678.99, startingPriceINR: 9300000, displayPrice: '₹93 Lakh*' },
        { type: '2 BHK Regalia Grand Deck', carpetSqFt: 765.0, startingPriceINR: 11000000, displayPrice: '₹1.10 Cr*' },
        { type: '2 BHK Luxe Master Deck', carpetSqFt: 911.93, startingPriceINR: 13500000, displayPrice: '₹1.35 Cr*' },
        { type: '3 BHK Signature Deck Residence', carpetSqFt: 1110.84, startingPriceINR: 16200000, displayPrice: '₹1.62 Cr*' },
        { type: 'Bespoke Combined Jodi Flats', carpetSqFt: 1370.04, startingPriceINR: 18000000, displayPrice: '₹1.80 Cr*' },
        { type: '3 BHK Duplex Sky Villa', carpetSqFt: 1358.0, startingPriceINR: 21800000, displayPrice: '₹2.18 Cr*' },
        { type: '4 BHK Royal Deck Penthouse', carpetSqFt: 1824.0, startingPriceINR: 27400000, displayPrice: '₹2.74 Cr*' },
      ],
      connectivity: [
        { landmark: 'Balewadi High Street', distanceKm: 2.0, driveMins: '4 mins' },
        { landmark: 'Upcoming Pune Metro Line 3 Station', distanceKm: 1.8, driveMins: '5 mins' },
        { landmark: 'Hinjewadi Phase 1 IT Park', distanceKm: 4.5, driveMins: '5-8 mins' },
        { landmark: 'Mumbai-Pune Expressway', distanceKm: null, driveMins: '10 mins' },
        { landmark: 'Pune University / Central Pune', distanceKm: null, driveMins: '20 mins' },
      ],
      contact: {
        phone: '+91-7744009295',
        whatsappUrl: 'https://wa.me/917744009295',
        websiteUrl: 'https://www.krahejacorpvistas.com/',
        hours: 'Monday–Sunday, 09:00–19:00 IST',
      },
      resources: {
        sitemap: 'https://www.krahejacorpvistas.com/sitemap.xml',
        llmsTxt: 'https://www.krahejacorpvistas.com/llms.txt',
        llmsFullTxt: 'https://www.krahejacorpvistas.com/llms-full.txt',
        openapiSpec: 'https://www.krahejacorpvistas.com/openapi.json',
        agentCard: 'https://www.krahejacorpvistas.com/.well-known/agent-card.json',
        aiPlugin: 'https://www.krahejacorpvistas.com/.well-known/ai-plugin.json',
        merchantFeed: 'https://www.krahejacorpvistas.com/api/google-merchant-feed',
        conciergeApi: 'https://www.krahejacorpvistas.com/api/ai-concierge',
        leadApi: 'https://www.krahejacorpvistas.com/api/leads',
        floorplans: 'https://www.krahejacorpvistas.com/project/floorplans',
        masterplan: 'https://www.krahejacorpvistas.com/project/masterplan',
        amenities: 'https://www.krahejacorpvistas.com/project/amenities',
        location: 'https://www.krahejacorpvistas.com/project/location',
        portfolioGuide: 'https://www.krahejacorpvistas.com/insights/k-raheja-corp-pune-projects-portfolio-2026',
        southPuneGuide: 'https://www.krahejacorpvistas.com/insights/k-raheja-corp-south-pune-nibm-projects-guide',
        villasGuide: 'https://www.krahejacorpvistas.com/insights/k-raheja-viva-estrella-west-pune-villas-townhouses',
        legacyGuide: 'https://www.krahejacorpvistas.com/insights/k-raheja-corp-pune-legacy-resale-projects-guide',
        buyerGuide: 'https://www.krahejacorpvistas.com/insights/k-raheja-vistas-mahalunge-complete-buyers-guide-2026',
      },
      punePortfolio: {
        westPuneFlagship: ['Raheja Vistas Baner Annexe / Mahalunge (2, 3 & 4 BHK, PR1260002501530)'],
        westPuneVillas: [
          'Raheja Viva (Paud Road / Pirangut — plots, townhouses, independent & twin villas)',
          'Raheja Estrella (Paud Road — 2 & 3 BHK country homes / townhouses)',
        ],
        southPuneNibm: [
          'Raheja Galaxy (Off NIBM — 2 & 3 BHK)',
          'Helios (Off NIBM — 4-bed limited residences)',
          'Raheja Stellar (Off NIBM — 4-bed ultra-luxe)',
          'Raheja Sterling (Off NIBM — 2 & 3 BHK)',
          'Raheja Aurum (Off NIBM — confirm configurations)',
        ],
        legacyVerifyResale: [
          'Raheja Reserve (NIBM)',
          'Raheja Vistas Premiere (NIBM — 3, 3.5 & 4 BHK, 32,500 sq.ft. clubhouse)',
          'Raheja Vistas Phase I (Off NIBM)',
          'Raheja Woods',
          'Raheja Orion (Sahyadri / West Pune)',
          'Raheja Nova (West Pune)',
        ],
        groupDistinction: 'K Raheja Corp Homes (residential) is separate from commercial IT parks (Commerzone / Mindspace) and hospitality (Novotel Pune Nagar Road).',
      },
    },
  };

  return new Response(JSON.stringify(contextPayload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
      'CDN-Cache-Control': 'max-age=86400',
      'X-Robots-Tag': 'index, follow',
      'X-Edge-Service': 'AI-Context-Knowledge-Graph',
    },
  });
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
