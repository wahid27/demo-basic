import React from 'react';
import { Testimonial } from '../types';
import FadeInOnScroll from './FadeInOnScroll';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
  return (
    <FadeInOnScroll delay={100} className="p-6 bg-white rounded-lg shadow-md text-center">
      <img
        src={testimonial.avatar}
        alt={testimonial.name}
        className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-blue-100"
      />
      <p className="text-lg italic text-gray-700 mb-4">"{testimonial.quote}"</p>
      <p className="font-semibold text-gray-900">{testimonial.name}</p>
      <p className="text-sm text-gray-500">{testimonial.role}</p>
    </FadeInOnScroll>
  );
};

export default TestimonialCard;