import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const testimonials = [
  {
    name: 'Priya Sharma',
    location: 'Mumbai',
    text: 'The Tanjore painting Darshan created for our pooja room is absolutely divine. The gold leaf work and attention to detail exceeded all our expectations.',
    rating: 5,
  },
  {
    name: 'Rajesh Patel',
    location: 'Ahmedabad',
    text: 'I commissioned a large abstract piece for my office lobby and it became the centerpiece. Every visitor comments on its beauty. Truly world-class artistry.',
    rating: 5,
  },
  {
    name: 'Anita Desai',
    location: 'Bangalore',
    text: 'Darshan\'s portraits capture emotions like no other artist I\'ve seen. The portrait of my parents is now our most treasured family heirloom.',
    rating: 5,
  },
  {
    name: 'Vikram Singh',
    location: 'Delhi',
    text: 'Purchased three paintings for our new home and each one transforms the room it\'s in. The colors are vibrant and the quality is gallery-worthy.',
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const { ref, isVisible } = useScrollAnimation(0.1);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section ref={ref} className="py-24 md:py-32 bg-card relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-10 left-10 text-primary/5">
        <Quote className="w-40 h-40" />
      </div>
      <div className="absolute bottom-10 right-10 text-primary/5 rotate-180">
        <Quote className="w-40 h-40" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-body font-medium tracking-[0.3em] uppercase text-primary">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-4 gold-divider">
            What Collectors Say
          </h2>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="relative min-h-[280px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>

              <blockquote className="text-xl md:text-2xl font-elegant italic text-foreground/90 leading-relaxed mb-8 max-w-3xl mx-auto">
                "{testimonials[current].text}"
              </blockquote>

              <div>
                <p className="text-lg font-display font-semibold text-foreground">
                  {testimonials[current].name}
                </p>
                <p className="text-sm font-body text-muted-foreground mt-1">
                  {testimonials[current].location}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                i === current ? 'bg-primary w-8' : 'bg-primary/30 hover:bg-primary/50'
              }`}
              aria-label={`View testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
