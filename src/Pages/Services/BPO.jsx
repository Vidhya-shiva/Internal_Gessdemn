import React, { useState, useEffect } from 'react';
import { ArrowLeft, TrendingUp, Headphones, Phone, MessageSquare, Users, Clock, Globe, Shield, Award, BarChart3, Target, Zap, CheckCircle, Star, ThumbsUp, DollarSign, TrendingDown } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import heroImage from '../../assets/SeviceImages/BPO.jpg'; // Import your hero image

export default function BPOServices() {
    const [isVisible, setIsVisible] = useState(false);
    const [activeService, setActiveService] = useState(null);

    const navigate = useNavigate();

    const handleClick = () => {
        navigate("/company/portfolio");
    };


    const handleBackClick = () => {
        window.history.back();
    };

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const services = [
        {
            icon: <Headphones className="w-12 h-12 text-[#1b4c87]" />,
            title: "Customer Support",
            description: "24/7 multilingual customer support services to enhance customer satisfaction and loyalty."
        },
        {
            icon: <Phone className="w-12 h-12 text-[#1b4c87]" />,
            title: "Call Center Services",
            description: "Inbound and outbound call center solutions with advanced technology and skilled agents."
        },
        {
            icon: <MessageSquare className="w-12 h-12 text-[#1b4c87]" />,
            title: "Chat Support",
            description: "Real-time chat support across multiple platforms to engage customers instantly."
        },
        {
            icon: <Users className="w-12 h-12 text-[#1b4c87]" />,
            title: "Back Office Operations",
            description: "Streamline your back-office processes with our efficient data entry and management services."
        },
        {
            icon: <BarChart3 className="w-12 h-12 text-[#1b4c87]" />,
            title: "Data Analytics",
            description: "Transform your business data into actionable insights for better decision-making."
        },
        {
            icon: <Target className="w-12 h-12 text-[#1b4c87]" />,
            title: "Lead Generation",
            description: "Quality lead generation services to fuel your sales pipeline and drive growth."
        }
    ];

    const bpoTypes = [
        {
            type: "Voice BPO Services",
            desc: "Comprehensive voice-based customer interaction services with multilingual support and 24/7 availability",
            features: ["Inbound Support", "Outbound Sales", "Technical Helpdesk", "Telemarketing"],
            color: "bg-[#1b4c87]"
        },
        {
            type: "Non-Voice BPO Services",
            desc: "Digital customer engagement through chat, email, and social media with quick response times",
            features: ["Email Support", "Chat Services", "Social Media Management", "Content Moderation"],
            color: "bg-[#1b4c87]"
        },
        {
            type: "Back Office Solutions",
            desc: "End-to-end back office support services to optimize your operational efficiency",
            features: ["Data Entry", "Document Processing", "Database Management", "Quality Assurance"],
            color: "bg-[#1b4c87]"
        },
        {
            type: "Specialized BPO",
            desc: "Industry-specific BPO solutions tailored to your unique business requirements",
            features: ["Finance & Accounting", "HR Services", "IT Support", "Healthcare BPO"],
            color: "bg-[#1b4c87]"
        }
    ];

    const platforms = [
        { name: "Call Centers", desc: "Advanced telephony systems", icon: <Phone className="w-16 h-16" />, color: "from-[#1b4c87] to-[#2a5f9e]" },
        { name: "CRM Integration", desc: "Salesforce, Zendesk, HubSpot", icon: <Users className="w-16 h-16" />, color: "from-[#1b4c87] to-[#2a5f9e]" },
        { name: "Communication", desc: "Omnichannel Support", icon: <MessageSquare className="w-16 h-16" />, color: "from-[#1b4c87] to-[#2a5f9e]" }
    ];

    const tools = [
        { name: "Zendesk", icon: "💬" },
        { name: "Freshdesk", icon: "🎧" },
        { name: "Intercom", icon: "💭" },
        { name: "Five9", icon: "📞" },
        { name: "Avaya", icon: "📱" },
        { name: "Microsoft Teams", icon: "👥" },

        { name: "Zoho", icon: "📊" }
    ];

    const metrics = [
        { value: "99.5%", label: "Uptime Guarantee", icon: <Clock className="w-8 h-8" /> },
        { value: "50K+", label: "Calls Handled Daily", icon: <Phone className="w-8 h-8" /> },
        { value: "98%", label: "Customer Satisfaction", icon: <Star className="w-8 h-8" /> },
        { value: "40%", label: "Cost Reduction", icon: <TrendingDown className="w-8 h-8" /> }
    ];

    const process = [
        { num: "01", title: "Assessment", desc: "Analyze your business needs and requirements" },
        { num: "02", title: "Planning", desc: "Design customized BPO solution strategy" },
        { num: "03", title: "Setup", desc: "Deploy infrastructure and train teams" },
        { num: "04", title: "Integration", desc: "Integrate with your existing systems" },
        { num: "05", title: "Monitoring", desc: "Track performance and quality metrics" },
        { num: "06", title: "Optimization", desc: "Continuous improvement and scaling" }
    ];

    const benefits = [
        { title: "Cost Savings", icon: <DollarSign className="w-8 h-8 sm:w-10 sm:h-10" /> },
        { title: "24/7 Availability", icon: <Clock className="w-8 h-8 sm:w-10 sm:h-10" /> },
        { title: "Scalability", icon: <TrendingUp className="w-8 h-8 sm:w-10 sm:h-10" /> },
        { title: "Quality Service", icon: <Award className="w-8 h-8 sm:w-10 sm:h-10" /> },
        { title: "Global Reach", icon: <Globe className="w-8 h-8 sm:w-10 sm:h-10" /> },
        { title: "Data Security", icon: <Shield className="w-8 h-8 sm:w-10 sm:h-10" /> },
        { title: "Quick Turnaround", icon: <Zap className="w-8 h-8 sm:w-10 sm:h-10" /> },
        { title: "Expert Teams", icon: <Users className="w-8 h-8 sm:w-10 sm:h-10" /> }
    ];

    //   const industries = [
    //     { name: "E-commerce", icon: "🛒" },
    //     { name: "Healthcare", icon: "🏥" },
    //     { name: "Banking", icon: "🏦" },
    //     { name: "Insurance", icon: "🛡️" },
    //     { name: "Telecom", icon: "📡" },
    //     { name: "Retail", icon: "🏪" },
    //     { name: "Technology", icon: "💻" },
    //     { name: "Travel", icon: "✈️" }
    //   ];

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
                        BPO Services That Transform Your Business
                    </h1>
                    <p className={`text-lg sm:text-xl mb-8 text-gray-100 max-w-3xl mx-auto transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        Scale your operations with world-class Business Process Outsourcing solutions
                    </p>
                    <button
                        onClick={() => navigate("/company/contactus", { state: { preSelectedService: "BPO" } })}
                        className={`bg-white text-[#1b4c87] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} delay-400`}
                    >
                        Get Started Today
                    </button>
                </div>
            </section>

            {/* Metrics Section */}
            {/* <section className="py-16 sm:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {metrics.map((metric, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 p-6 sm:p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-500 hover:scale-105 text-center"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                }}
              >
                <div className="text-[#1b4c87] mb-3 flex justify-center">
                  {metric.icon}
                </div>
                <div className="text-3xl sm:text-4xl font-bold text-[#1b4c87] mb-2">{metric.value}</div>
                <div className="text-sm sm:text-base text-gray-600 font-medium">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

            {/* Platforms Section */}
            <section className="py-16 sm:py-20 px-4 sm:px-6 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-[#1b4c87]">Our Technology Stack</h2>
                    <p className="text-center text-gray-600 mb-12 sm:mb-16 text-base sm:text-lg">Powered by industry-leading platforms and tools</p>

                    <div className="grid sm:grid-cols-3 gap-6 sm:gap-8">
                        {platforms.map((platform, index) => (
                            <div
                                key={index}
                                className={`bg-gradient-to-br ${platform.color} text-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 cursor-pointer text-center`}
                                style={{
                                    animation: `fadeInUp 0.6s ease-out ${index * 0.2}s both`
                                }}
                            >
                                <div className="flex justify-center mb-4">{platform.icon}</div>
                                <h3 className="text-2xl font-bold mb-2">{platform.name}</h3>
                                <p className="text-gray-200">{platform.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Section - Enhanced Cards */}
            <section id="services" className="py-16 sm:py-20 px-4 sm:px-6 bg-white">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-[#1b4c87] animate-fade-in">
                        Comprehensive BPO Services
                    </h2>
                    <p className="text-center text-gray-600 mb-12 sm:mb-16 text-base sm:text-lg">End-to-end outsourcing solutions for your business</p>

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

            {/* BPO Types Section */}
            <section id="types" className="py-16 sm:py-20 px-4 sm:px-6 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-[#1b4c87]">BPO Solutions We Offer</h2>
                    <p className="text-center text-gray-600 mb-12 sm:mb-16 text-base sm:text-lg">Tailored outsourcing solutions for every business need</p>

                    <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
                        {bpoTypes.map((item, index) => (
                            <div
                                key={index}
                                className={`group relative ${item.color} p-6 sm:p-8 rounded-3xl hover:shadow-2xl transition-all duration-500 hover:scale-105 cursor-pointer overflow-hidden`}
                                style={{
                                    animation: `fadeInScale 0.8s ease-out ${index * 0.15}s both`
                                }}
                            >
                                {/* Content */}
                                <div className="relative z-10">
                                    <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4 transition-colors duration-300">
                                        {item.type}
                                    </h3>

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

            {/* Benefits Section */}
            {/* <section className="py-16 sm:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-[#1b4c87]">Why Choose Our BPO Services</h2>
          <p className="text-center text-gray-600 mb-12 sm:mb-16 text-base sm:text-lg">Benefits that drive operational excellence</p>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-gray-50 p-4 sm:p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer text-center border-2 border-transparent hover:border-[#1b4c87]"
                style={{
                  animation: `fadeInUp 0.5s ease-out ${index * 0.05}s both`
                }}
              >
                <div className="text-[#1b4c87] mb-3 flex justify-center">{benefit.icon}</div>
                <h3 className="text-sm sm:text-base font-semibold text-gray-800">{benefit.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section> */}

            {/* Industries Section */}
            {/* <section className="py-16 sm:py-20 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-[#1b4c87]">Industries We Serve</h2>
          <p className="text-center text-gray-600 mb-12 text-base sm:text-lg">Specialized BPO solutions across multiple sectors</p>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer text-center border-2 border-transparent hover:border-[#1b4c87]"
                style={{
                  animation: `fadeInUp 0.5s ease-out ${index * 0.05}s both`
                }}
              >
                <div className="text-4xl mb-3">{industry.icon}</div>
                <h3 className="text-sm sm:text-base font-semibold text-gray-800">{industry.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section> */}

            {/* Tools Section - Horizontal Scrolling */}
            <section className="py-16 sm:py-20 px-4 sm:px-6 bg-white">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-[#1b4c87]">Tools & Platforms We Use</h2>
                    <p className="text-center text-gray-600 mb-12 text-base sm:text-lg">Industry-leading software for optimal performance</p>

                    {/* Scrolling Container */}
                    <div className="relative overflow-hidden">
                        {/* Gradient Overlays */}
                        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10"></div>
                        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10"></div>

                        {/* Scrolling Track - Double for seamless loop */}
                        <div className="flex animate-scroll">
                            {[...tools, ...tools].map((tool, index) => (
                                <div
                                    key={index}
                                    className="flex-shrink-0 mx-4 bg-gray-50 px-6 sm:px-8 py-4 sm:py-6 rounded-xl shadow-md hover:shadow-xl hover:scale-110 transition-all duration-300 group cursor-pointer min-w-[140px] sm:min-w-[160px]"
                                >
                                    <div className="flex flex-col items-center gap-2">
                                        <span className="text-3xl sm:text-4xl group-hover:scale-125 transition-transform duration-300">
                                            {tool.icon}
                                        </span>
                                        <span className="text-sm sm:text-base text-[#1b4c87] font-semibold whitespace-nowrap">
                                            {tool.name}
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
                    <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-[#1b4c87]">Our Implementation Process</h2>
                    <p className="text-center text-gray-600 mb-12 sm:mb-16 text-base sm:text-lg">Seamless onboarding and continuous optimization</p>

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
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4 sm:mb-6">Ready to Transform Your Operations?</h2>
                    <p className="text-lg sm:text-xl mb-6 sm:mb-8 text-gray-100">Let's discuss how our BPO services can help your business grow</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={handleClick}
                            className="bg-white text-[#1b4c87] px-8 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg">
                            Portfolio
                        </button>
                        <button
                            onClick={() => navigate("/company/contactus", { state: { preSelectedService: "BPO" } })}
                            className="border-2 border-white text-white px-8 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg hover:bg-white hover:text-[#1b4c87] transition-all duration-300 hover:scale-105"
                        >
                            Request a Quote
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