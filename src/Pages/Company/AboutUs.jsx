import React, { useState } from "react";
import {
  FaLightbulb,
  FaHandshake,
  FaAward,
  FaShieldAlt,
} from "react-icons/fa";
import { motion } from "framer-motion";
import md from "../../assets/gess_leader.jpg";

const AboutPage = () => {
  const [tab, setTab] = useState("mission");

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 overflow-hidden">
      {/* ===== HEADER SECTION ===== */}
      <motion.section
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center py-12 px-6"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-[#1b4c87]">
          About Us
        </h1>
        <p className="max-w-3xl mx-auto text-gray-600 leading-relaxed">
          We are an end-to-end IT Solutions company providing major services such as
          <br /> website design and development, mobile application development,
          software development, graphic designing, digital marketing, animation,
          and video production — for all your business needs.
        </p>
      </motion.section>

      {/* ===== ABOUT COMPANY SECTION ===== */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10 px-3 md:px-5 pb-4"
      >
        {/* Left - Images */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-col gap-4 md:w-1/2 relative"
        >
          <div className="flex gap-4">
            <img
              src="https://images.pexels.com/photos/3182764/pexels-photo-3182764.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Team Discussion"
              className="absolute w-[350px] h-[250px] mb-2 rounded-xl shadow-lg"
            />
          </div>
          <img
            src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800"
            alt="Workspace"
            className="w-[350px] h-[250px] shadow-lg mt-50 ml-50 rounded-xl"
          />
        </motion.div>

        {/* Right - Text */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="md:w-1/2 ml-40 mb-20"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#1b4c87]">
            About Our Company
          </h2>

          {/* Tabs */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white shadow-md rounded-full flex items-center w-fit mb-8"
          >
            <button
              onClick={() => setTab("mission")}
              className={`px-5 py-2 rounded-full text-sm font-semibold flex items-center gap-2 transition-all ${
                tab === "mission"
                  ? "bg-blue-100 text-[#1b4c87]"
                  : "text-gray-600 hover:text-blue-600"
              }`}
            >
              Our Mission
            </button>
            <button
              onClick={() => setTab("vision")}
              className={`px-5 py-2 rounded-full text-sm font-semibold flex items-center gap-2 transition-all ${
                tab === "vision"
                  ? "bg-blue-100 text-[#1b4c87]"
                  : "text-gray-600 hover:text-blue-600"
              }`}
            >
              Our Vision
            </button>
            <button
              onClick={() => setTab("goal")}
              className={`px-5 py-2 rounded-full text-sm font-semibold flex items-center gap-2 transition-all ${
                tab === "goal"
                  ? "bg-blue-100 text-[#1b4c87]"
                  : "text-gray-600 hover:text-blue-600"
              }`}
            >
              Our Goal
            </button>
          </motion.div>

          {/* Tab Content */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-gray-600 leading-relaxed space-y-4"
          >
            {tab === "mission" && (
              <p>
                We understand the importance of staying ahead of the curve in today's
                rapidly evolving digital landscape. Therefore, we continuously invest in
                our people, processes, and technologies to ensure that we provide the
                best possible services to our clients.
              </p>
            )}
            {tab === "vision" && (
              <p>
                Our vision is to empower businesses through innovative digital solutions
                that drive growth, efficiency, and transformation — helping them thrive
                in the modern technological era.We aim to make technology simple, accessible, and impactful for every business.
              </p>
            )}
            {tab === "goal" && (
              <p>
                Our goal is to become a trusted global technology partner by delivering
                creative, scalable, and value-driven digital services tailored to each
                client’s unique needs and ambitions.Our commitment is to exceed expectations with every project we deliver, ensuring success.
              </p>
            )}
          </motion.div>
        </motion.div>
      </motion.section>

      {/* ===== LEADER SECTION ===== */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto px-6 md:px-10 py-20"
      >
        <h2 className="text-2xl md:text-3xl font-bold mb-12 text-[#1b4c87] text-center md:text-right">
          About Our Leader
        </h2>

        <div className="flex flex-col md:flex-row-reverse items-center gap-12">
          {/* Right - Leader Image */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="md:w-1/2 flex justify-center md:justify-end"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-blue-200 to-blue-50 rounded-3xl blur-lg"></div>
              <img
                src={md}
                alt="Managing Director"
                className="relative w-80 h-80 object-cover rounded-3xl shadow-2xl border-4 border-white"
              />
            </div>
          </motion.div>

          {/* Left - Leader Content */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="md:w-1/2 text-center md:text-left"
          >
            <h3 className="text-xl font-bold text-blue-700">
              Madhava Murugan KS
            </h3>
            <p className="text-gray-500 mb-6 text-sm">
              Managing Director, GESSDEMN Global Services
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              Madhava Murugan KS is a visionary leader blending entrepreneurial
              expertise with dedication to innovation and collaboration. His resilience
              and strategic thinking have established GESSDEMN as a trusted global
              partner in healthcare outsourcing.
            </p>

            <blockquote className="italic text-gray-800 text-lg border-l-4 border-blue-600 pl-4">
              "Not all paths lead to success, but a mentor who guides their team toward
              progress transforms into a true leader."
            </blockquote>
          </motion.div>
        </div>
      </motion.div>

      {/* ===== CORE VALUES SECTION ===== */}
      <section className="relative z-10 py-20 px-6 md:px-10 bg-gradient-to-br from-blue-50 to-white">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12"
        >
          Core Values
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {/* Innovation */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-blue-100"
          >
            <FaLightbulb className="text-[#1b4c87] text-4xl mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Innovation</h3>
            <p className="text-gray-600 text-sm">
              Pushing boundaries to create solutions that redefine industries.
            </p>
          </motion.div>

          {/* Integrity */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-blue-100"
          >
            <FaShieldAlt className="text-[#1b4c87] text-4xl mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Integrity</h3>
            <p className="text-gray-600 text-sm">
              Upholding honesty, transparency, and trust in every action.
            </p>
          </motion.div>

          {/* Collaboration */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-blue-100"
          >
            <FaHandshake className="text-[#1b4c87] text-4xl mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Collaboration</h3>
            <p className="text-gray-600 text-sm">
              Teamwork fuels success, building partnerships that last.
            </p>
          </motion.div>

          {/* Excellence */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-blue-100"
          >
            <FaAward className="text-[#1b4c87] text-4xl mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Excellence</h3>
            <p className="text-gray-600 text-sm">
              Delivering superior quality in every service we provide.
            </p>
          </motion.div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center text-gray-700 mt-12 text-sm md:text-base"
        >
          At GESSDEMN, our values are the pillars guiding every decision. We don't just
          deliver services—we build a legacy of trust, innovation, and excellence.
        </motion.p>
      </section>
    </div>
  );
};

export default AboutPage;