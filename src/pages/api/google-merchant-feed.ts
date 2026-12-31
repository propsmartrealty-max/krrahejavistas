import type { APIRoute } from 'astro';

export const prerender = true;

const INVENTORY = [
  {
    id: 'krv-2bhk-elite-001',
    title: 'K Raheja Vistas - 2 BHK Elite Deck Residence, Mahalunge Pune',
    description: 'Signature 2 BHK Elite deck residence at K Raheja Corp Vistas Mahalunge, Baner Annexe, West Pune starting at ₹93L*. 75% open spaces, twin clubhouses. MahaRERA: PR1260002501530.',
    link: 'https://www.krahejacorpvistas.com/project/floorplans?type=2bhk',
    image_link: 'https://www.krahejacorpvistas.com/assets/floorplan-2bhk-regalia.webp',
    price: '9300000 INR',
    condition: 'new',
    availability: 'in_stock',
    brand: 'K Raheja Corp',
    google_product_category: 'Real Estate',
    custom_label_0: '2 BHK Elite',
    custom_label_1: 'Mahalunge',
    custom_label_2: 'West Pune',
    custom_label_3: 'Deck Residence',
    custom_label_4: 'Luxury'
  },
  {
    id: 'krv-2bhk-deck-001',
    title: 'K Raheja Vistas - 2 BHK Regalia Grand Deck Residence, Mahalunge Pune',
    description: 'Ultra-premium 2 BHK deck residence at K Raheja Vistas, Baner Annexe, Mahalunge, West Pune. 75% open spaces, twin clubhouses, proximity to Hinjewadi IT Park. MahaRERA Registered.',
    link: 'https://www.krahejacorpvistas.com/project/floorplans?type=2bhk',
    image_link: 'https://www.krahejacorpvistas.com/assets/floorplan-2bhk-regalia.webp',
    price: '11000000 INR',
    condition: 'new',
    availability: 'in_stock',
    brand: 'K Raheja Corp',
    google_product_category: 'Real Estate',
    custom_label_0: '2 BHK',
    custom_label_1: 'Mahalunge',
    custom_label_2: 'West Pune',
    custom_label_3: 'Deck Residence',
    custom_label_4: 'Luxury'
  },
  {
    id: 'krv-3bhk-deck-001',
    title: 'K Raheja Vistas - Premium 3 BHK Deck Residence, Mahalunge Pune',
    description: 'Ultra-luxury 3 BHK deck residence at K Raheja Vistas, Baner Annexe. Expansive private decks, temperature-controlled pool, smart home integration. MahaRERA: PR1260002501530.',
    link: 'https://www.krahejacorpvistas.com/project/floorplans?type=3bhk',
    image_link: 'https://www.krahejacorpvistas.com/assets/floorplan-3bhk-signature.webp',
    price: '16200000 INR',
    condition: 'new',
    availability: 'in_stock',
    brand: 'K Raheja Corp',
    google_product_category: 'Real Estate',
    custom_label_0: '3 BHK',
    custom_label_1: 'Mahalunge',
    custom_label_2: 'Baner Annexe',
    custom_label_3: 'Deck Residence',
    custom_label_4: 'Ultra-Luxury'
  },
  {
    id: 'krv-4bhk-premium-001',
    title: 'K Raheja Vistas - Spacious 4 BHK Royal Home, Baner Annexe Pune',
    description: 'Palatial 4 BHK royal deck residence at K Raheja Vistas Mahalunge. Multi-generational luxury living with butler service, private gardens, and resort-style amenities in West Pune.',
    link: 'https://www.krahejacorpvistas.com/project/floorplans?type=4bhk',
    image_link: 'https://www.krahejacorpvistas.com/assets/floorplan-4bhk-royal.webp',
    price: '27400000 INR',
    condition: 'new',
    availability: 'in_stock',
    brand: 'K Raheja Corp',
    google_product_category: 'Real Estate',
    custom_label_0: '4 BHK',
    custom_label_1: 'Mahalunge',
    custom_label_2: 'Baner Annexe',
    custom_label_3: 'Premium',
    custom_label_4: 'Ultra-Luxury'
  },
  {
    id: 'krv-duplex-001',
    title: 'K Raheja Vistas - Exclusive Duplex Residence, Mahalunge West Pune',
    description: 'Extraordinary double-height duplex residence at K Raheja Vistas, Baner Annexe. Two-floor luxury living with private terraces and panoramic Baner hill views.',
    link: 'https://www.krahejacorpvistas.com/project/floorplans?type=duplex',
    image_link: 'https://www.krahejacorpvistas.com/assets/floorplan-4bhk-duplex.webp',
    price: '21800000 INR',
    condition: 'new',
    availability: 'in_stock',
    brand: 'K Raheja Corp',
    google_product_category: 'Real Estate',
    custom_label_0: 'Duplex',
    custom_label_1: 'Mahalunge',
    custom_label_2: 'West Pune',
    custom_label_3: 'Signature Collection',
    custom_label_4: 'Ultra-Luxury'
  },
  {
    id: 'krv-penthouse-001',
    title: 'K Raheja Vistas - Sky Penthouse, Mahalunge Baner Annexe Pune',
    description: 'The pinnacle of luxury living — Sky Penthouses at K Raheja Vistas Mahalunge. 360-degree panoramic views, exclusive sky deck, premium concierge. The crown of West Pune.',
    link: 'https://www.krahejacorpvistas.com/project/floorplans?type=penthouse',
    image_link: 'https://www.krahejacorpvistas.com/assets/masterplan-layout.webp',
    price: '27400000 INR',
    condition: 'new',
    availability: 'in_stock',
    brand: 'K Raheja Corp',
    google_product_category: 'Real Estate',
    custom_label_0: 'Penthouse',
    custom_label_1: 'Mahalunge',
    custom_label_2: 'Baner Annexe',
    custom_label_3: 'Sky Collection',
    custom_label_4: 'Ultra-Luxury'
  }
];

export const GET: APIRoute = async () => {
  const xmlItems = INVENTORY.map(item => `
    <item>
      <g:id>${item.id}</g:id>
      <g:title><![CDATA[${item.title}]]></g:title>
      <g:description><![CDATA[${item.description}]]></g:description>
      <g:link>${item.link}</g:link>
      <g:image_link>${item.image_link}</g:image_link>
      <g:price>${item.price}</g:price>
      <g:condition>${item.condition}</g:condition>
      <g:availability>${item.availability}</g:availability>
      <g:brand><![CDATA[${item.brand}]]></g:brand>
      <g:google_product_category>${item.google_product_category}</g:google_product_category>
      <g:custom_label_0>${item.custom_label_0}</g:custom_label_0>
      <g:custom_label_1>${item.custom_label_1}</g:custom_label_1>
      <g:custom_label_2>${item.custom_label_2}</g:custom_label_2>
      <g:custom_label_3>${item.custom_label_3}</g:custom_label_3>
      <g:custom_label_4>${item.custom_label_4}</g:custom_label_4>
      <g:identifier_exists>no</g:identifier_exists>
    </item>`).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0">
  <channel>
    <title>K Raheja Vistas Mahalunge - Luxury Property Feed</title>
    <link>https://www.krahejacorpvistas.com</link>
    <description>Ultra-premium residences at K Raheja Vistas, Baner Annexe, Mahalunge, West Pune</description>
    ${xmlItems}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600'
    }
  });
};
