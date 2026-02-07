import { motion } from 'framer-motion';
import { Instagram, Heart, MessageCircle } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import gallery1 from '@/assets/gallery-1.jpg';
import gallery2 from '@/assets/gallery-2.jpg';
import gallery3 from '@/assets/gallery-3.jpg';
import gallery4 from '@/assets/gallery-4.jpg';
import gallery6 from '@/assets/gallery-6.jpg';
import gallery7 from '@/assets/gallery-7.jpg';
import gallery8 from '@/assets/gallery-8.jpg';
import hero3 from '@/assets/hero-3.jpg';

const posts = [
  { image: gallery1, likes: 234, comments: 18 },
  { image: gallery2, likes: 456, comments: 32 },
  { image: gallery3, likes: 189, comments: 14 },
  { image: gallery4, likes: 312, comments: 21 },
  { image: gallery6, likes: 278, comments: 19 },
  { image: gallery7, likes: 345, comments: 27 },
  { image: gallery8, likes: 567, comments: 45 },
  { image: hero3, likes: 423, comments: 38 },
];

const SocialMediaSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.05);

  return (
    <section id="social" ref={ref} className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-body font-medium tracking-[0.3em] uppercase text-primary">
            Follow Our Journey
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mt-4 gold-divider">
            Instagram Feed
          </h2>
          <p className="text-muted-foreground font-body mt-8 max-w-lg mx-auto">
            Stay updated with our latest creations, behind-the-scenes process, and art inspiration
          </p>

          <motion.a
            href="https://instagram.com/darshanart"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 mt-6 px-6 py-3 border border-primary/30 text-primary font-body font-medium text-sm hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            <Instagram className="w-5 h-5" />
            @darshanart
          </motion.a>
        </motion.div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {posts.map((post, i) => (
            <motion.a
              key={i}
              href="https://instagram.com/darshanart"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
              className="insta-hover aspect-square relative group"
            >
              <img
                src={post.image}
                alt={`Instagram post ${i + 1}`}
                className="w-full h-full object-cover"
                loading="lazy"
              />

              {/* Hover Overlay with Stats */}
              <div className="absolute inset-0 bg-charcoal/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="flex items-center gap-6 text-warm-white">
                  <span className="flex items-center gap-2 text-sm font-body font-semibold">
                    <Heart className="w-5 h-5 fill-warm-white" />
                    {post.likes}
                  </span>
                  <span className="flex items-center gap-2 text-sm font-body font-semibold">
                    <MessageCircle className="w-5 h-5" />
                    {post.comments}
                  </span>
                </div>
              </div>

              {/* Instagram icon */}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <Instagram className="w-5 h-5 text-warm-white" />
              </div>
            </motion.a>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="https://instagram.com/darshanart"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 gold-shimmer text-primary-foreground font-body font-semibold text-sm tracking-wider uppercase hover:scale-105 transition-transform duration-300"
          >
            View More on Instagram
            <Instagram className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default SocialMediaSection;
