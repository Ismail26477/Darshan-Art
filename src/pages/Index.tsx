import Navbar from '@/components/Navbar';
import HeroSlider from '@/components/HeroSlider';
import AboutSection from '@/components/AboutSection';
import GallerySection from '@/components/GallerySection';
import CollectionsSection from '@/components/CollectionsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import SocialMediaSection from '@/components/SocialMediaSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSlider />
        <AboutSection />
        <GallerySection />
        <CollectionsSection />
        <TestimonialsSection />
        <SocialMediaSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
