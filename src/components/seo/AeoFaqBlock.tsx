'use client';

// High-converting voice-search optimized FAQ dataset for Google SGE & Assistant
const VOICE_FAQS = [
  {
    question: "What is the price of 2 and 3 BHK at K Raheja Vistas Mahalunge Pune?",
    answer: "At K Raheja Vistas Mahalunge, luxury 2 BHK deck residences start from ₹93 Lakh* onwards, premium 2 BHK Regalia from ₹1.10 Cr*, ultra-spacious 3 BHK signature residences from ₹1.62 Cr*, and 3 BHK duplex sky villas from ₹2.18 Cr*. 4 BHK royal penthouses start from ₹2.74 Cr*."
  },
  {
    question: "Is K Raheja Vistas Mahalunge a good real estate investment in 2026?",
    answer: "Yes. Mahalunge (Baner Annexe) is one of West Pune's strongest luxury growth corridors. Backed by K Raheja Corp's 5-decade track record, 5–12 minute access to Hinjewadi Phase 1, the PMRDA Hi-Tech City TPS, and Pune Metro Line 3, the project offers resilient rental yield potential (~3.8–4.6% p.a. gross) and strong long-term appreciation outlook."
  },
  {
    question: "Where is K Raheja Vistas located in Pune?",
    answer: "K Raheja Vistas is strategically located at Baner Annexe, Mahalunge, Pune 411045. It is positioned directly opposite the Baner hills, just 5 minutes from Hinjewadi IT Park and 10 minutes from Balewadi High Street."
  },
  {
    question: "What is the MahaRERA registration number for K Raheja Vistas?",
    answer: "K Raheja Vistas Mahalunge is officially registered with Maharashtra Real Estate Regulatory Authority under MahaRERA No. PR1260002501530. Verified project details, land title, and approvals are publicly accessible on the MahaRERA portal."
  },
  {
    question: "What amenities are provided at K Raheja Vistas Mahalunge?",
    answer: "The project spans 7.5 acres with 75% landscaped open spaces and twin grand clubhouses totaling 28,000 sq.ft. Amenities include a temperature-controlled infinity swimming pool, tennis and squash courts, gymnasium, jogging promenade, yoga pavilion, and 5-tier security."
  },
  {
    question: "What configurations and carpet areas are available?",
    answer: "K Raheja Vistas offers 2 BHK residences (678 to 911 sq.ft carpet), 3 BHK signature deck residences (1,110 sq.ft carpet), 4 BHK royal deck homes (1,824 sq.ft carpet), and bespoke Jodi flat configurations with expansive double-aspect balconies."
  },
  {
    question: "Is there a Pune Metro connection near K Raheja Vistas?",
    answer: "Yes. The upcoming Pune Metro Line 3 (Hinjewadi–Shivajinagar corridor) has stations at Balewadi, Baner, and Wakad close to K Raheja Vistas Mahalunge, providing rapid congestion-free transit across West and Central Pune."
  },
  {
    question: "What are all the K Raheja Corp residential projects in Pune?",
    answer: "K Raheja Corp Homes' current Pune portfolio spans West Pune (Raheja Vistas Baner Annexe / Mahalunge, Raheja Viva plots & villas at Pirangut, and Raheja Estrella country homes on Paud Road) and South Pune Off NIBM (Raheja Galaxy, Helios, Raheja Stellar, Raheja Sterling, and Raheja Aurum). Earlier legacy/resale names include Raheja Reserve, Raheja Vistas Premiere, Raheja Vistas Phase I, Raheja Woods, Raheja Orion, and Raheja Nova."
  },
  {
    question: "How is Raheja Vistas Baner Annexe different from Raheja Vistas NIBM or Vistas Premiere?",
    answer: "Raheja Vistas Baner Annexe (Mahalunge, MahaRERA PR1260002501530) is K Raheja Corp's current flagship West Pune launch serving Hinjewadi, Baner, and Balewadi. Raheja Vistas Phase I and Raheja Vistas Premiere are earlier completed South Pune developments near NIBM Road — always verify the micro-market and MahaRERA ID before booking."
  },
  {
    question: "What unique sports and wellness amenities are at Raheja Vistas Baner Annexe?",
    answer: "Beyond twin grand clubhouses, the 7.5-acre, 75%-open community features 40+ curated amenities including a half-Olympic swimming pool, jacuzzi, pickleball court, padel court, laser sports, yoga deck, stargazing deck, sky screen outdoor arena, landscaped gardens, pet park, and resident guest rooms."
  },
  {
    question: "What are the stamp duty, registration, and GST charges in Pune for 2026 buyers?",
    answer: "In Pune (Maharashtra), standard stamp duty is typically 7% (6% for eligible female homebuyers), GST on eligible under-construction residential units is generally 5% without ITC, plus registration fees. Always request an official all-inclusive cost sheet to confirm exact statutory charges applicable to your unit."
  },
  {
    question: "Can NRIs from the UAE, USA, UK, or Singapore buy at K Raheja Vistas Mahalunge?",
    answer: "Yes. NRIs and OCIs can purchase residential property in India under FEMA regulations via NRE/NRO banking channels or home loans from leading Indian banks. Remote video site tours, Power of Attorney (POA) documentation support, and TDS compliance guidance are available through the official sales desk."
  },
  {
    question: "What is the price and carpet area of the 3 BHK Duplex Sky Villa and Jodi Flats at K Raheja Vistas?",
    answer: "At K Raheja Vistas Mahalunge, Combined Jodi Flats offer 1,370.04 sq.ft. RERA carpet area starting from ₹1.80 Cr*, while the limited-edition 3 BHK Duplex Sky Villa offers 1,358.00 sq.ft. carpet area priced from ₹2.18 Cr*. Both configurations include expansive private decks overlooking the Baner–Mahalunge hills."
  },
  {
    question: "How far is K Raheja Vistas Mahalunge from Hinjewadi IT Park, Balewadi High Street, and hospitals?",
    answer: "Located at Baner Annexe, Mahalunge (Pune 411045), the project is approximately 4.5 km (~10 mins) from Hinjawadi Phase 1 IT Park (Infosys, Cognizant, Wipro, Embassy Quadron) and 2 km (~12 mins) from Balewadi High Street, with direct access to the Mumbai–Pune Expressway, Jupiter Hospital (Baner), and Manipal Hospital Baner."
  },
  {
    question: "Which international schools are near K Raheja Vistas Mahalunge?",
    answer: "Families residing at K Raheja Vistas Mahalunge have convenient access to leading schools including Delhi Public School Pune, Mahindra International School, Universal Wisdom School, and Global Indian International School (GIIS), along with sports academies near the Balewadi Sports Complex."
  },
  {
    question: "What payment plan and home loan banks are available for K Raheja Vistas Mahalunge?",
    answer: "K Raheja Vistas Mahalunge offers MahaRERA-compliant Construction-Linked Payment (CLP) plans aligned with verified slab and finishing milestones. Pre-approved home loan desks from leading Indian banks including HDFC, ICICI, SBI, and Axis Bank assist both salaried buyers and NRIs."
  },
  {
    question: "Is K Raheja Vistas Mahalunge pet-friendly and senior-citizen friendly?",
    answer: "Yes. The 7.5-acre master plan features 75% open landscaped grounds with car-free podium zones, a dedicated pet park, shaded walking and jogging tracks, dedicated senior citizen seating areas, yoga and meditation decks, EV charging provisions, and 5-tier 24/7 RFID biometric security."
  },
  {
    question: "How can I book a site visit or virtual sample flat tour at K Raheja Vistas Mahalunge?",
    answer: "You can schedule a private guided site visit at Baner Annexe, Mahalunge or request a live video walkthrough for outstation and NRI buyers directly through the website enquiry form or by calling the advisory desk at +91 77440 09295."
  }
];

