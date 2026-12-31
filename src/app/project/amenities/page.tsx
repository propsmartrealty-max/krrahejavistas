'use client';
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { motion } from 'framer-motion';
import {
  Activity,
  Dumbbell,
  Eye,
  Footprints,
  Home,
  ShieldCheck,
  Sparkles,
  Sunrise,
  Trophy,
  Users,
  Waves,
} from 'lucide-react';
import { VERIFIED_AMENITIES, type VerifiedAmenity } from '@/data/strategic-keywords';

const categoryMeta: Record<
  VerifiedAmenity['category'],
  { subtitle: string; icon: typeof Waves }
> = {
  'Clubhouse & Water': {
    subtitle: 'Grand social spaces and resort-grade aquatic retreats overlooking the central courtyard.',
    icon: Waves,
  },
  'Fitness & Sports': {
    subtitle: 'Professional-grade courts, tracks, and strength facilities for every age group.',
    icon: Trophy,
  },
  'Wellness & Nature': {
    subtitle: 'Lush landscaped open spaces and tranquil decks designed for restorative living.',
    icon: Sunrise,
  },
  'Community & Security': {
    subtitle: 'Thoughtfully curated gathering spaces backed by 5-tier access control.',
    icon: ShieldCheck,
  },
  'Residence Feature': {
    subtitle: 'Elevated indoor-outdoor living framed by Baner–Mahalunge hill views.',
    icon: Home,
  },
};

const orderedCategories: VerifiedAmenity['category'][] = [
  'Clubhouse & Water',
  'Fitness & Sports',
  'Wellness & Nature',
  'Community & Security',
  'Residence Feature',
];

function getItemIcon(name: string, category: VerifiedAmenity['category']) {
  const lower = name.toLowerCase();
  if (lower.includes('pool')) return Waves;
  if (lower.includes('gym') || lower.includes('fitness')) return Dumbbell;
  if (lower.includes('jogging') || lower.includes('walking')) return Footprints;
  if (lower.includes('yoga') || lower.includes('meditation')) return Sunrise;
  if (lower.includes('stargazing') || lower.includes('hill')) return Eye;
  if (lower.includes('security')) return ShieldCheck;
  if (lower.includes('clubhouse') || lower.includes('hall') || lower.includes('senior')) return Users;
  if (lower.includes('court') || lower.includes('games')) return Activity;
  if (lower.includes('deck') || lower.includes('sky')) return Sparkles;
  return categoryMeta[category].icon;
}

export default function AmenitiesPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "World-Class Amenities", href: "/project/amenities" }
  ];

  return (
    <div className="bg-[var(--color-luxury-pearl)] min-h-screen">
      <section className="pt-40 pb-20 px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[var(--color-luxury-gold)] tracking-[0.3em] uppercase text-sm font-semibold mb-6 block"
        >
          40+ World-Class Amenities
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-5xl md:text-7xl font-serif text-[var(--color-luxury-charcoal)] mb-8"
        >
          Curated Lifestyle
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="max-w-2xl mx-auto text-lg text-[var(--color-luxury-charcoal)]/80 leading-relaxed mb-6"
        >
          Spanning 7.5 acres with 75% open landscaped greens, K Raheja Corp Vistas Mahalunge delivers twin grand clubhouses (30,000+ sq.ft.) and curated wellness, sports, and community amenities for multi-generational living.
        </motion.p>
      </section>

      <section className="py-12 px-6 pb-24">
        <div className="container mx-auto">
          <Breadcrumbs items={breadcrumbs} />

          {orderedCategories.map((category) => {
            const items = VERIFIED_AMENITIES.filter((a) => a.category === category);
            if (items.length === 0) return null;
            return (
              <div key={category} className="mb-20 last:mb-0">
                <div className="mb-10 border-b border-gray-200 pb-4">
                  <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl font-serif text-[var(--color-luxury-charcoal)] mb-2"
                  >
                    {category}
                  </motion.h2>
                  <p className="text-gray-600 text-sm md:text-base">{categoryMeta[category].subtitle}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {items.map((item, index) => {
                    const Icon = getItemIcon(item.name, category);
                    return (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: Math.min(index * 0.05, 0.25) }}
                        className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 group hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                      >
                        <div className="w-12 h-12 rounded-full bg-[var(--color-luxury-sand)] flex items-center justify-center mb-5 group-hover:bg-[var(--color-luxury-gold)] transition-colors duration-300">
                          <Icon className="w-6 h-6 text-[var(--color-luxury-charcoal)] group-hover:text-white transition-colors duration-300" />
                        </div>
                        <h3 className="text-lg font-serif text-[var(--color-luxury-charcoal)] mb-2">{item.name}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {item.detail || `Thoughtfully integrated ${category.toLowerCase()} amenity at K Raheja Corp Vistas, Baner Annexe, Mahalunge.`}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
