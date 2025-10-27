import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { ImLocation2 } from "react-icons/im";
import { useLocation } from "react-router-dom";

const ContactPage = () => {
  const location = useLocation();
  
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  // Pre-select service if passed from another page
  useEffect(() => {
    if (location.state?.preSelectedService) {
      setForm(prev => ({ ...prev, service: location.state.preSelectedService }));
    }
  }, [location.state]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const whatsappNumber = "919043405419"; // WhatsApp number without '+'
    const text = `*Contact Form Submission*\n\n👤 *Name:* ${form.name}\n📧 *Email:* ${form.email}\n📱 *Phone:* ${form.phone}\n🔧 *Service Required:* ${form.service}\n💬 *Message:* ${form.message}`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100 px-6 md:px-16 py-20 overflow-hidden">
      
      {/* Abstract Background Shapes */}
     <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-[30rem] h-[30rem] bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>

      <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT SECTION */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8 z-10"
        >
          <div>
            <h3 className="text-blue-800 font-semibold mb-2">Contact Us</h3>
            <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
              GET IN <span className="text-[#1b4c87]">TOUCH</span>
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              Join us on our journey as a leading IT and digital company,
              transforming ideas into innovative solutions that drive business
              success.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="space-y-6">
            {/* Location */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="flex items-start gap-4 bg-white/70 backdrop-blur-md shadow-md rounded-xl p-4"
            >
              <div className="bg-blue-100 p-4 rounded-xl text-[#1b4c87]">
                <ImLocation2 className="text-2xl" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-900">Head Office</h4>
                <p className="text-gray-700 leading-snug">
                  25, Lakshmipuram, 4th Street,
                  <br />
                  Peelamedu, Coimbatore (HO)
                </p>
              </div>
            </motion.div>

            {/* Phone */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="flex items-start gap-4 bg-white/70 backdrop-blur-md shadow-md rounded-xl p-4"
            >
              <div className="bg-blue-100 p-4 rounded-xl text-[#1b4c87]">
                <FaPhoneAlt className="text-2xl" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-900">Phone</h4>
                <p className="text-gray-700">+91 90434 05419</p>
                <p className="text-gray-700">WhatsApp us</p>
              </div>
            </motion.div>

            {/* Email */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="flex items-start gap-4 bg-white/70 backdrop-blur-md shadow-md rounded-xl p-4"
            >
              <div className="bg-blue-100 p-4 rounded-xl text-[#1b4c87]">
                <FaEnvelope className="text-2xl" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-900">Mail</h4>
                <p className="text-gray-700">info@gessdemn.com</p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* RIGHT SECTION - FORM */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-2xl shadow-lg p-8 md:p-10 z-10 backdrop-blur-sm"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="text-xl text-[#1b4c87] mb-2">
             Full Name
            </h2>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter Your Full Name"
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1b4c87]"
            />
            <h2 className="text-xl text-[#1b4c87] mb-2">
              Email
            </h2>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter Your Email"
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1b4c87]"
            />
            <h2 className="text-lg text-[#1b4c87] mb-2">
                Phone Number
            </h2>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Enter Your Phone"
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1b4c87]"
            />
            <h2 className="text-xl text-[#1b4c87] mb-2">
                Service Required
            </h2>
            <select
              name="service"
              value={form.service}
              onChange={handleChange}
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1b4c87] bg-white"
            >
              <option value="">Select a Service</option>
              <option value="Website Development">Website Development</option>
              <option value="Software Development">Software Development</option>
              <option value="Mobile Development">Mobile Development</option>
              <option value="Digital Marketing">Digital Marketing</option>
              <option value="BPO">BPO</option>
            </select>
            <h2 className="text-xl text-[#1b4c87] mb-2">
                Message
            </h2>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Enter Your Message"
              rows="4"
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1b4c87]"
            ></textarea>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="w-full bg-[#1b4c87] text-white font-semibold py-3 rounded-lg hover:bg-[#173d6a] transition-all"
            >
              Send Message via WhatsApp
            </motion.button>
          </form>
        </motion.div>
      </div>

      {/* GOOGLE MAP */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative mt-16 w-full max-w-7xl mx-auto rounded-xl overflow-hidden shadow-lg z-10"
      >
        <iframe
          title="GESSDEMN Location"
          src="https://www.google.com/maps?q=25,+Lakshmipuram,+4th+Street,+Peelamedu,+Coimbatore&output=embed"
          width="100%"
          height="400"
          allowFullScreen
          loading="lazy"
        ></iframe>
      </motion.div>
    </div>
  );
};

export default ContactPage;