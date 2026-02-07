import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, MessageCircle, ZoomIn } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import gallery1 from '@/assets/gallery-1.jpg';
import gallery2 from '@/assets/gallery-2.jpg';
import gallery3 from '@/assets/gallery-3.jpg';
import gallery4 from '@/assets/gallery-4.jpg';
import gallery5 from '@/assets/gallery-5.jpg';
import gallery6 from '@/assets/gallery-6.jpg';
import gallery7 from '@/assets/gallery-7.jpg';
import gallery8 from '@/assets/gallery-8.jpg';

const categories = ['All', 'Traditional', 'Contemporary', 'Portraits', 'Landscapes'];

const artworks = [
  { id: 1, image: gallery1, title: 'Royal Peacock', category: 'Traditional', price: '₹15,000', size: 'tall' },
  { id: 2, image: gallery2, title: 'Golden Grace', category: 'Portraits', price: '₹25,000', size: 'tall' },
  { id: 3, image: gallery3, title: 'Sacred Shores', category: 'Landscapes', price: '₹18,000', size: 'wide' },
  { id: 4, image: gallery4, title: 'Amber Flow', category: 'Contemporary', price: '₹20,000', size: 'normal' },
  { id: 5, image: gallery5, title: 'Mughal Court', category: 'Traditional', price: '₹35,000', size: 'tall' },
  { id: 6, image: gallery6, title: 'Lotus Dreams', category: 'Landscapes', price: '₹12,000', size: 'wide' },
  { id: 7, image: gallery7, title: 'Bazaar Life', category: 'Contemporary', price: '₹22,000', size: 'normal' },
  { id: 8, image: gallery8, title: 'Ganesha Blessing', category: 'Traditional', price: '₹40,000', size: 'tall' },
];

interface Artwork {
  id: number;
  image: string;
  title: string;
  category: string;
  price: string;
  size: string;
}

const GallerySection = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedArt, setSelectedArt] = useState<Artwork | null>(null);
  const { ref, isVisible } = useScrollAnimation(0.05);

  const filtered = activeCategory === 'All'
    ? artworks
    : artworks.filter((a) => a.category === activeCategory);

  return (
    <section id="gallery" ref={ref} className="py-24 md:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-body font-medium tracking-[0.3em] uppercase text-primary">
            Our Collection
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mt-4 gold-divider">
            Art Gallery
          </h2>
          <p className="text-muted-foreground font-body mt-8 max-w-2xl mx-auto">
            Explore our curated collection of handcrafted masterpieces, each telling a unique story through color and form.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 text-sm font-body font-medium tracking-wide transition-all duration-300 ${
                activeCategory === cat
                  ? 'gold-shimmer text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground border border-primary/10 hover:border-primary/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Masonry Gallery Grid */}
        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((art, i) => (
              <motion.div
                key={art.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="break-inside-avoid group cursor-pointer relative overflow-hidden"
                onClick={() => setSelectedArt(art)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={art.image}
                    alt={art.title}
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />

                  {/* Hover Content */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                    <span className="text-xs font-body tracking-widest uppercase text-gold-light mb-2">
                      {art.category}
                    </span>
                    <h3 className="text-xl font-display font-bold text-warm-white mb-1">
                      {art.title}
                    </h3>
                    <p className="text-lg font-body font-semibold text-gold-light">
                      {art.price}
                    </p>
                  </div>

                  {/* Zoom Icon */}
                  <div className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-charcoal/50 backdrop-blur-sm text-warm-white opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                    <ZoomIn className="w-5 h-5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedArt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/90 backdrop-blur-sm p-4"
            onClick={() => setSelectedArt(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              className="relative max-w-4xl w-full bg-background border border-primary/20 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedArt(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-charcoal/50 text-warm-white hover:bg-primary transition-colors duration-300"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col md:flex-row">
                <div className="md:w-2/3">
                  <img
                    src={selectedArt.image}
                    alt={selectedArt.title}
                    className="w-full h-64 md:h-full object-cover"
                  />
                </div>
                <div className="md:w-1/3 p-8 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-body tracking-widest uppercase text-primary">
                      {selectedArt.category}
                    </span>
                    <h3 className="text-2xl font-display font-bold text-foreground mt-2 mb-4">
                      {selectedArt.title}
                    </h3>
                    <p className="text-3xl font-display font-bold text-primary mb-6">
                      {selectedArt.price}
                    </p>
                    <p className="text-sm font-body text-muted-foreground leading-relaxed">
                      Original hand-painted artwork by Darshan Art. Each piece is unique and comes
                      with a certificate of authenticity. Custom sizes available on request.
                    </p>
                  </div>
                  <div className="flex flex-col gap-3 mt-8">
                    <a
                      href={`https://wa.me/919987464951?text=Hi%2C%20I'm%20interested%20in%20"${encodeURIComponent(selectedArt.title)}"%20(${encodeURIComponent(selectedArt.price)})`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-6 py-3 gold-shimmer text-primary-foreground font-body font-semibold text-sm tracking-wider uppercase hover:scale-105 transition-transform duration-300"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Buy on WhatsApp
                    </a>
                    <a
                      href="tel:+919987464951"
                      className="flex items-center justify-center gap-2 px-6 py-3 border border-primary text-primary font-body font-semibold text-sm tracking-wider uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                    >
                      <Phone className="w-4 h-4" />
                      Call to Enquire
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
