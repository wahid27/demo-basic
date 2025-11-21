import React from 'react';
import FeatureCard from './FeatureCard';
import { SERVICES } from '../constants';
import FadeInOnScroll from './FadeInOnScroll';

const FeaturesSection: React.FC = () => {
  return (
    <section id="services" className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4 max-w-6xl">
        <FadeInOnScroll>
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-6">Layanan Kami</h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Kami menawarkan berbagai solusi digital inovatif untuk mendorong pertumbuhan bisnis Anda.
          </p>
        </FadeInOnScroll>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <FeatureCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;