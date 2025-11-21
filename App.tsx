import React, { useState, useEffect } from 'react';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import DescriptionSection from './components/DescriptionSection';
import TestimonialsSection from './components/TestimonialsSection';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Header from './components/Header'; // New import
import ScrollToTopButton from './components/ScrollToTopButton'; // New import

const App: React.FC = () => {
  const [isSticky, setIsSticky] = useState(false);
  const [showScrollToTop, setShowScrollToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.getElementById('hero');
      const heroHeight = heroSection ? heroSection.offsetHeight : 0;
      const scrollPosition = window.scrollY;

      // For sticky header: activate when scrolled past a certain point (e.g., heroHeight - header height)
      // Assuming header height is around 80px for estimation
      setIsSticky(scrollPosition > (heroHeight > 100 ? heroHeight - 80 : 100));

      // For scroll to top button: activate when scrolled past hero section or a fixed pixel value
      setShowScrollToTop(scrollPosition > 400); // Show after scrolling 400px down
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header isSticky={isSticky} /> {/* Render the sticky header */}
      <main className="flex-grow">
        <HeroSection />
        <FeaturesSection />
        <DescriptionSection />
        <TestimonialsSection />
        <CtaSection />
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollToTopButton isVisible={showScrollToTop} onClick={scrollToTop} /> {/* Render the scroll to top button */}
    </div>
  );
};

export default App;