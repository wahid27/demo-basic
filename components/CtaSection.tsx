import React from 'react';
import Button from './Button';
import { CONTACT_OPTIONS } from '../constants';
import FadeInOnScroll from './FadeInOnScroll';

const CtaSection: React.FC = () => {
  return (
    <section id="contact" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <FadeInOnScroll>
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-6">Siap Memulai Proyek Anda?</h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Hubungi kami untuk mendapatkan konsultasi gratis dan wujudkan ide bisnis Anda.
          </p>
        </FadeInOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {CONTACT_OPTIONS.map((option, index) => (
            <FadeInOnScroll key={option.id} delay={index * 150} className="bg-gradient-to-br from-blue-50 to-white rounded-xl shadow-lg p-8 flex flex-col items-center text-center hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-2xl font-bold text-blue-600 mb-4">{option.title}</h3>
              <p className="text-4xl font-extrabold text-gray-900 mb-6">{option.price}</p>
              <ul className="text-lg text-gray-700 mb-8 space-y-3">
                {option.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-green-500 mr-2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <Button href="#" size="md" className="w-full max-w-xs"> 
                {option.buttonText}
              </Button>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CtaSection;