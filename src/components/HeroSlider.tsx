import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import hero1 from '@/assets/hero-1.jpg';
import hero2 from '@/assets/hero-2.jpg';
import hero3 from '@/assets/hero-3.jpg';

const slides = [
  {
    image: hero1,
    title: 'Royal Heritage',
    subtitle: 'Traditional Masterpieces',
    description: 'Exquisite oil paintings capturing the grandeur of Indian palaces and architecture',
  },
  {
    image: hero2,
    title: 'Divine Canvas',
    subtitle: 'Spiritual Art Collection',
    description: 'Sacred paintings that bring devotion and divine beauty to your living spaces',
  },
  {
    image: hero3,
    title: 'Modern Expressions',
    subtitle: 'Contemporary Art',
    description: 'Bold abstract creations with gold leaf and rich textures for the modern connoisseur',
  },
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = useCallback((newDirection: number) => {
    setDirection(newDirection);
    setCurrent((prev) => (prev + newDirection + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => paginate(1), 5000);
    return () => clearInterval(timer);
  }, [paginate]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? '100%' : '-100%',
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? '-100%' : '100%',
      opacity: 0,
    }),
  };

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Slides */}
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={current}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: 'tween', duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
            opacity: { duration: 0.6 },
          }}
          className="absolute inset-0"
        >
          {/* Image */}
          <div className="absolute inset-0">
            <img
              src={slides[current].image}
              alt={slides[current].title}
              className="w-full h-full object-cover"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 via-charcoal/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-charcoal/20" />
          </div>

          {/* Content */}
          <div className="relative z-10 h-full flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="max-w-2xl"
              >
                <motion.span
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="inline-block text-sm md:text-base font-body font-medium tracking-[0.3em] uppercase text-gold-light mb-4"
                >
                  {slides[current].subtitle}
                </motion.span>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.7 }}
                  className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-warm-white leading-tight mb-6"
                >
                  {slides[current].title}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                  className="text-lg md:text-xl font-elegant text-warm-white/80 mb-10 leading-relaxed"
                >
                  {slides[current].description}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                  className="flex gap-4 flex-wrap"
                >
                  <a
                    href="#gallery"
                    onClick={(e) => { e.preventDefault(); document.querySelector('#gallery')?.scrollIntoView({ behavior: 'smooth' }); }}
                    className="px-8 py-4 gold-shimmer text-primary-foreground font-body font-semibold text-sm tracking-wider uppercase hover:scale-105 transition-transform duration-300"
                  >
                    View Gallery
                  </a>
                  <a
                    href="https://wa.me/919987464951"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-4 border-2 border-gold-light/50 text-warm-white font-body font-semibold text-sm tracking-wider uppercase hover:bg-gold-light/10 hover:border-gold-light transition-all duration-300"
                  >
                    WhatsApp Us
                  </a>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={() => paginate(-1)}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-14 md:h-14 flex items-center justify-center border border-warm-white/30 text-warm-white hover:bg-primary hover:border-primary hover:text-primary-foreground transition-all duration-300 group"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5 group-hover:scale-110 transition-transform" />
      </button>
      <button
        onClick={() => paginate(1)}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-14 md:h-14 flex items-center justify-center border border-warm-white/30 text-warm-white hover:bg-primary hover:border-primary hover:text-primary-foreground transition-all duration-300 group"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5 group-hover:scale-110 transition-transform" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => { setDirection(index > current ? 1 : -1); setCurrent(index); }}
            className={`h-1 transition-all duration-500 ${
              index === current
                ? 'w-12 bg-primary'
                : 'w-6 bg-warm-white/40 hover:bg-warm-white/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 right-8 z-20 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-warm-white/60 text-xs font-body tracking-widest uppercase rotate-90 origin-center translate-y-8">
          Scroll
        </span>
      </motion.div>
    </section>
  );
};

export default HeroSlider;
