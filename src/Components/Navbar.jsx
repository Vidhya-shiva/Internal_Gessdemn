import React, { useState, useRef } from "react";
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react";
import gessdemnglobal from "../assets/logo_GGS.png";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCompanyDropdownOpen, setIsCompanyDropdownOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const dropdownTimeoutRef = useRef(null);

  const companyOptions = [
    { name: "About Us", path: "/company/aboutus" },
    { name: "Careers", path: "/company/careers" },
    { name: "Portfolio", path: "/company/portfolio" },
    { name: "Contact Us", path: "/company/contactus" },
  ];

  // 🔹 Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 🔹 WhatsApp Submission
  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, phone, message } = formData;

    // Validation
    if (!name || !email || !phone || !message) {
      alert("⚠️ Please fill out all fields before submitting!");
      return;
    }

    const whatsappMessage = `📩 *New Service Request*%0A%0A👤 *Name:* ${name}%0A📧 *Email:* ${email}%0A📞 *Phone:* ${phone}%0A💬 *Message:* ${message}`;
    const whatsappURL = `https://wa.me/919043405419?text=${whatsappMessage}`;
    window.open(whatsappURL, "_blank");

    setIsModalOpen(false); // close modal
    setFormData({ name: "", email: "", phone: "", message: "" }); // reset form
  };

  // Handle dropdown mouse enter
  const handleDropdownMouseEnter = () => {
    // Clear any existing timeout
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setIsCompanyDropdownOpen(true);
  };

  // Handle dropdown mouse leave with delay
  const handleDropdownMouseLeave = () => {
    // Set a timeout before closing the dropdown
    dropdownTimeoutRef.current = setTimeout(() => {
      setIsCompanyDropdownOpen(false);
    }, 200); // 200ms delay
  };

  // Clean up timeout on unmount
  React.useEffect(() => {
    return () => {
      if (dropdownTimeoutRef.current) {
        clearTimeout(dropdownTimeoutRef.current);
      }
    };
  }, []);

  return (
    <>
      <header className="w-full sticky top-0 z-20 bg-white shadow-md">
        {/* 🔹 Top Header Section */}
        <div className="bg-[#1b4c87] text-white text-sm sm:text-base py-2 px-4">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-center sm:text-left gap-2 sm:gap-0">
            {/* Phone Numbers */}
            <div className="flex flex-wrap justify-center sm:justify-start items-center gap-3 sm:gap-6">
              <a
                href="tel:9043405419"
                className="flex items-center space-x-2 hover:text-blue-200 transition-all"
              >
                <Phone size={16} className="text-blue-200" />
                <span>+91 90434 05419</span>
              </a>
              <a
                href="tel:8608763871"
                className="flex items-center space-x-2 hover:text-blue-200 transition-all"
              >
                <Phone size={16} className="text-blue-200" />
                <span>+91 86087 63871</span>
              </a>
            </div>

            {/* Email Addresses */}
            <div className="flex flex-wrap justify-center sm:justify-end items-center gap-3 sm:gap-6">
              <a
                href="mailto:info@gessdemn.com"
                className="flex items-center space-x-2 hover:text-blue-200 transition-all"
              >
                <Mail size={16} className="text-blue-200" />
                <span>info@gessdemn.com</span>
              </a>
              <a
                href="mailto:recruitment@gessdemn.com"
                className="flex items-center space-x-2 hover:text-blue-200 transition-all"
              >
                <Mail size={16} className="text-blue-200" />
                <span>recruitment@gessdemn.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* 🔹 Main Navbar Section */}
        <nav className="bg-white border-b border-blue-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20 sm:h-24">
              {/* Logo */}
              <div className="flex items-center space-x-3 sm:space-x-4 flex-shrink-0">
                <a href="/">
                  <img
                    src={gessdemnglobal}
                    alt="Gessdemn Global Services"
                    className="w-20 h-auto"
                  />
                </a>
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
                <div 
                  className="relative"
                  onMouseEnter={handleDropdownMouseEnter}
                  onMouseLeave={handleDropdownMouseLeave}
                >
                  <button
                    className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 font-semibold transition-colors py-2"
                  >
                    <span>Company</span>
                    <ChevronDown
                      size={18}
                      className={`transition-transform duration-300 ${isCompanyDropdownOpen ? "rotate-180" : ""
                        }`}
                    />
                  </button>

                  {isCompanyDropdownOpen && (
                    <div
                      className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-2xl py-3 border border-blue-100 backdrop-blur-sm"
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

              {/* Desktop Buttons */}
              <div className="hidden lg:flex items-center space-x-3 xl:space-x-4">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="flex items-center space-x-2 bg-[#1b4c87] text-white px-4 py-2 rounded-md transition-all shadow-md hover:shadow-lg font-medium"
                >
                  <span>Request Service</span>
                </button>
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
          </div>
        </nav>
      </header>

      {/* 🔹 Popup Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white w-[95%] sm:w-[600px] md:w-[850px] rounded-2xl shadow-2xl flex flex-col md:flex-row overflow-hidden relative">
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-red-500 transition-all"
            >
              <X size={24} />
            </button>

            {/* Left Section */}
            <div className="bg-[#f7f9fc] p-8 md:w-1/2 flex flex-col justify-center items-center text-center border-r border-gray-200">
              <img
                src={gessdemnglobal}
                alt="Gessdemn Global Services"
                className="w-36 h-auto mb-4"
              />
              <h2 className="text-2xl font-bold text-[#1b4c87] mb-2">
                Request Services
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                We will respond as soon as possible. If the response is not fast
                enough or you are in a hurry, please contact us directly at:
              </p>
              <a
                href="tel:9043405419"
                className="mt-3 text-[#1b4c87] font-semibold hover:text-blue-800 transition-all"
              >
                +91 90434 05419
              </a>
            </div>

            {/* Right Section (Form) */}
            <div className="p-8 md:w-1/2 bg-white">
              <h3 className="text-xl font-semibold text-[#1b4c87] mb-6 text-center md:text-left">
                Request Form
              </h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full border border-gray-300 rounded-md p-2.5 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full border border-gray-300 rounded-md p-2.5 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700">
                    Contact Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your contact number"
                    className="w-full border border-gray-300 rounded-md p-2.5 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Enter your message"
                    className="w-full border border-gray-300 rounded-md p-2.5 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    rows="3"
                  ></textarea>
                </div>

                <div className="flex justify-between items-center mt-4">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium px-5 py-2 rounded-md transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-[#1b4c87] hover:bg-[#153b6a] text-white font-medium px-6 py-2 rounded-md transition-all"
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;