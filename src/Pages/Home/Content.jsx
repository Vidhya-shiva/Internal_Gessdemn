import React from 'react';
import { CheckCircle, Lightbulb, Users, Shield, Trophy, Star, Award, BadgeCheck } from 'lucide-react';

const Content = () => {
  const whyChooseUs = [
    {
      icon: CheckCircle,
      title: "Trusted Expertise",
      description: "Years of industry experience and proven results.",
      color: "text-[#1b4c87]",
      bgColor: "bg-blue-50"
    },
    {
      icon: Lightbulb,
      title: "Innovative Approach",
      description: "Creative and effective solutions for modern problems.",
      color: "text-[#1b4c87]",
      bgColor: "bg-indigo-50"
    },
    {
      icon: Users,
      title: "Client-Centric",
      description: "Your goals are our mission — always.",
      color: "text-[#1b4c87]",
      bgColor: "bg-blue-50"
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "Security-first mindset for peace of mind.",
      color: "text-[#1b4c87]",
      bgColor: "bg-cyan-50"
    }
  ];

  const achievements = [
    {
      icon: Trophy,
      title: "Top Performer",
      description: "Recognized as a leading service provider in 2024.",
      color: "text-amber-500",
      bgColor: "bg-amber-50"
    },
    {
      icon: Star,
      title: "Customer Choice",
      description: "Voted favorite by over 10,000 happy clients.",
      color: "text-blue-500",
      bgColor: "bg-blue-50"
    },
    {
      icon: Award,
      title: "Excellence Award",
      description: "Awarded for consistent quality and innovation.",
      color: "text-rose-500",
      bgColor: "bg-rose-50"
    },
    {
      icon: BadgeCheck,
      title: "Trusted Partner",
      description: "Certified and secured by industry standards.",
      color: "text-emerald-500",
      bgColor: "bg-emerald-50"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Why Choose Us Section */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fadeIn">
            <h2 className="text-5xl font-bold text-[#1b4c87] mb-4">
              Why Choose Us
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're not just good — we're purpose-driven, efficient, and built to deliver real value.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`${item.bgColor} w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-8 h-8 ${item.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Divider with decorative element */}
      {/* <div className="flex justify-center py-8">
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></div>
      </div> */}

      {/* Our Achievements Section */}
      <section className="py-4 px-4 bg-gradient-to-br from-white to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-[#1b4c87] mb-4">
              Our Achievements
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Proud milestones that reflect our journey and your trust.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <div
                  key={index}
                  className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 relative overflow-hidden"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className={`${achievement.bgColor} w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 relative z-10`}>
                    <Icon className={`w-8 h-8 ${achievement.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 relative z-10">
                    {achievement.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed relative z-10">
                    {achievement.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Content;