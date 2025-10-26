import React from "react";
import logo from "../assets/logo_GGS.png";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-black to-gray-900 py-10 px-6">
      <div className="max-w-screen-xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center">
          <img
            src={logo}
            alt="Gessdemn Global Services Logo"
            className="h-20 w-25"
          />
        </div>

        {/* Social Media Icons with Neumorphism Effect */}
        <div className="flex space-x-6 text-blue-800">
          <a
            href="https://www.facebook.com/profile.php?id=61574659187497"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:scale-110 transition-transform duration-300"
          >
            <FaFacebookF
              className="bg-gray-900 text-blue-600 hover:bg-white hover:text-blue-700 rounded-full w-10 h-10 p-3 transition-shadow duration-300"
            />
          </a>
          <a
            href="https://x.com/gessdemn750"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:scale-110 transition-transform duration-300"
          >
            <FaXTwitter
              className="bg-gray-900 text-sky-500 hover:bg-white hover:text-black rounded-full w-10 h-10 p-3 transition-shadow duration-300"
            />
          </a>
          {/* <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:scale-110 transition-transform duration-300"
          >
            <FaLinkedinIn
              className="bg-gray-900 text-blue-700 hover:bg-white hover:text-blue-700 rounded-full w-10 h-10 p-3 transition-shadow duration-300"
            />
          </a> */}
          <a
            href="https://www.youtube.com/@GESSDEMNGLOBALSERVICESGessdemn"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:scale-110 transition-transform duration-300"
          >
            <FaYoutube
              className="bg-gray-900 text-red-600 hover:bg-white hover:text-red-700 rounded-full w-10 h-10 p-3 transition-shadow duration-300"
            />
          </a>
          <a
            href="https://www.instagram.com/gessdemn_globalservices/?igsh=MTc1M3B2bDQ2dHNl#"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:scale-110 transition-transform duration-300"
          >
            <FaInstagram
              className="bg-gray-900 text-pink-500 hover:bg-white hover:text-pink-700 rounded-full w-10 h-10 p-3 transition-shadow duration-300"
            />
          </a>
        </div>
      </div>

      <div className="border-t border-gray-900 my-6 w-[1200px] ml-30"></div>

      <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {/* Left section */}
        <div className="space-y-3">
          <h2 className="font-bold text-2xl text-blue-600">
            Gessdemn Global Services
          </h2>
          <p className="text-sm text-gray-200 leading-relaxed">
            Gessdemn Global Services offers IT solutions in web development,
            digital marketing, and tech support to drive business growth.
          </p>
        </div>

        {/* Quick Links */}
        <div className="ml-15">
          <h3 className="font-semibold text-gray-100 mb-3">Quick Links</h3>
          <ul className="space-y-1">
            {["Home", "About", "Services", "Blog", "Careers", "Contact Us"].map(
              (link) => (
                <li key={link}>
                  <a
                    href="/"
                    className="text-gray-200 hover:text-blue-600 transition"
                  >
                    {link}
                  </a>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-semibold text-gray-100 mb-3">Our Services</h3>
          <ul className="space-y-1">
            {[
              "Software Development",
              "Mobile App Development",
              "Web Development",
              "SEO & Digital Marketing",
              "BPO Services",
            ].map((feature) => (
              <li key={feature}>
                <a
                  href="/"
                  className="text-gray-200 hover:text-blue-600 transition"
                >
                  {feature}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="font-semibold text-gray-100 mb-3">Get Newsletter</h3>
          <p className="text-sm text-gray-200 mb-4">
            Get every single promotional & business update.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-2">
            <input
              type="email"
              className="w-full sm:w-auto flex-grow p-2 border-2 text-gray-600 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="example@gmail.com"
            />
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 w-full sm:w-auto">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-blue-700 my-6"></div>

      {/* Copyright */}
      <div className="text-left text-sm text-gray-200">
        <p>© 2023 M8 IT Solutions. All Rights Reserved.</p>
      </div>
      <div className="text-right text-sm text-gray-200">
        <p>Privacy Policy</p>
      </div>
    </footer>
  );
};

export default Footer;
