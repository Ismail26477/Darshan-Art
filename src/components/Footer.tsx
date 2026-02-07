import { Instagram, Phone, MessageCircle, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-charcoal text-warm-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-display font-bold text-gold-gradient mb-4">
              Darshan Art
            </h3>
            <p className="text-warm-white/60 font-body text-sm leading-relaxed">
              Bringing the rich heritage of Indian art to contemporary spaces.
              Each painting is a journey through color, emotion, and cultural storytelling.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-body font-semibold text-gold-light mb-4 tracking-wide uppercase text-sm">
              Quick Links
            </h4>
            <nav className="space-y-3">
              {['Home', 'About', 'Gallery', 'Collections', 'Contact'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector(`#${link.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="block text-sm font-body text-warm-white/50 hover:text-gold-light transition-colors duration-300"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body font-semibold text-gold-light mb-4 tracking-wide uppercase text-sm">
              Connect
            </h4>
            <div className="space-y-3">
              <a
                href="https://wa.me/919987464951"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm font-body text-warm-white/50 hover:text-gold-light transition-colors duration-300"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
              <a
                href="tel:+919987464951"
                className="flex items-center gap-3 text-sm font-body text-warm-white/50 hover:text-gold-light transition-colors duration-300"
              >
                <Phone className="w-4 h-4" />
                +91 99874 64951
              </a>
              <a
                href="https://instagram.com/darshanart"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm font-body text-warm-white/50 hover:text-gold-light transition-colors duration-300"
              >
                <Instagram className="w-4 h-4" />
                @darshanart
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-warm-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-body text-warm-white/40">
            © 2025 Darshan Art. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 flex items-center justify-center border border-warm-white/20 text-warm-white/40 hover:text-gold-light hover:border-gold-light transition-all duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
