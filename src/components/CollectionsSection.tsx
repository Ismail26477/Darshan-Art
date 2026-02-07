import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useScrollAnimation, useParallax } from '@/hooks/useScrollAnimation';
import gallery1 from '@/assets/gallery-1.jpg';
import gallery5 from '@/assets/gallery-5.jpg';
import gallery4 from '@/assets/gallery-4.jpg';
import gallery8 from '@/assets/gallery-8.jpg';

const collections = [
  {
    title: 'Traditional Heritage',
    description: 'Tanjore, Madhubani & Miniature paintings rooted in centuries of Indian tradition',
    image: gallery1,
    startingPrice: '₹10,000',
    count: '50+ Artworks',
  },
  {
    title: 'Royal Mughal Series',
    description: 'Intricate miniatures depicting the grandeur of Mughal courts and architecture',
    image: gallery5,
    startingPrice: '₹25,000',
    count: '30+ Artworks',
  },
  {
    title: 'Contemporary Abstracts',
    description: 'Bold modern expressions with gold leaf, textured canvas, and vibrant palettes',
    image: gallery4,
    startingPrice: '₹15,000',
    count: '40+ Artworks',
  },
  {
    title: 'Divine & Spiritual',
    description: 'Sacred paintings of deities crafted with devotion, gold foil, and gemstone details',
    image: gallery8,
    startingPrice: '₹20,000',
    count: '35+ Artworks',
  },
];

const CollectionsSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const { ref: parallaxRef, offset } = useParallax(0.2);

  return (
    <section id="collections" ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      {/* Parallax decorative elements */}
      <div
        ref={parallaxRef}
        className="absolute inset-0 pointer-events-none"
        style={{ transform: `translateY(${offset}px)` }}
      >
        <div className="absolute top-40 left-1/4 w-80 h-80 rounded-full bg-gold-muted/20 blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-60 h-60 rounded-full bg-gold-muted/15 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-body font-medium tracking-[0.3em] uppercase text-primary">
            Curated Series
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mt-4 gold-divider">
            Art Collections
          </h2>
        </motion.div>

        {/* Collections Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {collections.map((collection, i) => (
            <motion.div
              key={collection.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }}
              className="group relative overflow-hidden cursor-pointer h-80 md:h-96"
            >
              {/* BG Image with Parallax Zoom */}
              <img
                src={collection.image}
                alt={collection.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-115"
                style={{ transform: `scale(1.05) translateY(${offset * 0.05}px)` }}
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-charcoal/10 group-hover:from-charcoal/95 group-hover:via-charcoal/50 transition-all duration-500" />

              {/* Gold border on hover */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/30 transition-all duration-500" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <div className="transform transition-transform duration-500 group-hover:-translate-y-2">
                  <span className="text-xs font-body tracking-widest uppercase text-gold-light/80 mb-2 block">
                    {collection.count}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-display font-bold text-warm-white mb-3">
                    {collection.title}
                  </h3>
                  <p className="text-warm-white/70 font-body text-sm leading-relaxed mb-4 max-w-sm opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                    {collection.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-display font-semibold text-gold-light">
                      Starting {collection.startingPrice}
                    </span>
                    <span className="flex items-center gap-1 text-sm font-body text-gold-light opacity-0 group-hover:opacity-100 transition-all duration-500">
                      Explore <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionsSection;
