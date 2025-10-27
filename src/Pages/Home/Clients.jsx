import React from 'react';

// Import all client logos
import jkbLogo from '../../assets/clients/cctv-logo1.png';
import skdLogo from '../../assets/clients/sk_logo.png';
import saiLogo from '../../assets/clients/sree_logo.png';
import newgenLogo from '../../assets/clients/newgen_logo.png';
import gotaxiLogo from '../../assets/clients/gogo_logo-1.png';
import deepalakshmiLogo from '../../assets/clients/dl_logo.png';
import freshclicksLogo from '../../assets/clients/freshclick_logo.png';
import kasimsLogo from '../../assets/clients/kasim_logo-1.png';
import zocialLogo from '../../assets/clients/z_logo-1.png';
import fisklapLogo from '../../assets/clients/fisklap_logo.png';
import hiqLogo from '../../assets/clients/hiq_logo-1.png';
import ckmasalaLogo from '../../assets/clients/ckmasala_logo.png';
import amirthalayaLogo from '../../assets/clients/amirthalaya_logo.png';
import panelcraftLogo from '../../assets/clients/pannelcraft_logo.png';
import literaireLogo from '../../assets/clients/LMBH-logo-1.png';
import mariammanLogo from '../../assets/clients/srimariammancrackers-logo.png';
import ashthinksLogo from '../../assets/clients/ask-thing-logo.png';
import jackcruiseLogo from '../../assets/clients/jackcruise-logo.png';

const Clients = () => {
  const clients = [
    { logo: jkbLogo, url: 'https://www.jkbinfotech.com/', alt: 'JKB Infotech' },
    { logo: skdLogo, url: 'https://www.skdandc.com', alt: 'SKD and C' },
    { logo: saiLogo, url: 'https://www.shreesaihomecare.com', alt: 'Shree Sai Home Care' },
    { logo: newgenLogo, url: 'https://www.newgenformulation.com', alt: 'Newgen Formulation' },
    { logo: gotaxiLogo, url: 'https://www.gotaxi1.com', alt: 'Go Taxi' },
    { logo: deepalakshmiLogo, url: 'https://www.deepalakshmitraders.com', alt: 'Deepalakshmi Traders' },
    { logo: freshclicksLogo, url: 'https://www.thefreshclicks.com', alt: 'The Fresh Clicks' },
    { logo: kasimsLogo, url: 'https://www.kasimssarbath.com', alt: 'Kasims Sarbath' },
    { logo: zocialLogo, url: 'https://www.thezocial.in', alt: 'The Zocial' },
    { logo: fisklapLogo, url: 'https://www.fisklap.com', alt: 'Fisklap' },
    { logo: hiqLogo, url: 'https://www.hiqpanelindustries.com', alt: 'HiQ Panel Industries' },
    { logo: ckmasalaLogo, url: 'https://www.ckmasala.com', alt: 'CK Masala' },
    { logo: amirthalayaLogo, url: 'https://www.amirthalayaricemills.com', alt: 'Amirthalaya Rice Mills' },
    { logo: panelcraftLogo, url: 'https://www.panelcraftindia.com', alt: 'Panel Craft India' },
    { logo: literaireLogo, url: 'https://www.literairemilestone.com', alt: 'Literaire Milestone' },
    { logo: mariammanLogo, url: 'https://www.srimariammancrackers.com', alt: 'Sri Mariamman Crackers' },
    { logo: ashthinksLogo, url: 'https://www.ashthinks.com', alt: 'Ash Thinks' },
    { logo: jackcruiseLogo, url: 'https://www.jackcruise.in', alt: 'Jack Cruise' }
  ];

  // Create enough duplicates for smooth infinite scroll
  const duplicatedClients = [...clients, ...clients, ...clients];

  return (
    <section className="py-16 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 mb-12">
        <h2 className="text-4xl font-bold text-center text-[#1b4c87] mb-4">
          Our Trusted Clients
        </h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto text-lg">
          We're proud to work with amazing businesses across various industries
        </p>
      </div>

      <div className="relative">
        {/* Gradient overlays for smooth edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none"></div>

        {/* Scrolling container */}
        <div className="flex gap-8 animate-scroll">
          {duplicatedClients.map((client, index) => (
            <div
              key={`${client.alt}-${index}`}
              className="flex-shrink-0"
            >
              <a
                href={client.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block transform transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                <div className="w-48 h-32 bg-white rounded-xl shadow-md flex items-center justify-center p-4 border border-gray-100 hover:border-blue-300 transition-all">
                  <img 
                    src={client.logo} 
                    alt={client.alt}
                    className="max-w-full max-h-full object-contain transition-all duration-300"
                    loading="lazy"
                  />
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Inline styles for animation */}
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-256px * ${clients.length}));
          }
        }

        .animate-scroll {
          animation: scroll 40s linear infinite;
          display: flex;
          width: max-content;
        }

        .animate-scroll:hover {
          animation-play-state: paused;
        }

        /* Responsive design */
        @media (max-width: 768px) {
          .animate-scroll {
            gap: 1rem;
          }
          
          .animate-scroll > div > a > div {
            width: 8rem;
            height: 6rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Clients;