/**
 * K Raheja Corp Pune — Structured Developer & Project Portfolio Ecosystem
 *
 * Google Spam-Policy Compliance Note:
 * - Current ongoing launches are strictly separated from earlier/legacy
 *   and resale-oriented project names so completed communities are never
 *   misrepresented as new launches.
 * - Commercial & hospitality arms (Mindspace, Commerzone, Novotel Pune)
 *   are distinguished from the residential K Raheja Corp Homes portfolio.
 * - Always verify pricing, possession, carpet areas, and MahaRERA IDs
 *   against current official developer disclosures prior to purchase.
 */

export type PortfolioZone = 'west-pune' | 'south-pune-nibm' | 'west-pune-villas' | 'legacy-resale';

export interface KRhejaPuneProject {
  name: string;
  zone: PortfolioZone;
  location: string;
  configurations: string;
  status: 'current' | 'legacy-verify';
  highlights: string;
  maharera?: string;
}

export const K_RAHEJA_PUNE_PORTFOLIO: KRhejaPuneProject[] = [
  // A. Current Portfolio — West Pune (Flagship)
  {
    name: 'Raheja Vistas',
    zone: 'west-pune',
    location: 'Baner Annexe / Mahalunge, West Pune',
    configurations: '2, 3 & 4 BHK Private Deck Residences',
    status: 'current',
    maharera: 'PR1260002501530',
    highlights:
      '7.5-acre low-density neoclassical community with 75% open space, 40+ lifestyle & wellness amenities (half-Olympic pool, pickleball, padel, stargazing deck, yoga deck, jacuzzi, pet park, sky screen arena, guest rooms, laser sports), 5–12 mins to Hinjewadi Phase 1 & Balewadi High Street.',
  },
  // B. Current Portfolio — West Pune Villas & Country Homes
  {
    name: 'Raheja Viva',
    zone: 'west-pune-villas',
    location: 'Paud Road / Pirangut Corridor, West Pune',
    configurations: 'Plots, Townhouses, Independent & Twin Villas',
    status: 'current',
    highlights:
      'Low-rise gated villa community offering hillside tranquility and spacious plots in the Pirangut–Paud Road corridor.',
  },
  {
    name: 'Raheja Estrella',
    zone: 'west-pune-villas',
    location: 'Paud Road (at Raheja Viva), West Pune',
    configurations: '2 & 3 BHK Country Homes & Townhouses',
    status: 'current',
    highlights:
      'Country-style low-density residences designed for end users seeking open greenery and townhouse living west of Chandani Chowk.',
  },
  // C. Current Portfolio — South Pune (Off NIBM)
  {
    name: 'Raheja Galaxy',
    zone: 'south-pune-nibm',
    location: 'Off NIBM Road / Mohammedwadi, South Pune',
    configurations: '2 & 3 BHK Luxury Residences',
    status: 'current',
    highlights:
      'Contemporary high-rise community near Dorabjee Mall serving South Pune families and professionals.',
  },
  {
    name: 'Helios',
    zone: 'south-pune-nibm',
    location: 'Off NIBM Road, South Pune',
    configurations: '4-Bedroom Limited Residences',
    status: 'current',
    highlights:
      'Boutique limited-edition 4 BHK residences crafted for low-density luxury living off NIBM.',
  },
  {
    name: 'Raheja Stellar',
    zone: 'south-pune-nibm',
    location: 'Off NIBM Road, South Pune',
    configurations: '4-Bedroom Ultra-Luxe Residences',
    status: 'current',
    highlights:
      'Ultra-premium 4 BHK residences near Dorabjee Mall and established South Pune social infrastructure.',
  },
  {
    name: 'Raheja Sterling',
    zone: 'south-pune-nibm',
    location: 'Off NIBM Road / Mohammedwadi, South Pune',
    configurations: '2 & 3 BHK Residences with Balconies',
    status: 'current',
    highlights:
      'Family-focused 2 & 3 BHK balcony apartments positioned in the Off NIBM corridor.',
  },
  {
    name: 'Raheja Aurum',
    zone: 'south-pune-nibm',
    location: 'Off NIBM Road, South Pune',
    configurations: 'Confirm current configurations with developer',
    status: 'current',
    highlights:
      'Residential development within K Raheja Corp Homes’ South Pune Off NIBM portfolio.',
  },
  // D. Earlier & Legacy Portfolio (Verify Resale / Completion Status)
  {
    name: 'Raheja Reserve',
    zone: 'legacy-resale',
    location: 'NIBM Road / Mohammedwadi, South Pune',
    configurations: '2 & 3 BHK Residences (Resale / Ready)',
    status: 'legacy-verify',
    highlights:
      'Established gated society near Dorabjee Mall; verify current resale availability and society maintenance.',
  },
  {
    name: 'Raheja Vistas Premiere',
    zone: 'legacy-resale',
    location: 'NIBM / South Pune',
    configurations: '3, 3.5 & 4 BHK Residences',
    status: 'legacy-verify',
    highlights:
      'Known for its 32,500 sq.ft. clubhouse; check ready/resale inventory prior to listing as available.',
  },
  {
    name: 'Raheja Vistas Phase I',
    zone: 'legacy-resale',
    location: 'Off NIBM, South Pune',
    configurations: 'Completed Earlier Phase',
    status: 'legacy-verify',
    highlights:
      'Distinct historical South Pune phase — do not confuse with new West Pune Raheja Vistas Baner Annexe.',
  },
  {
    name: 'Raheja Woods',
    zone: 'legacy-resale',
    location: 'Pune',
    configurations: 'Earlier Residential Society',
    status: 'legacy-verify',
    highlights: 'Historical K Raheja Corp residential reference; verify current resale status.',
  },
  {
    name: 'Raheja Orion',
    zone: 'legacy-resale',
    location: 'Sahyadri / West Pune',
    configurations: 'Earlier Residential Development',
    status: 'legacy-verify',
    highlights: 'Historical West Pune project name; verify completion and resale availability.',
  },
  {
    name: 'Raheja Nova',
    zone: 'legacy-resale',
    location: 'West Pune',
    configurations: '2 BHK (Historical Reference)',
    status: 'legacy-verify',
    highlights: 'Legacy West Pune development; check resale inventory before publishing sales claims.',
  },
];

export const K_RAHEJA_GROUP_DISTINCTION = {
  residentialArm: 'K Raheja Corp Homes',
  commercialNotes:
    'K Raheja Corp is a diversified group; commercial IT parks (Commerzone / Mindspace) and hospitality properties (such as Novotel Pune Nagar Road) are separate from residential project listings.',
};
