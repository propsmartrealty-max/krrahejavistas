/**
 * K Raheja Corp Vistas, Mahalunge — Strategic SEO Keyword Governance Module
 *
 * Distilled from the 5,000-row K_Raheja_Vistas_Pune_10000_SEO_Keyword_Database.xlsx
 * under strict Google Search Essentials & Spam Policy compliance:
 * - Zero doorway-page permutations across unrelated Pune suburbs.
 * - Zero misrepresentation of nonexistent configurations (e.g., 2.5 BHK, 5 BHK).
 * - Only verified entities, MahaRERA ID, canonical 2026 configurations, real
 *   nearby West Pune landmarks, and confirmed project amenities are approved
 *   for structured data (Schema.org), metadata, and editorial content.
 */

export interface VerifiedLandmark {
  name: string;
  category: 'IT & Business Hub' | 'Retail & Lifestyle' | 'Healthcare' | 'Education' | 'Transit & Road' | 'Nature';
  corridor: string;
}

export interface VerifiedAmenity {
  name: string;
  category: 'Clubhouse & Water' | 'Fitness & Sports' | 'Wellness & Nature' | 'Community & Security' | 'Residence Feature';
  detail?: string;
}

/**
 * Approved core entity & buyer-intent keywords for metadata (concise, natural usage only).
 */
export const APPROVED_ENTITY_KEYWORDS = {
  brand: [
    'K Raheja Corp Vistas',
    'K Raheja Vistas Mahalunge',
    'Raheja Vistas Baner Annexe',
    'K Raheja Corp Homes Pune',
  ],
  maharera: 'PR1260002501530',
  configurations: [
    '2 BHK Elite (678.99 sq.ft. | ₹93 Lakh*)',
    '2 BHK Regalia (765.00 sq.ft. | ₹1.10 Cr*)',
    '2 BHK Luxe (911.93 sq.ft. | ₹1.35 Cr*)',
    '3 BHK Signature (1,110.84 sq.ft. | ₹1.62 Cr*)',
    'Combined Jodi Flats (1,370.04 sq.ft. | ₹1.80 Cr*)',
    '3 BHK Duplex Sky Villa (1,358.00 sq.ft. | ₹2.18 Cr*)',
    '4 BHK Royal Deck Penthouse (1,824.00 sq.ft. | ₹2.74 Cr*)',
  ],
  corridor: [
    'Mahalunge',
    'Baner Annexe',
    'Baner',
    'Balewadi',
    'Hinjewadi Phase 1',
    'Wakad',
    'West Pune',
  ],
} as const;

/**
 * Verified nearby landmarks distilled from workbook rows 4449–4508.
 * Only genuine West Pune catchment landmarks around Mahalunge / Baner Annexe.
 */
export const VERIFIED_LANDMARKS: VerifiedLandmark[] = [
  { name: 'Hinjawadi IT Park (Phase 1)', category: 'IT & Business Hub', corridor: 'Hinjewadi' },
  { name: 'Infosys Hinjawadi', category: 'IT & Business Hub', corridor: 'Hinjewadi' },
  { name: 'Cognizant Hinjawadi', category: 'IT & Business Hub', corridor: 'Hinjewadi' },
  { name: 'Wipro Hinjawadi', category: 'IT & Business Hub', corridor: 'Hinjewadi' },
  { name: 'Embassy Quadron', category: 'IT & Business Hub', corridor: 'Hinjewadi' },
  { name: 'Balewadi High Street', category: 'Retail & Lifestyle', corridor: 'Balewadi' },
  { name: 'Phoenix Mall of the Millennium', category: 'Retail & Lifestyle', corridor: 'Wakad' },
  { name: 'Xion Mall', category: 'Retail & Lifestyle', corridor: 'Hinjewadi' },
  { name: 'Grand Highstreet', category: 'Retail & Lifestyle', corridor: 'Hinjewadi' },
  { name: 'Baner Hills', category: 'Nature', corridor: 'Baner' },
  { name: 'Jupiter Hospital', category: 'Healthcare', corridor: 'Baner' },
  { name: 'Manipal Hospital Baner', category: 'Healthcare', corridor: 'Baner' },
  { name: 'Delhi Public School Pune', category: 'Education', corridor: 'West Pune' },
  { name: 'Mahindra International School', category: 'Education', corridor: 'Hinjewadi' },
  { name: 'Universal Wisdom School', category: 'Education', corridor: 'Balewadi / Mahalunge' },
  { name: 'Mumbai–Pune Expressway', category: 'Transit & Road', corridor: 'West Pune' },
  { name: 'Baner–Mahalunge Road', category: 'Transit & Road', corridor: 'Mahalunge / Baner Annexe' },
  { name: 'Pune–Bangalore Highway (NH-48)', category: 'Transit & Road', corridor: 'West Pune' },
  { name: 'Hinjawadi–Shivajinagar Metro (Pune Metro Line 3)', category: 'Transit & Road', corridor: 'Hinjewadi–Baner' },
  { name: 'Pune Ring Road', category: 'Transit & Road', corridor: 'West Pune' },
];

