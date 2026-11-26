import Link from 'next/link';

export default function KeywordMesh() {
  const keywordCategories = [
    {
      category: "K Raheja Corp Brand Ecosystem",
      keywords: [
        { text: "K Raheja Corp Vistas Mahalunge", href: "/" },
        { text: "K Raheja Corp Homes Pune", href: "/" },
        { text: "Raheja Vistas Mahalunge", href: "/" },
        { text: "K Raheja Mahalunge Baner", href: "/project/location" },
        { text: "K Raheja Pune Official Site", href: "/" },
        { text: "K Raheja Vistas Brochure PDF", href: "/k-raheja-vistas-brochure" }
      ]
    },
    {
      category: "Baner Annexe & Connectivity",
      keywords: [
        { text: "Raheja Vistas Baner Annex", href: "/project/location" },
        { text: "Raheja Vistas Baner Annexe Pune", href: "/project/location" },
        { text: "Raheja Baner NX Luxury Homes", href: "/project/location" },
        { text: "Flats near Hinjewadi Phase 1", href: "/project/location" },
        { text: "Homes near Balewadi High Street", href: "/project/location" },
        { text: "Mahalunge Hi-Tech City Residences", href: "/project/location" }
      ]
    },
    {
      category: "Luxury Configurations & Deck Homes",
      keywords: [
        { text: "2 BHK Elite Deck Residences", href: "/project/floorplans?type=2bhk" },
        { text: "2 BHK Regalia Grand Deck", href: "/project/floorplans?type=2bhk" },
        { text: "3 BHK Signature Deck Homes", href: "/project/floorplans?type=3bhk" },
        { text: "4 BHK Duplex Sky Villas", href: "/project/floorplans?type=4bhk" },
        { text: "4 BHK Royal Deck Penthouses", href: "/project/floorplans" },
        { text: "Jodi Flats in Mahalunge Pune", href: "/project/floorplans" }
      ]
    },
    {
      category: "MahaRERA & Project Trust",
      keywords: [
        { text: "MahaRERA: PR1260002501530", href: "https://maharera.mahaonline.gov.in" },
        { text: "Raheja Vistas Possession Date", href: "/project/specifications" },
        { text: "Raheja Vistas Price List 2026", href: "/project/floorplans" },
        { text: "Master Layout & 40+ Amenities", href: "/project/amenities" },
        { text: "Site Address & Location Map", href: "/project/location" },
        { text: "Project Gallery & Virtual Tour", href: "/project/gallery" }
      ]
    }
  ];

  return (
    <div className="w-full bg-[#0a0a0a] py-12 border-t border-white/10 text-white/80">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 border-b border-white/10 pb-6">
          <div>
            <h4 className="text-[var(--color-luxury-gold)] text-sm uppercase tracking-[0.25em] font-semibold">
              K Raheja Corp Vistas Mahalunge — Search Directory & Keyword Ecosystem
            </h4>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {keywordCategories.map((group, gIdx) => (
            <div key={gIdx} className="space-y-3">
              <h5 className="text-[var(--color-luxury-pearl)] text-xs uppercase tracking-wider font-semibold border-b border-white/5 pb-2">
                {group.category}
              </h5>
              <ul className="space-y-2">
                {group.keywords.map((kw, kIdx) => (
                  <li key={kIdx}>
                    <Link
                      href={kw.href}
                      className="text-[11px] text-white/50 hover:text-[var(--color-luxury-gold)] transition-colors block leading-relaxed"
                      title={kw.text}
                    >
                      {kw.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-white/40">
          <p className="max-w-5xl leading-relaxed">
            <strong className="text-white/60">About K Raheja Corp Vistas Mahalunge:</strong> Developed by India&apos;s premier real estate developer K Raheja Corp Homes, K Raheja Corp Vistas Mahalunge (also known as Raheja Vistas Baner Annex / Baner Annexe) spans 7.5 pristine acres at Mahalunge, West Pune. Featuring 7 iconic high-rise residential towers with ultra-luxury 2, 3, and 4 BHK deck residences, double-height sky villas, and signature penthouses. Offering 75% open spaces, twin grand clubhouses, 40+ world-class amenities, and strategic 5-minute connectivity to Hinjewadi Phase 1 IT Park and Balewadi High Street. Registered under MahaRERA No: <strong className="text-[var(--color-luxury-gold)]">PR1260002501530</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}
