import React, { useState, useEffect } from 'react';
import img1 from '../assets/software_devlopment.jpg';
import img2 from '../assets/mobile_app.jpg';
import img3 from '../assets/web_development.jpg';
import img4 from '../assets/digital_marketing.jpg';
import img5 from '../assets/BPO.jpg'
import { useNavigate } from "react-router-dom";

const ServicesPage = () => {
  const [visibleSections, setVisibleSections] = useState([]);
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/company/contactus");
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => [...prev, entry.target.dataset.index]);
          }
        });
      },
      { threshold: 0.2 }
    );

    document.querySelectorAll('[data-index]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      id: 1,
      image: img1,
      title: 'Software Development',
      route: '/services/software-development',
      description: 'Custom enterprise software solutions tailored to your business needs. We build scalable, secure applications using modern technologies.',
      features: ['Custom Solutions', 'Scalable Architecture', 'Cloud Integration', 'API Development']
    },
    {
      id: 2,
      image: img2,
      title: 'Mobile App Development',
      route: '/services/mobile-app-development',
      description: 'High-performance mobile applications for iOS and Android. Native and cross-platform solutions that deliver exceptional user experiences.',
      features: ['iOS & Android', 'React Native', 'Flutter', 'App Store Optimization']
    },
    {
      id: 3,
      image: img3,
      title: 'Website Development',
      route: '/services/web-development',
      description: 'Modern, responsive websites designed to convert visitors into customers. SEO-optimized and built for performance.',
      features: ['Responsive Design', 'E-commerce', 'CMS Integration', 'Performance Optimized']
    },
    {
      id: 4,
      image: img4,
      title: 'SEO & Digital Marketing',
      route: '/services/digital-marketing',
      description: 'Data-driven marketing strategies that increase visibility and drive qualified traffic. Comprehensive solutions for growth.',
      features: ['Search Engine Optimization', 'PPC Campaigns', 'Content Marketing', 'Social Media']
    },
    {
      id: 5,
      image: img5,
      title: 'BPO Services',
      route: '/services/bpo-services',
      description: 'Streamline your operations with our comprehensive business process outsourcing. Focus on your core business.',
      features: ['Customer Support', 'Back Office', 'Technical Support', '24/7 Service']
    }
  ];

  return (
    <div className="bg-white">

      {/* Hero */}
      <div className="relative border-b border-gray-200 py-32 lg:py-40 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-white"></div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div
            className="inline-block text-sm text-[#1b4c87] font-semibold mb-6 px-4 py-2 bg-blue-50 rounded-full uppercase tracking-wide"
            style={{
              animation: 'fadeInUp 0.6s ease-out'
            }}
          >
            OUR SERVICES
          </div>
          <h1
            className="text-5xl lg:text-7xl xl:text-8xl font-bold text-gray-900 mb-8 leading-tight"
            style={{
              animation: 'fadeInUp 0.6s ease-out 0.2s both'
            }}
          >
            Solutions That Drive<br />
            <span className="text-[#1b4c87]">Business Growth</span>
          </h1>
          <p
            className="text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
            style={{
              animation: 'fadeInUp 0.6s ease-out 0.4s both'
            }}
          >
            Transform your business with our comprehensive technology solutions
          </p>
        </div>
      </div>

      {/* Services */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="space-y-16">
          {services.map((service, index) => (
            <div
              key={service.id}
              data-index={index}
              className={`grid lg:grid-cols-2 gap-12 items-center transition-all duration-700 ${index % 2 === 1 ? 'lg:grid-flow-dense' : ''
                } ${visibleSections.includes(String(index))
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-12'
                }`}
            >
              <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h2>
                <p className="text-gray-600 mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center text-gray-700"
                      style={{
                        animation: visibleSections.includes(String(index))
                          ? `slideInLeft 0.4s ease-out ${idx * 0.1}s both`
                          : 'none'
                      }}
                    >
                      <span className="w-1.5 h-1.5 bg-[#1b4c87] rounded-full mr-3"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => navigate(service.route)}
                  className="inline-flex items-center text-[#1b4c87] font-medium hover:text-blue-700 group"
                >
                  <span>Learn more</span>
                  <span className="ml-1 transform transition-transform group-hover:translate-x-1">→</span>
                </button>
              </div>
              <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                <div className="overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-80 object-cover bg-gray-100 transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      {/* <div className="bg-gray-50 border-t border-gray-200 py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div 
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center"
            data-index="stats"
          >
            {[
              { number: '500+', label: 'Projects Delivered' },
              { number: '98%', label: 'Client Satisfaction' },
              { number: '50+', label: 'Team Members' },
              { number: '10+', label: 'Years Experience' }
            ].map((stat, idx) => (
              <div 
                key={idx}
                style={{
                  animation: visibleSections.includes('stats')
                    ? `fadeInUp 0.5s ease-out ${idx * 0.1}s both`
                    : 'none'
                }}
              >
                <div className="text-4xl font-bold text-blue-600 mb-1">{stat.number}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div> */}

      {/* CTA */}
      <div className="py-20">
        <div
          className="max-w-4xl mx-auto px-6 lg:px-8 text-center"
          data-index="cta"
        >
          <h2
            className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
            style={{
              animation: visibleSections.includes('cta')
                ? 'fadeInUp 0.5s ease-out both'
                : 'none'
            }}
          >
            Ready to Transform Your Business?
          </h2>
          <p
            className="text-lg text-gray-600 mb-8"
            style={{
              animation: visibleSections.includes('cta')
                ? 'fadeInUp 0.5s ease-out 0.2s both'
                : 'none'
            }}
          >
            Let's discuss how our services can help you achieve your goals
          </p>
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            style={{
              animation: visibleSections.includes('cta')
                ? 'fadeInUp 0.5s ease-out 0.4s both'
                : 'none'
            }}
          >
            <button
              onClick={handleClick}
              className="bg-[#1b4c87] text-white px-8 py-3 font-medium hover:bg-blue-800 transition-colors"
            >
              Get Started
            </button>
            {/* <button className="border border-gray-300 text-gray-700 px-8 py-3 font-medium hover:bg-gray-50 transition-colors">
              View Portfolio
            </button> */}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
};

export default ServicesPage;