/**
 * Verified project amenities distilled from workbook rows 4509–4568
 * and official K Raheja Corp Homes disclosures.
 */
export const VERIFIED_AMENITIES: VerifiedAmenity[] = [
  { name: 'Twin Grand Clubhouses (30,000+ sq.ft.)', category: 'Clubhouse & Water', detail: 'Indoor recreation, lounging, and social event spaces' },
  { name: 'Temperature-Controlled Infinity & Half-Olympic Swimming Pool', category: 'Clubhouse & Water', detail: 'Lap pool overlooking the central courtyard' },
  { name: 'Technogym Fitness Centre & Gymnasium', category: 'Fitness & Sports', detail: 'Cardio and weight training facility' },
  { name: 'Pickleball Court', category: 'Fitness & Sports' },
  { name: 'Padel Court', category: 'Fitness & Sports' },
  { name: 'Multi-Purpose Sports Courts (Tennis, Squash & Badminton)', category: 'Fitness & Sports' },
  { name: 'Indoor Games Lounge', category: 'Fitness & Sports' },
  { name: 'Jogging & Walking Track', category: 'Fitness & Sports' },
  { name: '75% Landscaped Open Spaces & 2.65-Acre Courtyard', category: 'Wellness & Nature' },
  { name: 'Yoga Deck', category: 'Wellness & Nature' },
  { name: 'Meditation Deck', category: 'Wellness & Nature' },
  { name: 'Stargazing Deck', category: 'Wellness & Nature' },
  { name: 'Sky Screen Arena', category: 'Community & Security' },
  { name: 'Pet Park', category: 'Community & Security' },
  { name: 'Children’s Play Area', category: 'Community & Security' },
  { name: 'Senior Citizen Area', category: 'Community & Security' },
  { name: 'Multipurpose Hall', category: 'Community & Security' },
  { name: 'Co-Working Lounge', category: 'Community & Security' },
  { name: 'EV Charging & 5-Tier 24/7 RFID Biometric Security', category: 'Community & Security' },
  { name: 'Private Decks with Hill Views', category: 'Residence Feature' },
];

/**
 * Explicit Google anti-spam & factual-accuracy blocklist.
 * Terms below MUST NOT be used in new-launch landing pages, metadata, or
 * programmatic URLs for K Raheja Vistas Mahalunge.
 */
export const POLICY_BLOCKLIST = {
  nonExistentConfigurations: ['2.5 BHK', '5 BHK', '1 BHK', '4 BHK Duplex'],
  unrelatedSuburbs: [
    'Bhosari',
    'Moshi',
    'Dapodi',
    'Katraj',
    'Kharadi',
    'Viman Nagar',
    'Hadapsar',
    'Magarpatta',
    'Wagholi',
  ],
  note: 'Generic Pune suburb queries do not imply a K Raheja Vistas project exists there. For South Pune (Off NIBM) or villa projects (Pirangut / Paud Road), reference k-raheja-pune-portfolio.ts instead.',
} as const;
