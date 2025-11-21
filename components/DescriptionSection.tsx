import React from 'react';
import { ABOUT_COMPANY } from '../constants';
import FadeInOnScroll from './FadeInOnScroll';

const DescriptionSection: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <FadeInOnScroll>
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-6">Tentang Kami</h2>
          <p className="text-lg text-center text-gray-700 leading-relaxed">
            {ABOUT_COMPANY}
          </p>
        </FadeInOnScroll>
      </div>
    </section>
  );
};

export default DescriptionSection;