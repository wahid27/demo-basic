import React from 'react';
import TestimonialCard from './TestimonialCard';
import { TESTIMONIALS } from '../constants';
import FadeInOnScroll from './FadeInOnScroll';

const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-blue-50">
      <div className="container mx-auto px-4 max-w-6xl">
        <FadeInOnScroll>
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-6">Apa Kata Klien Kami?</h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Dengar langsung pengalaman klien kami yang telah sukses bermitra dengan TechSolutions Indonesia.
          </p>
        </FadeInOnScroll>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;