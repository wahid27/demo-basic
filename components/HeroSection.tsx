import React, { useState, useEffect } from 'react';
import Button from './Button';
import FadeInOnScroll from './FadeInOnScroll';
import { COMPANY_NAME, COMPANY_TAGLINE, HERO_CTA_TEXT, HERO_BACKGROUND_IMAGES } from '../constants';

const HeroSection: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlideIndex((prevIndex) => (prevIndex + 1) % HERO_BACKGROUND_IMAGES.length);
    }, 5000); // Change image every 5 seconds (5000ms)
    return () => clearInterval(interval);
  }, []); // Empty dependency array means this effect runs once on mount

  const handleScrollToAbout = (event: React.MouseEvent) => {
    event.preventDefault();
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" className="relative py-20 md:py-32 min-h-screen flex items-center justify-center text-center overflow-hidden">
      {/* Background Image Carousel */}
      {HERO_BACKGROUND_IMAGES.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out`}
          style={{
            backgroundImage: `url('${image}')`,
            opacity: index === currentSlideIndex ? 1 : 0,
            zIndex: index === currentSlideIndex ? 1 : 0, // Ensure current is on top
          }}
        ></div>
      ))}

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-blue-900 bg-opacity-70 z-10"></div> {/* Increased z-index for overlay */}

      <div className="container mx-auto px-4 max-w-4xl relative z-20 text-white"> {/* Increased z-index for content */}
        <FadeInOnScroll delay={0}>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
            {COMPANY_NAME}
          </h1>
        </FadeInOnScroll>
        <FadeInOnScroll delay={200}>
          <p className="text-xl md:text-2xl mb-8">
            {COMPANY_TAGLINE}
          </p>
        </FadeInOnScroll>
        <FadeInOnScroll delay={400}>
          <Button onClick={handleScrollToAbout} size="lg" className="shadow-lg hover:shadow-xl bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500">
            {HERO_CTA_TEXT}
          </Button>
        </FadeInOnScroll>
      </div>
    </section>
  );
};

export default HeroSection;