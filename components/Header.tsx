import React from 'react';
import { COMPANY_NAME } from '../constants';
import Button from './Button'; // Assuming Button component is suitable for nav links if needed

interface HeaderProps {
  isSticky: boolean;
}

const Header: React.FC<HeaderProps> = ({ isSticky }) => {
  const smoothScrollTo = (id: string) => (event: React.MouseEvent) => {
    event.preventDefault();
    const targetElement = document.getElementById(id);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-in-out ${
        isSticky ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Company Name / Logo */}
        <a href="/" className="text-2xl font-bold text-blue-600">
          {COMPANY_NAME}
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          <a
            href="#services"
            onClick={smoothScrollTo('services')}
            className={`text-gray-700 hover:text-blue-600 transition-colors duration-300 ${isSticky ? 'text-gray-700' : 'text-white'}`}
          >
            Layanan Kami
          </a>
          <a
            href="#about"
            onClick={smoothScrollTo('about')}
            className={`text-gray-700 hover:text-blue-600 transition-colors duration-300 ${isSticky ? 'text-gray-700' : 'text-white'}`}
          >
            Tentang Kami
          </a>
          <a
            href="#testimonials"
            onClick={smoothScrollTo('testimonials')}
            className={`text-gray-700 hover:text-blue-600 transition-colors duration-300 ${isSticky ? 'text-gray-700' : 'text-white'}`}
          >
            Testimoni
          </a>
          <a
            href="#contact"
            onClick={smoothScrollTo('contact')}
            className={`text-gray-700 hover:text-blue-600 transition-colors duration-300 ${isSticky ? 'text-gray-700' : 'text-white'}`}
          >
            Hubungi Kami
          </a>
        </nav>

        {/* Mobile Navigation (Hamburger Icon - not implemented for functionality but layout is ready) */}
        <div className="md:hidden">
          <Button variant="outline" size="sm" className={isSticky ? 'border-gray-700 text-gray-700 hover:bg-gray-100' : 'border-white text-white hover:bg-white hover:text-blue-600'}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;