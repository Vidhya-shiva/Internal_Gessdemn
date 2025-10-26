import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo_GGS.png";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  const navigate = useNavigate();

  const handlePrivacyPolicy = () => {
    navigate("/privacy-policy");
  };

  const handleTermsConditions = () => {
    navigate("/terms-conditions");
  };

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Top Section - Logo & Social Media */}
        <div className="flex flex-col lg:flex-row justify-between items-center mb-10">
          {/* Logo */}
          <div className="flex items-center mb-6 lg:mb-0">
            <img
              src={logo}
              alt="Gessdemn Global Services Logo"
              className="h-20 w-auto"
            />
          </div>

          {/* Social Media Icons */}
          <div className="flex space-x-4">
            <a
              href="https://www.facebook.com/profile.php?id=61574659187497"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <div className="bg-gray-800 text-blue-400 group-hover:bg-blue-400 group-hover:text-white rounded-full w-12 h-12 flex items-center justify-center transition-all duration-300 transform group-hover:scale-110">
                <FaFacebookF className="text-xl" />
              </div>
            </a>
            <a
              href="https://x.com/gessdemn750"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <div className="bg-gray-800 text-sky-400 group-hover:bg-white group-hover:text-black rounded-full w-12 h-12 flex items-center justify-center transition-all duration-300 transform group-hover:scale-110">
                <FaXTwitter className="text-xl" />
              </div>
            </a>
            <a
              href="https://www.youtube.com/@GESSDEMNGLOBALSERVICESGessdemn"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <div className="bg-gray-800 text-red-500 group-hover:bg-red-500 group-hover:text-white rounded-full w-12 h-12 flex items-center justify-center transition-all duration-300 transform group-hover:scale-110">
                <FaYoutube className="text-xl" />
              </div>
            </a>
            <a
              href="https://www.instagram.com/gessdemn_globalservices/?igsh=MTc1M3B2bDQ2dHNl#"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <div className="bg-gray-800 text-pink-500 group-hover:bg-pink-500 group-hover:text-white rounded-full w-12 h-12 flex items-center justify-center transition-all duration-300 transform group-hover:scale-110">
                <FaInstagram className="text-xl" />
              </div>
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 mb-10"></div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Company Info */}
          <div className="space-y-4">
            <h2 className="font-bold text-2xl text-blue-400">
              Gessdemn Global Services
            </h2>
            <p className="text-gray-300 leading-relaxed text-sm">
              Gessdemn Global Services offers comprehensive IT solutions including
              web development, digital marketing, and tech support to drive your
              business growth and digital transformation.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { name: "Home", path: "/" },
                { name: "About", path: "/about" },
                { name: "Services", path: "/services" },
                { name: "Blog", path: "/blog" },
                { name: "Careers", path: "/careers" },
                { name: "Contact Us", path: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.path}
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-300 block py-1"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-white text-lg mb-4">Our Services</h3>
            <ul className="space-y-2">
              {[
                "Software Development",
                "Mobile App Development",
                "Web Development",
                "SEO & Digital Marketing",
                "BPO Services",
                "IT Consulting",
              ].map((service) => (
                <li key={service}>
                  <a
                    href="/services"
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-300 block py-1"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-white text-lg mb-4">Newsletter</h3>
            <p className="text-gray-300 text-sm mb-4">
              Stay updated with our latest promotions and business insights.
            </p>
            <div className="space-y-3">
              <input
                type="email"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                placeholder="Enter your email"
              />
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-300 transform hover:scale-105">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-8"></div>

        {/* Bottom Section - Copyright & Legal Links */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Copyright */}
          <div className="text-gray-400 text-sm text-center md:text-left">
            <p>
              © {new Date().getFullYear()} Gessdemn Global Services. All Rights Reserved.
            </p>
          </div>

          {/* Legal Links */}
          <div className="flex space-x-6">
            <button
              onClick={handlePrivacyPolicy}
              className="text-gray-400 hover:text-blue-400 transition-colors duration-300 text-sm font-medium"
            >
              Privacy Policy
            </button>
            <button
              onClick={handleTermsConditions}
              className="text-gray-400 hover:text-blue-400 transition-colors duration-300 text-sm font-medium"
            >
              Terms & Conditions
            </button>
            <a
              href="/sitemap"
              className="text-gray-400 hover:text-blue-400 transition-colors duration-300 text-sm font-medium"
            >
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
