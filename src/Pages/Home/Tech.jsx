import React from 'react';

// Import all logos at the top
import htmlLogo from '../../assets/tech_logo/HTML5_logo.png';
import cssLogo from '../../assets/tech_logo/CSS3_logo.png';
import jsLogo from '../../assets/tech_logo/js.jpg';
import reactLogo from '../../assets/tech_logo/react_logo.png';
import mongodbLogo from '../../assets/tech_logo/mongodb_logo.png';
import adobeLogo from '../../assets/tech_logo/adobe.png';
import nodejsLogo from '../../assets/tech_logo/node_logo.png';
import angularLogo from '../../assets/tech_logo/angular.png';
import davinciLogo from '../../assets/tech_logo/divercini.jpg';
import pythonLogo from '../../assets/tech_logo/python_logo.png';
import javaLogo from '../../assets/tech_logo/java.png';
import firebaseLogo from '../../assets/tech_logo/firebase.png';
import awsLogo from '../../assets/tech_logo/aws.png';
import canvaLogo from '../../assets/tech_logo/canva.png';
import figmaLogo from '../../assets/tech_logo/figma.png';

const Tech = () => {
  const technologies = [
    { name: 'HTML', logo: htmlLogo },
    { name: 'CSS', logo: cssLogo },
    { name: 'JavaScript', logo: jsLogo },
    { name: 'React', logo: reactLogo },
    { name: 'MongoDB', logo: mongodbLogo },
    { name: 'Adobe', logo: adobeLogo },
    { name: 'Node.js', logo: nodejsLogo },
    { name: 'Angular', logo: angularLogo },
    { name: 'DaVinci Resolve', logo: davinciLogo },
    { name: 'Python', logo: pythonLogo },
    { name: 'Java', logo: javaLogo },
    { name: 'Firebase', logo: firebaseLogo },
    { name: 'AWS', logo: awsLogo },
    { name: 'Canva', logo: canvaLogo },
    { name: 'Figma', logo: figmaLogo },
  ];

  return (
    <div className="bg-gradient-to-b from-white via-blue-50 to-white">
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-[#1b4c87] mb-4">
              Technologies We Use
            </h1>
            <p className="text-lg text-gray-600">
              Explore our development & design stack.
            </p>
          </div>

          {/* Technologies Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-300 cursor-pointer hover:-translate-y-2"
              >
                <div className="flex flex-col items-center justify-center h-full">
                  {/* Logo */}
                  <div className="w-20 h-20 mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <img 
                      src={tech.logo} 
                      alt={tech.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  
                  {/* Technology name */}
                  <h3 className="text-sm font-semibold text-gray-800 text-center">
                    {tech.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
};

export default Tech;