import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from 'lucide-react';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const videoRefs = useRef([]);

  const slides = [
    {
      video: '/videos/digital_marketing.mp4',
      title: 'Digital Marketing',
      description: 'Elevate your brand with data-driven strategies and creative campaigns. We help businesses grow their online presence and reach their target audience effectively.',
      buttonText: 'Explore',
      link: '/services/digital-marketing'
    },
    {
      video: '/videos/web_devlopment.mp4',
      title: 'Web Development',
      description: 'Build stunning, responsive websites that deliver exceptional user experiences. From concept to deployment, we create web solutions that drive results.',
      buttonText: 'Explore',
      link: '/services/web-development'
    },
    {
      video: '/videos/softwardevelopment.mp4',
      title: 'Software Development',
      description: 'Custom software solutions tailored to your business needs. We transform your ideas into powerful, scalable applications that streamline operations.',
      buttonText: 'Explore',
      link: '/services/software-development'
    },
    {
      video: '/videos/mobile_app.mp4',
      title: 'Mobile App Development',
      description: 'Innovative mobile applications for iOS and Android platforms. Engage your customers with intuitive, feature-rich apps that stand out in the market.',
      buttonText: 'Explore',
      link: '/services/mobile-app-development'
    }
  ];

  useEffect(() => {
    // Play current video
    if (videoRefs.current[currentSlide]) {
      const playPromise = videoRefs.current[currentSlide].play();
      if (playPromise !== undefined) {
        playPromise.catch(err => {
          console.log('Video autoplay prevented:', err);
        });
      }
    }

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [currentSlide]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handleButtonClick = (link) => {
    // For demonstration - replace with your routing logic
    window.location.href = link;
    // Or if using React Router: navigate(link);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* Video Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
        >
          {/* Video Background */}
          <video
            ref={el => videoRefs.current[index] = el}
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onError={(e) => console.error('Video error:', slide.video, e)}
          >
            <source src={slide.video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Dark Overlay - Stronger for better readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>

          {/* Content Overlay - Centered with Company Name */}
          <div className="absolute inset-0 flex items-center justify-center z-10 px-4 sm:px-6 md:px-8">
            <div className="text-center max-w-xs sm:max-w-md md:max-w-3xl lg:max-w-4xl w-full">
              {/* Company Name - Centered Above Content */}
              <div className="mb-4 sm:mb-6 md:mb-8">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-white tracking-wider drop-shadow-[2px_2px_4px_black]">
                  Gessdemn Global Services
                </h1>
                <div className="w-16 sm:w-20 md:w-24 h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent mx-auto mt-3 sm:mt-4"></div>
              </div>

              {/* Service Title */}
              <h2 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-semibold text-white mb-2 sm:mb-3 md:mb-4 drop-shadow-xl leading-snug">
                {slide.title}
              </h2>


              {/* Description */}
              <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-200 leading-relaxed drop-shadow-lg max-w-2xl mx-auto mb-6 sm:mb-8">
                {slide.description}
              </p>

              {/* Ultra Creative CTA Button with 3D Effect - White/Blue Theme */}
              <button
                onClick={() => handleButtonClick(slide.link)}
                className="group relative inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm sm:text-base font-medium tracking-wide overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/30 animate-fade-in cursor-pointer"
              >
                {/* Outer gradient border */}
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 opacity-80 group-hover:opacity-100 transition-opacity duration-500"></span>

                {/* Inner background */}
                <span className="absolute inset-[1px] rounded-full bg-blue-950/30 backdrop-blur-md group-hover:bg-blue-600/90 transition-all duration-500"></span>

                {/* Animated shimmer line */}
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/40 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-[1.5s] ease-out"></span>

                {/* Button Text + Icon */}
                <span className="relative z-10 text-blue-100 group-hover:text-white flex items-center gap-2 transition-colors duration-300">
                  {slide.buttonText}
                  {/* <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300 cursor-pointer" /> */}
                </span>
              </button>



              {/* Floating hint text */}
              {/* <p className="mt-4 text-xs sm:text-sm text-white/60 transition-colors duration-300">
                ✨ Hover to experience the magic
              </p> */}
            </div>
          </div>
        </div>
      ))}

      {/* Sleek Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-gradient-to-r from-blue-600/30 to-transparent hover:from-blue-600/50 text-white h-32 sm:h-40 md:h-48 px-3 sm:px-4 md:px-6 transition-all duration-300 group"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 group-hover:scale-110 transition-transform drop-shadow-lg" />
      </button>

      <button
        onClick={goToNext}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-gradient-to-l from-blue-600/30 to-transparent hover:from-blue-600/50 text-white h-32 sm:h-40 md:h-48 px-3 sm:px-4 md:px-6 transition-all duration-300 group"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 group-hover:scale-110 transition-transform drop-shadow-lg" />
      </button>

      {/* Dot Indicators - Professional Style */}
      <div className="absolute bottom-6 sm:bottom-8 md:bottom-10 left-1/2 -translate-x-1/2 z-20 flex space-x-2 sm:space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 sm:h-2.5 rounded-full transition-all duration-300 touch-manipulation ${index === currentSlide
              ? 'bg-blue-500 w-8 sm:w-10 shadow-lg shadow-blue-500/50'
              : 'bg-white/40 hover:bg-white/60 w-2 sm:w-2.5'
              }`}
            aria-label={`Go to slide ${index + 1}`}
          ></button>
        ))}
      </div>

      {/* Progress Bar - Blue Theme */}
      {/* <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 z-20">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-300 shadow-lg shadow-blue-500/50"
          style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
        ></div>
      </div> */}
    </div>
  );
};

export default Hero;