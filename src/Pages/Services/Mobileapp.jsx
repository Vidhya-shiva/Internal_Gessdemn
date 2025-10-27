import React, { useState, useEffect } from 'react';
import { ArrowLeft, Smartphone, Tablet, Zap, Users, Lock, RefreshCw, Globe, Star, Layers, Code, BarChart, Apple } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import heroImage from '../../assets/SeviceImages/mobile_img.png'; // Import your hero image

export default function MobileAppDevelopment() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeService, setActiveService] = useState(null);

  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/company/contactus");
  };

  const handlefunction = () => {
    navigate("/company/aboutus");
  };

  const handleBackClick = () => {
    window.history.back();
  };

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const services = [
    {
      icon: <Smartphone className="w-12 h-12 text-[#1b4c87]" />,
      title: "Native App Development",
      description: "Build high-performance native apps for iOS and Android with platform-specific features and optimal user experience."
    },
    {
      icon: <Layers className="w-12 h-12 text-[#1b4c87]" />,
      title: "Cross-Platform Development",
      description: "Develop once, deploy everywhere with React Native and Flutter for faster time-to-market and cost efficiency."
    },
    {
      icon: <Users className="w-12 h-12 text-[#1b4c87]" />,
      title: "UI/UX Design",
      description: "Create intuitive and engaging user interfaces that delight users and drive engagement across all devices."
    },
    {
      icon: <RefreshCw className="w-12 h-12 text-[#1b4c87]" />,
      title: "App Modernization",
      description: "Upgrade legacy mobile apps with modern features, improved performance, and enhanced security."
    },
    {
      icon: <Lock className="w-12 h-12 text-[#1b4c87]" />,
      title: "Security & Testing",
      description: "Comprehensive testing and security measures to ensure your app is reliable, secure, and bug-free."
    },
    {
      icon: <BarChart className="w-12 h-12 text-[#1b4c87]" />,
      title: "App Analytics",
      description: "Integrate powerful analytics to track user behavior, performance metrics, and business KPIs."
    }
  ];

  const appTypes = [
    {
      type: "E-commerce Apps",
      desc: "Feature-rich shopping apps with secure payments, product catalogs, and personalized recommendations",
      features: ["Shopping Cart", "Payment Gateway", "Push Notifications", "Order Tracking"],
      color: "bg-[#1b4c87]"
    },
    {
      type: "Social Media Apps",
      desc: "Engaging social platforms with real-time messaging, content sharing, and community features",
      features: ["Real-time Chat", "Media Sharing", "User Profiles", "Feed Algorithm"],
      color: "bg-[#1b4c87]"
    },
    {
      type: "On-Demand Apps",
      desc: "Service marketplace apps connecting users with providers in real-time with GPS tracking",
      features: ["GPS Tracking", "Booking System", "Rating & Reviews", "In-app Payments"],
      color: "bg-[#1b4c87]"
    },
    {
      type: "Healthcare Apps",
      desc: "HIPAA-compliant health and wellness apps for telemedicine, fitness tracking, and patient care",
      features: ["Video Consultation", "Health Records", "Appointment Booking", "Medication Reminders"],
      color: "bg-[#1b4c87]"
    }
  ];

  const technologies = [
    { name: "React Native", icon: "⚛️" },
    { name: "Flutter", icon: "🦋" },
    { name: "Kotlin", icon: "📱" },
    { name: "Firebase", icon: "🔥" },
    { name: "Redux", icon: "🔄" },
    { name: "MongoDB", icon: "🍃" },
    { name: "AWS", icon: "☁️" },
  ];

  const platforms = [
    { name: "iOS", desc: "iPhone & iPad", icon: <Apple className="w-16 h-16" />, color: "from-[#1b4c87] to-[#2a5f9e]" },
    { name: "Android", desc: "Phones & Tablets", icon: <Smartphone className="w-16 h-16" />, color: "from-[#1b4c87] to-[#2a5f9e]" },
    { name: "Cross-Platform", desc: "iOS & Android", icon: <RefreshCw className="w-16 h-16" />, color: "from-[#1b4c87] to-[#2a5f9e]" }
  ];

  const process = [
    { num: "01", title: "Ideation", desc: "Define app concept and target audience" },
    { num: "02", title: "Design", desc: "Create wireframes and UI/UX mockups" },
    { num: "03", title: "Development", desc: "Build features with agile methodology" },
    { num: "04", title: "Testing", desc: "QA testing across devices and OS" },
    { num: "05", title: "Launch", desc: "Deploy to App Store and Play Store" },
    { num: "06", title: "Support", desc: "Ongoing updates and maintenance" }
  ];

  const features = [
    { title: "Push Notifications", icon: "🔔" },
    { title: "Offline Mode", icon: "📴" },
    { title: "Biometric Auth", icon: "🔐" },
    { title: "Cloud Sync", icon: "☁️" },
    { title: "AR/VR Support", icon: "🥽" },
    { title: "Payment Integration", icon: "💰" },
    { title: "Social Login", icon: "👤" },
    { title: "Maps & Location", icon: "🗺️" }
  ];

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Hero Section with Background Image */}
      <section
        className="relative pt-20 pb-24 px-4 sm:px-6 text-white overflow-hidden"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1b4c87]/70 via-[#1b4c87]/65 to-[#2a5f9e]/70"></div>

        {/* Back Button - Fixed at top left */}
        <div className="absolute top-6 left-6 z-20">
          <button
            onClick={handleBackClick}
            className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg hover:bg-white/20 transition-all duration-300"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="hidden sm:inline">Back to Services</span>
          </button>
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-white/5 rounded-full -top-48 -left-48 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-white/5 rounded-full -bottom-48 -right-48 animate-pulse delay-1000"></div>
        </div>

        {/* Content */}
        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Mobile App Development Excellence
          </h1>
          <p className={`text-lg sm:text-xl mb-8 text-gray-100 max-w-3xl mx-auto transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Transform your vision into powerful mobile applications that engage users and drive business growth
          </p>
          <button
            onClick={() => navigate("/company/contactus", { state: { preSelectedService: "Mobile Development" } })}
            className={`bg-white text-[#1b4c87] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} delay-400`}
          >
            Build Your App
          </button>
        </div>
      </section>

      {/* Platforms Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-[#1b4c87]">Platforms We Support</h2>
          <p className="text-center text-gray-600 mb-12 sm:mb-16 text-base sm:text-lg">Native and cross-platform solutions for all devices</p>

          <div className="grid sm:grid-cols-3 gap-6 sm:gap-8">
            {platforms.map((platform, index) => (
              <div
                key={index}
                className={`bg-gradient-to-br ${platform.color} text-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 cursor-pointer text-center`}
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.2}s both`
                }}
              >
                <div className="text-6xl mb-4">{platform.icon}</div>
                <h3 className="text-2xl font-bold mb-2">{platform.name}</h3>
                <p className="text-gray-200">{platform.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section - Enhanced Cards */}
      <section id="services" className="py-16 sm:py-20 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-[#1b4c87] animate-fade-in">
            Mobile App Development Services
          </h2>
          <p className="text-center text-gray-600 mb-12 sm:mb-16 text-base sm:text-lg">End-to-end mobile solutions for your business needs</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                onMouseEnter={() => setActiveService(index)}
                onMouseLeave={() => setActiveService(null)}
                className={`group relative bg-white p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer border-2 border-transparent hover:border-gray-200 ${activeService === index ? 'scale-105 -translate-y-2' : ''
                  }`}
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                }}
              >
                {/* Icon with Background */}
                <div className={`relative w-16 h-16 sm:w-20 sm:h-20 mb-6 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                  {service.icon}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold mb-3 text-gray-800 group-hover:text-[#1b4c87] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{service.description}</p>

                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-gray-100 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* App Types Section - Creative & Minimal */}
      <section id="types" className="py-16 sm:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-[#1b4c87]">Types of Apps We Build</h2>
          <p className="text-center text-gray-600 mb-12 sm:mb-16 text-base sm:text-lg">From e-commerce to healthcare, we build apps for every industry</p>

          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
            {appTypes.map((item, index) => (
              <div
                key={index}
                className={`group relative ${item.color} p-6 sm:p-8 rounded-3xl hover:shadow-2xl transition-all duration-500 hover:scale-105 cursor-pointer overflow-hidden`}
                style={{
                  animation: `fadeInScale 0.8s ease-out ${index * 0.15}s both`
                }}
              >
                {/* Animated Background Pattern */}
                <div className="absolute top-0 right-0 text-8xl sm:text-9xl opacity-10 group-hover:opacity-20 transition-opacity duration-500 group-hover:scale-110 transform">
                  {item.icon}
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-4xl sm:text-5xl">{item.icon}</span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-white transition-colors duration-300">
                      {item.type}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base text-gray-200 mb-6 leading-relaxed">{item.desc}</p>

                  <div className="flex flex-wrap gap-2">
                    {item.features.map((feature, i) => (
                      <span
                        key={i}
                        className="bg-white/70 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs sm:text-sm text-gray-800 font-medium border border-gray-300 hover:border-gray-400 transition-all duration-300 hover:scale-105"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Decorative Corner Circle */}
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/30 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section - Horizontal Scrolling with Icons */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-[#1b4c87]">Technologies We Use</h2>
          <p className="text-center text-gray-600 mb-12 text-base sm:text-lg">Latest frameworks and tools for mobile app development</p>

          {/* Scrolling Container */}
          <div className="relative overflow-hidden">
            {/* Gradient Overlays */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10"></div>
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10"></div>

            {/* Scrolling Track - Double for seamless loop */}
            <div className="flex animate-scroll">
              {[...technologies, ...technologies].map((tech, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 mx-4 bg-gray-50 px-6 sm:px-8 py-4 sm:py-6 rounded-xl shadow-md hover:shadow-xl hover:scale-110 transition-all duration-300 group cursor-pointer min-w-[140px] sm:min-w-[160px]"
                >
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-3xl sm:text-4xl group-hover:scale-125 transition-transform duration-300">
                      {tech.icon}
                    </span>
                    <span className="text-sm sm:text-base text-[#1b4c87] font-semibold whitespace-nowrap">
                      {tech.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-16 sm:py-20 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-[#1b4c87]">Our Development Process</h2>
          <p className="text-center text-gray-600 mb-12 sm:mb-16 text-base sm:text-lg">From concept to app store launch in 6 steps</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {process.map((item, index) => (
              <div
                key={index}
                className="text-center group hover:scale-105 transition-transform duration-300"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                }}
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 bg-gradient-to-br from-[#1b4c87] to-[#2a5f9e] text-white rounded-full flex items-center justify-center text-xl sm:text-2xl font-bold group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg">
                  {item.num}
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-2 text-gray-800">{item.title}</h3>
                <p className="text-sm sm:text-base text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-12 sm:py-16 px-4 sm:px-6 bg-gradient-to-br from-[#1b4c87] to-[#2a5f9e] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 sm:mb-6">Ready to Launch Your App?</h2>
          <p className="text-lg sm:text-xl mb-6 sm:mb-8 text-gray-100">Let's turn your app idea into reality and reach millions of users</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handlefunction}
              className="bg-white text-[#1b4c87] px-8 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg">
              Know More
            </button>
            <button
              onClick={() => navigate("/company/contactus", { state: { preSelectedService: "Mobile Development" } })}
              className="border-2 border-white text-white px-8 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg hover:bg-white hover:text-[#1b4c87] transition-all duration-300 hover:scale-105"
            >
              Get Started
            </button>
          </div>
        </div>
      </section>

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

        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-scroll {
          animation: scroll 30s linear infinite;
        }

        .animate-scroll:hover {
          animation-play-state: paused;
        }
        
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }

        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </div>
  );
}