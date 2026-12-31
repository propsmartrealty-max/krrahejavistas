'use client';
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { motion } from 'framer-motion';
import { VERIFIED_LANDMARKS, type VerifiedLandmark } from '@/data/strategic-keywords';

const locationHighlights = [
  { name: 'Hinjawadi IT Park (Phase 1)', distance: '4.5 km / ~10 mins drive' },
  { name: 'Balewadi High Street', distance: '2 km / ~12 mins drive' },
  { name: 'Mumbai–Pune Expressway', distance: 'Direct Highway Access' },
  { name: 'Pune Metro Line 3 (Hinjawadi–Shivajinagar)', distance: 'Upcoming Seamless Connectivity' },
  { name: 'Global Indian International School', distance: 'Close Proximity' },
];

const landmarkCategories: VerifiedLandmark['category'][] = [
  'IT & Business Hub',
  'Transit & Road',
  'Retail & Lifestyle',
  'Education',
  'Healthcare',
  'Nature',
];

export default function LocationPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Prime Location", href: "/project/location" }
  ];

  return (
    <div className="bg-[var(--color-luxury-pearl)] min-h-screen">
      {/* Header */}
      <section className="pt-40 pb-20 px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[var(--color-luxury-gold)] tracking-[0.3em] uppercase text-sm font-semibold mb-6 block"
        >
          Connectivity
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-5xl md:text-7xl font-serif text-[var(--color-luxury-charcoal)] mb-8"
        >
          The Heart of West Pune
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="max-w-2xl mx-auto text-lg text-[var(--color-luxury-charcoal)]/90 font-medium leading-relaxed"
        >
          Baner Annexe and Mahalunge offer the ideal balance—calm hillside living with direct connectivity to Pune&apos;s IT corridor, international schools, multi-specialty hospitals, and retail destinations.
        </motion.p>
      </section>

      {/* Connectivity Grid */}
      <section className="py-12 px-6">
        <div className="container mx-auto">
          <Breadcrumbs items={breadcrumbs} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5 z-10">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white p-10 md:p-14 shadow-2xl rounded-2xl relative -mr-0 lg:-mr-20 border border-gray-100"
              >
                <span className="text-[var(--color-luxury-gold)] tracking-widest uppercase text-xs font-bold mb-4 block">Proximity Index</span>
                <h2 className="text-3xl md:text-4xl font-serif text-[var(--color-luxury-charcoal)] mb-6">Strategic Advantage</h2>
                <p className="text-gray-800 font-medium mb-8 leading-relaxed">
                  Positioned between the Baner–Balewadi business district and Hinjawadi IT Park, K Raheja Corp Vistas Mahalunge sits inside West Pune&apos;s high-growth Hi-Tech City Town Planning corridor (MahaRERA: PR1260002501530).
                </p>

                <div className="space-y-6">
                  {locationHighlights.map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.08 }}
                      className="flex justify-between items-center border-b border-gray-100 pb-4 gap-4"
                    >
                      <span className="font-medium text-[var(--color-luxury-charcoal)]">{item.name}</span>
                      <span className="text-sm font-semibold text-[var(--color-luxury-gold)] text-right shrink-0">{item.distance}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative rounded-2xl overflow-hidden shadow-2xl h-[500px] md:h-[700px] bg-gray-900 border border-gray-200"
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15128.530737402927!2d73.7380126!3d18.5678443!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bec704383a15%3A0xc3b8a1c865fcd5d0!2sMahalunge%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="K Raheja Vistas Mahalunge Pune Interactive Google Maps Location"
                ></iframe>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Nearby Landmarks Directory (matches Schema.org ItemList) */}
      <section className="py-20 px-6 bg-white/60 border-t border-gray-100 mt-12">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-[var(--color-luxury-gold)] tracking-[0.25em] uppercase text-xs font-bold mb-3 block">
              West Pune Catchment
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-[var(--color-luxury-charcoal)] mb-4">
              Verified Nearby Landmarks
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Every key IT campus, school, hospital, retail destination, and arterial road accessible from Baner Annexe, Mahalunge.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {landmarkCategories.map((category) => {
              const items = VERIFIED_LANDMARKS.filter((l) => l.category === category);
              if (items.length === 0) return null;
              return (
                <div
                  key={category}
                  className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-lg transition-shadow"
                >
                  <h3 className="text-lg font-serif text-[var(--color-luxury-charcoal)] border-b border-gray-100 pb-3 mb-5">
                    {category}
                  </h3>
                  <ul className="space-y-3">
                    {items.map((landmark) => (
                      <li key={landmark.name} className="flex justify-between items-baseline gap-3 text-sm">
                        <span className="font-medium text-[var(--color-luxury-charcoal)]">{landmark.name}</span>
                        <span className="text-xs text-[var(--color-luxury-gold)] font-semibold shrink-0">{landmark.corridor}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
