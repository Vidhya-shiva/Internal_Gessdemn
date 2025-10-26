import React, { useState } from 'react';
import { Menu, X, ChevronDown, Phone, Mail } from 'lucide-react';
import gessdemnglobal from '../assets/logo_GGS.png';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCompanyDropdownOpen, setIsCompanyDropdownOpen] = useState(false);

  const companyOptions = [
    { name: 'About Us', path: '/company/aboutus' },
    { name: 'Careers', path: '/company/careers' },
    { name: 'Portfolio', path: '/company/portfolio' },
    { name: 'Contact Us', path: '/Company/contactus' }
  ];

  return (
    <nav className="bg-white border-b border-blue-100 shadow-md sticky top-0 z-50 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-18 sm:h-20 md:h-24">
          {/* Logo and Company Name */}
          <div className="flex items-center space-x-3 sm:space-x-4 flex-shrink-0">
            <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center shadow-sm border border-blue-200">
              <img 
                src={gessdemnglobal} 
                alt="Gessdemn Global Services" 
                className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain" 
              />
            </div>
            <div className="hidden md:block">
              <h1 className="text-xl lg:text-2xl font-bold text-blue-800">
                Gessdemn Global Services
              </h1>
              <p className="text-xs text-gray-500 mt-0.5">Innovation & Excellence</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8 xl:space-x-10">
            <a 
              href="/" 
              className="relative text-gray-700 hover:text-blue-600 font-semibold transition-colors group py-2"
            >
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a 
              href="/services" 
              className="relative text-gray-700 hover:text-blue-600 font-semibold transition-colors group py-2"
            >
              Services
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a 
              href="/blog" 
              className="relative text-gray-700 hover:text-blue-600 font-semibold transition-colors group py-2"
            >
              Blog
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
            </a>
            
            {/* Company Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setIsCompanyDropdownOpen(true)}
                onMouseLeave={() => setIsCompanyDropdownOpen(false)}
                className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 font-semibold transition-colors py-2"
              >
                <span>Company</span>
                <ChevronDown 
                  size={18} 
                  className={`transition-transform duration-300 ${isCompanyDropdownOpen ? 'rotate-180' : ''}`} 
                />
              </button>
              
              {isCompanyDropdownOpen && (
                <div
                  onMouseEnter={() => setIsCompanyDropdownOpen(true)}
                  onMouseLeave={() => setIsCompanyDropdownOpen(false)}
                  className="absolute top-full left-0 mt-3 w-64 bg-white rounded-xl shadow-2xl py-3 border border-blue-100 backdrop-blur-sm"
                >
                  {companyOptions.map((option, index) => (
                    <a
                      key={index}
                      href={option.path}
                      className="block px-5 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all font-medium border-l-4 border-transparent hover:border-blue-600"
                    >
                      {option.name}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Desktop Call and Email Section */}
          <div className="hidden lg:flex items-center space-x-3 xl:space-x-4">
            <a
              href="tel:9043405419"
              className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-4 xl:px-5 py-2.5 xl:py-3 rounded-xl transition-all shadow-md hover:shadow-lg font-medium"
            >
              <Phone size={18} />
              <span>Call Now</span>
            </a>
            <a
              href="mailto:info@gessedemn.com"
              className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 border-2 border-blue-200 hover:border-blue-300 px-4 xl:px-5 py-2.5 xl:py-3 rounded-xl transition-all font-medium hover:bg-blue-50"
            >
              <Mail size={18} />
              <span className="hidden xl:inline">Mail Us</span>
              <span className="xl:hidden">Email</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-blue-600 hover:text-blue-700 p-2 hover:bg-blue-50 rounded-lg transition-all"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-5 border-t border-blue-100">
            <div className="flex flex-col space-y-2">
              <a 
                href="/" 
                className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 font-semibold py-3 px-4 rounded-lg transition-all"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </a>
              <a 
                href="/services" 
                className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 font-semibold py-3 px-4 rounded-lg transition-all"
                onClick={() => setIsMenuOpen(false)}
              >
                Services
              </a>
              <a 
                href="/blog" 
                className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 font-semibold py-3 px-4 rounded-lg transition-all"
                onClick={() => setIsMenuOpen(false)}
              >
                Blog
              </a>
              
              {/* Mobile Company Dropdown */}
              <div className="py-2">
                <button
                  onClick={() => setIsCompanyDropdownOpen(!isCompanyDropdownOpen)}
                  className="flex items-center justify-between w-full text-gray-700 hover:text-blue-600 hover:bg-blue-50 font-semibold px-4 py-3 rounded-lg transition-all"
                >
                  <span>Company</span>
                  <ChevronDown 
                    size={18} 
                    className={`transition-transform duration-300 ${isCompanyDropdownOpen ? 'rotate-180' : ''}`} 
                  />
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${isCompanyDropdownOpen ? 'max-h-64 mt-2' : 'max-h-0'}`}>
                  <div className="ml-4 space-y-2 pl-4 border-l-3 border-blue-300">
                    {companyOptions.map((option, index) => (
                      <a
                        key={index}
                        href={option.path}
                        className="block text-gray-600 hover:text-blue-600 py-2.5 px-3 hover:bg-blue-50 rounded-lg transition-all font-medium"
                      >
                        {option.name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mobile Contact Section */}
              <div className="pt-4 mt-3 border-t border-blue-100 space-y-3">
                <a
                  href="tel:9043405419"
                  className="flex items-center space-x-3 text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 px-4 py-4 rounded-xl transition-all shadow-md"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Phone size={20} />
                  <span className="font-semibold">Call Now</span>
                </a>
                <a
                  href="mailto:info@gessedemn.com"
                  className="flex items-center space-x-3 text-blue-600 hover:text-blue-700 px-4 py-4 border-2 border-blue-200 hover:border-blue-300 rounded-xl hover:bg-blue-50 transition-all"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Mail size={20} />
                  <span className="font-semibold">Mail Us</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;