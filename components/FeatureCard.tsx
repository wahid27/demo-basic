import React, { useState } from 'react';
import { Service } from '../types';
import FadeInOnScroll from './FadeInOnScroll';

interface ServiceCardProps {
  service: Service;
}

const FeatureCard: React.FC<ServiceCardProps> = ({ service }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <FadeInOnScroll className="p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 ease-in-out text-center cursor-pointer">
      {/* Clickable header part for the accordion */}
      <div
        role="button"
        tabIndex={0}
        onClick={toggleExpand}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            toggleExpand();
            e.preventDefault(); // Prevent scrolling when spacebar is pressed
          }
        }}
        aria-expanded={isExpanded}
        aria-controls={`service-description-${service.id}`}
        className="flex flex-col items-center justify-center relative pb-2"
      >
        <div className="flex items-center justify-center mb-4 text-blue-600" dangerouslySetInnerHTML={{ __html: service.icon }} />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
        {/* Chevron icon to indicate expand/collapse state */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
          aria-hidden="true" // Icon is decorative for screen readers
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </div>

      {/* Collapsible description content */}
      <div
        id={`service-description-${service.id}`}
        aria-hidden={!isExpanded}
        className={`overflow-hidden transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-96 opacity-100 pt-4 border-t border-gray-100' : 'max-h-0 opacity-0 pt-0 border-t-0'}`}
        // max-h-96 allows for a generous height for the description, adjust if descriptions are exceptionally long.
      >
        <p className="text-gray-600 text-sm text-left">{service.description}</p>
      </div>
    </FadeInOnScroll>
  );
};

export default FeatureCard;