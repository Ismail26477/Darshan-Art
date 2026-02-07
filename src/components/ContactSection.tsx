import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, MapPin, Clock, Send } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const ContactSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const [form, setForm] = useState({ name: '', phone: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi Darshan Art! I'm ${form.name}.\nPhone: ${form.phone}\n\n${form.message}`;
    window.open(`https://wa.me/919987464951?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="contact" ref={ref} className="py-24 md:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-body font-medium tracking-[0.3em] uppercase text-primary">
            Get in Touch
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mt-4 gold-divider">
            Contact Us
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            <h3 className="text-2xl font-display font-semibold text-foreground mb-6">
              Let's Create Something <span className="text-gold-gradient">Beautiful</span>
            </h3>
            <p className="text-muted-foreground font-body leading-relaxed mb-10">
              Whether you're looking for a specific artwork, want a custom commission, or just want
              to discuss art, we'd love to hear from you. Reach out through any channel below.
            </p>

            <div className="space-y-6">
              <a
                href="https://wa.me/919987464951"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="w-14 h-14 flex items-center justify-center bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-body font-semibold text-foreground">WhatsApp</p>
                  <p className="text-sm font-body text-muted-foreground">+91 99874 64951</p>
                </div>
              </a>

              <a href="tel:+919987464951" className="flex items-center gap-4 group">
                <div className="w-14 h-14 flex items-center justify-center bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-body font-semibold text-foreground">Phone</p>
                  <p className="text-sm font-body text-muted-foreground">+91 99874 64951</p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 flex items-center justify-center bg-primary/10 text-primary">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-body font-semibold text-foreground">Studio</p>
                  <p className="text-sm font-body text-muted-foreground">India</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 flex items-center justify-center bg-primary/10 text-primary">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-body font-semibold text-foreground">Working Hours</p>
                  <p className="text-sm font-body text-muted-foreground">Mon – Sat, 10 AM – 7 PM</p>
                </div>
              </div>
            </div>

            {/* Quick CTA */}
            <div className="flex gap-4 mt-10 flex-wrap">
              <a
                href="https://wa.me/919987464951"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 gold-shimmer text-primary-foreground font-body font-semibold text-sm tracking-wider uppercase hover:scale-105 transition-transform duration-300"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
              <a
                href="tel:+919987464951"
                className="flex items-center gap-2 px-6 py-3 border border-primary text-primary font-body font-semibold text-sm tracking-wider uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-body font-medium text-foreground mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none font-body text-foreground transition-all duration-300"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block text-sm font-body font-medium text-foreground mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none font-body text-foreground transition-all duration-300"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>

              <div>
                <label className="block text-sm font-body font-medium text-foreground mb-2">
                  Your Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none font-body text-foreground transition-all duration-300 resize-none"
                  placeholder="Tell us about the artwork you're interested in..."
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-8 py-4 gold-shimmer text-primary-foreground font-body font-semibold text-sm tracking-wider uppercase hover:scale-[1.02] transition-transform duration-300"
              >
                <Send className="w-4 h-4" />
                Send via WhatsApp
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