export default function AeoFaqBlock({ keyword }: { keyword: string }) {
  const cleanKeyword = (keyword || '').trim();
  const isSelf = !cleanKeyword || /k\s*raheja\s*vistas/i.test(cleanKeyword);

  const topQuestion = isSelf
    ? "Why is K Raheja Vistas Mahalunge considered Pune's premier luxury residential address?"
    : `Why choose K Raheja Vistas Mahalunge for ${cleanKeyword}?`;

  const topAnswer = isSelf
    ? "Developed by India's premier luxury developer K Raheja Corp across 7.5 pristine acres at Baner Annexe, K Raheja Vistas features 7 high-rise towers with 75% open spaces, 28,000 sq.ft twin clubhouses, and private deck residences with full MahaRERA compliance (PR1260002501530)."
    : `Homebuyers and investors evaluating ${cleanKeyword} will find K Raheja Vistas Mahalunge to be the premier address in West Pune — combining K Raheja Corp's trusted delivery, 28,000 sq.ft twin clubhouses, private panoramic decks, and 5-minute connectivity to Hinjewadi Phase 1 and Balewadi High Street.`;

  // Prepend dynamic contextual question to standard voice FAQs
  const faqs = [
    {
      question: topQuestion,
      answer: topAnswer
    },
    ...VOICE_FAQS
  ];

  // SpeakableSpecification for Google Assistant
  const speakableSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": [".speakable-headline", ".speakable-description"]
    }
  };

  // FAQPage Schema for SERP expandable rich snippets
  const faqPageSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <section aria-labelledby="aeo-faq-heading" className="w-full bg-[#0a0e17] py-20 px-4 md:px-6 border-t border-white/10 text-white relative">
      <script id="speakable-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />
      <script id="faq-page-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }} />

      <div className="max-w-4xl mx-auto">
        <div className="text-center md:text-left mb-12">
          <span className="text-[var(--color-luxury-gold)] text-xs uppercase tracking-[0.25em] font-semibold mb-2 block">
            Official Knowledge Base
          </span>
          <h2 id="aeo-faq-heading" className="text-3xl md:text-5xl font-serif text-[var(--color-luxury-gold)] mb-3 font-semibold">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-400 text-xs md:text-sm tracking-wide uppercase font-medium">
            Optimized for Google Assistant, SERP Snippets &amp; Voice Search
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details 
              key={index} 
              className="group bg-[#111827] rounded-2xl border border-white/10 hover:border-[var(--color-luxury-gold)]/60 transition-all duration-300 overflow-hidden shadow-lg"
            >
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none select-none">
                <h4 className="text-base md:text-lg font-medium text-white group-hover:text-[var(--color-luxury-gold)] transition-colors pr-4 speakable-headline">
                  {faq.question}
                </h4>
                <span className="text-[var(--color-luxury-gold)] text-2xl font-light flex-shrink-0 group-open:rotate-45 transition-transform duration-300">
                  +
                </span>
              </summary>
              <div className="px-6 pb-6 pt-2 text-gray-300 text-sm md:text-base leading-relaxed border-t border-white/5 speakable-description">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
