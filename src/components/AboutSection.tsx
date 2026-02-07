import { motion } from 'framer-motion';
import { Palette, Award, Users, Sparkles } from 'lucide-react';
import { useScrollAnimation, useParallax } from '@/hooks/useScrollAnimation';
import artistPortrait from '@/assets/artist-portrait.jpg';

const stats = [
  { icon: Palette, number: '500+', label: 'Artworks Created' },
  { icon: Award, number: '15+', label: 'Years Experience' },
  { icon: Users, number: '300+', label: 'Happy Collectors' },
  { icon: Sparkles, number: '50+', label: 'Exhibitions' },
];

const artStyles = [
  'Oil Painting', 'Watercolor', 'Acrylic', 'Tanjore Art',
  'Madhubani', 'Miniature', 'Contemporary', 'Portrait',
];

const AboutSection = () => {
  const { ref: sectionRef, isVisible } = useScrollAnimation(0.1);
  const { ref: parallaxRef, offset } = useParallax(0.3);

  return (
    <section id="about" ref={sectionRef} className="relative py-24 md:py-32 overflow-hidden">
      {/* Parallax Background Element */}
      <div
        ref={parallaxRef}
        className="absolute inset-0 pointer-events-none"
        style={{ transform: `translateY(${offset}px)` }}
      >
        <div className="absolute top-20 right-10 w-96 h-96 rounded-full bg-gold-muted/30 blur-3xl" />
        <div className="absolute bottom-20 left-10 w-72 h-72 rounded-full bg-gold-muted/20 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-body font-medium tracking-[0.3em] uppercase text-primary">
            About the Artist
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mt-4 gold-divider">
            Darshan Art
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative group"
          >
            <div className="relative overflow-hidden">
              <img
                src={artistPortrait}
                alt="Darshan - Artist at work"
                className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Gold frame effect */}
              <div className="absolute inset-0 border-2 border-primary/30 pointer-events-none" />
              <div className="absolute inset-2 border border-primary/15 pointer-events-none" />
            </div>
            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -bottom-6 -right-6 md:right-6 bg-background shadow-2xl border border-primary/20 px-6 py-4 text-center"
            >
              <span className="text-3xl font-display font-bold text-primary">15+</span>
              <p className="text-xs font-body text-muted-foreground mt-1">Years of<br />Excellence</p>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h3 className="text-2xl md:text-3xl font-display font-semibold text-foreground mb-6">
              Where Tradition Meets <span className="text-gold-gradient">Modern Vision</span>
            </h3>
            <p className="text-muted-foreground font-body leading-relaxed mb-6">
              With over 15 years of dedicated artistry, Darshan Art brings the rich heritage of Indian
              art to contemporary audiences. Each painting is a journey through color, emotion, and
              cultural storytelling — crafted with meticulous attention to detail.
            </p>
            <p className="text-muted-foreground font-body leading-relaxed mb-8">
              From the intricate gold work of Tanjore paintings to bold contemporary abstracts,
              every piece is created to transform spaces and inspire souls. We specialize in
              custom commissions that capture your unique vision.
            </p>

            {/* Art Style Tags */}
            <div className="flex flex-wrap gap-2 mb-10">
              {artStyles.map((style, i) => (
                <motion.span
                  key={style}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.05 }}
                  className="px-4 py-2 bg-secondary text-secondary-foreground text-xs font-body font-medium tracking-wide border border-primary/10 hover:bg-primary hover:text-primary-foreground transition-all duration-300 cursor-default"
                >
                  {style}
                </motion.span>
              ))}
            </div>

            <a
              href="https://wa.me/919987464951?text=Hi%20Darshan%20Art%2C%20I%20would%20like%20to%20know%20more%20about%20your%20work"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 gold-shimmer text-primary-foreground font-body font-semibold text-sm tracking-wider uppercase hover:scale-105 transition-transform duration-300"
            >
              Connect with Artist
            </a>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 + i * 0.1 }}
              className="text-center p-6 bg-card border border-primary/10 hover-lift group"
            >
              <stat.icon className="w-8 h-8 mx-auto text-primary mb-3 group-hover:scale-110 transition-transform duration-300" />
              <span className="block text-3xl font-display font-bold text-foreground">{stat.number}</span>
              <span className="text-sm font-body text-muted-foreground mt-1">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
