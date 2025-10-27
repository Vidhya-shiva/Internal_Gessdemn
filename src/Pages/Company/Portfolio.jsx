import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Import all logos
import companyLogo from "../../assets/logo_GGS1.png";

import jk from "../../assets/clients/cctv-logo1.png";
import shreesaiLogo from "../../assets/clients/sree_logo.png";
import sk from "../../assets/clients/sk_logo.png";
import newgen from "../../assets/clients/newgen_logo.png";
import gogo from "../../assets/clients/gogo_logo-1.png";
import deepa from "../../assets/clients/dl_logo.png";
import freshclicksLogo from "../../assets/clients/freshclick_logo.png";
import sarbathLogo from "../../assets/clients/kasim_logo-1.png";
import Zocial from "../../assets/clients/z_logo-1.png";
import Fisklap from "../../assets/clients/fisklap_logo.png";
import hiq from "../../assets/clients/hiq_logo-1.png";
import ck from "../../assets/clients/ckmasala_logo.png";
import amirtha from "../../assets/clients/amirthalaya_logo.png";
import panal from "../../assets/clients/pannelcraft_logo.png";
import lmbh from "../../assets/clients/LMBH-logo-1.png";
import srimari from "../../assets/clients/srimariammancrackers-logo.png";
import ash from "../../assets/clients/ask-thing-logo.png";
import jack from "../../assets/clients/jackcruise-logo.png";

const projects = [
    // Static Websites
    { name: "JKB infotech", logo: jk, desc: "A modern trading company website.", stack: "MERN Stack", technologies: ["React.js,", "Tailwind CSS,", "JavaScript"], category: "Static", url: "https://www.jkbinfotech.com/" },
    { name: "Shree Sai Home Care", logo: shreesaiLogo, desc: "Home care service site.", stack: "MERN Stack", technologies: ["React.js,", "Tailwind CSS,", "JavaScript"], category: "Static", url: "https://www.shreesaihomecare.com/" },
    { name: "S K Design & Contracting", logo: sk, desc: "Pharma company profile website.", stack: "MERN Stack", technologies: ["React.js,", "Tailwind CSS,", "JavaScript"], category: "Static", url: "https://www.skdandc.com/" },
    { name: "Newgen Formulation", logo: newgen, desc: "Taxi booking landing page.", stack: "MERN Stack", technologies: ["React.js,", "Tailwind CSS,", "JavaScript"], category: "Static", url: "https://www.newgenformulation.com/" },
    { name: "GoGo Taxi Cabs", logo: gogo, desc: "Mobile retail website.", stack: "MERN Stack", technologies: ["React.js,", "Tailwind CSS,", "JavaScript"], category: "Static", url: "https://www.gotaxi1.com/" },
    { name: "deepalakshmi Traders", logo: deepa, desc: "Dental care info and booking site.", stack: "MERN Stack", technologies: ["React.js,", "Tailwind CSS,", "JavaScript"], category: "Static", url: "https://www.deepalakshmitraders.com/" },
    { name: "The Fresh Clicks", logo: freshclicksLogo, desc: "Photography studio website.", stack: "MERN Stack", technologies: ["React.js,", "Tailwind CSS,", "JavaScript"], category: "Static", url: "https://www.thefreshclicks.com/" },
    { name: "Kasims Sarbath", logo: sarbathLogo, desc: "Beverage brand site.", stack: "MERN Stack", technologies: ["React.js,", "Tailwind CSS,", "JavaScript"], category: "Static", url: "https://www.kasimssarbath.com/" },
    { name: "The Zocial", logo: Zocial, desc: "Retail store site with catalog showcase.", stack: "MERN Stack", technologies: ["React.js,", "Tailwind CSS,", "JavaScript"], category: "Static", url: "https://www.thezocial.in/" },

    // Dynamic Websites
    { name: "Fisklap Services (OPC) Private Limited", logo: Fisklap, desc: "Photography portfolio site.", stack: "MERN Stack", technologies: ["React.js", "Tailwind", "Node.js", "Express.js", "MongoDB"], category: "Dynamic", url: "https://www.fisklap.com/" },
    { name: "HIQPanel Industries", logo: hiq, desc: "School information site.", stack: "MERN Stack", technologies: ["React.js", "Tailwind", "Node.js", "Express.js", "MongoDB"], category: "Dynamic", url: "https://www.hiqpanelindustries.com/" },
    { name: "C.K Masala", logo: ck, desc: "Industrial automation site.", stack: "MERN Stack", technologies: ["React.js", "Tailwind", "Node.js", "Express.js", "MongoDB"], category: "Dynamic", url: "https://www.ckmasala.com/" },
    { name: "AMIRTHALAYA AGRO FOODS", logo: amirtha, desc: "Security and surveillance site.", stack: "MERN Stack", technologies: ["React.js", "Tailwind", "Node.js", "Express.js", "MongoDB"], category: "Dynamic", url: "https://www.amirthalayaricemills.com/" },
    { name: "Panel Craft India", logo: panal, desc: "Modular kitchen design showcase.", stack: "MERN Stack", technologies: ["React.js", "Tailwind", "Node.js", "Express.js", "MongoDB"], category: "Dynamic", url: "https://www.panelcraftindia.com/" },
    { name: "LMBH", logo: lmbh, desc: "Printing and graphic design site.", stack: "MERN Stack", technologies: ["React.js", "Tailwind", "Node.js", "Express.js", "MongoDB"], category: "Dynamic", url: "https://www.literairemilestone.com/" },
    { name: "SriMariamman Crackers", logo: srimari, desc: "Online chess learning website.", stack: "MERN Stack", technologies: ["React.js", "Tailwind", "Node.js", "Express.js", "MongoDB"], category: "Dynamic", url: "https://www.srimariammancrackers.com/" },

    // E-commerce
    { name: " Ashthinks", logo: ash, desc: "Cooling systems and services website.", stack: "MERN Stack", technologies: ["React.js", "Tailwind", "Node.js", "Express.js", "MongoDB", "Razorpay"], category: "E-commerce", url: "https://www.ashthinks.com/" },
    { name: "Jackcruise", logo: jack, desc: "Safety gear brand website.", stack: "MERN Stack", technologies: ["React.js", "Tailwind", "Node.js", "Express.js", "MongoDB", "Razorpay"], category: "E-commerce", url: "https://www.jackcruise.in/" },

    //digital
];

const PortfolioPage = () => {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedProject, setSelectedProject] = useState(null);

    const mainRef = useRef(null);
    const cardsRef = useRef(null);
    const projectRefs = useRef([]);

    const categories = [
        { name: "All", color: "text-blue-600 border-blue-500", bgActive: "bg-blue-900" },
        { name: "Static", color: "text-blue-600 border-blue-500", bgActive: "bg-blue-900" },
        { name: "Dynamic", color: "text-green-600 border-green-500", bgActive: "bg-blue-900" },
        { name: "E-commerce", color: "text-purple-600 border-purple-500", bgActive: "bg-blue-900" },
    ];

    const filteredProjects = selectedCategory === "All"
        ? projects
        : projects.filter(project => project.category === selectedCategory);

    const handleProjectClick = (project, index) => {
        if (selectedProject && project.name === selectedProject.name) return;
        setSelectedProject(project);
    };

    useEffect(() => {
        projectRefs.current = projectRefs.current.slice(0, filteredProjects.length);
    }, [filteredProjects]);

    const handleViewProject = () => {
        if (selectedProject && selectedProject.url) {
            window.open(selectedProject.url, '_blank');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 flex flex-col lg:flex-row p-4 md:p-8 gap-6">
            {/* LEFT SIDE - Projects Grid */}
            <motion.div
                ref={cardsRef}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="lg:w-2/3 bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-6 md:p-8 overflow-y-auto max-h-[90vh] border border-white/50"
            >
                {/* Header */}
                <div className="mb-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 bg-[#1b4c87] bg-clip-text text-transparent">
                        My Projects
                    </h2>
                    <div className="h-0.5 w-24 bg-[#1b4c87] rounded-full"></div>
                </div>

                {/* CATEGORY TABS */}
                <div className="flex flex-wrap gap-3 mb-8">
                    {categories.map((cat) => (
                        <motion.button
                            key={cat.name}
                            onClick={() => setSelectedCategory(cat.name)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`px-6 py-1 rounded-sm font-semibold transition-all duration-300 shadow-md ${selectedCategory === cat.name
                                    ? `${cat.bgActive} text-white shadow-lg`
                                    : "bg-white text-gray-700 border-2 border-gray-200 hover:border-gray-300 hover:shadow-lg"
                                }`}
                        >
                            {cat.name}
                        </motion.button>
                    ))}
                </div>

                {/* PROJECT GRID */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={selectedCategory}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
                    >
                        {filteredProjects.map((item, i) => (
                            <motion.div
                                key={i}
                                ref={el => projectRefs.current[i] = el}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3, delay: i * 0.05 }}
                                whileHover={{ scale: 1.05, y: -5 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => handleProjectClick(item, i)}
                                className={`cursor-pointer rounded-2xl p-6 flex flex-col justify-center items-center transition-all duration-300 min-h-[160px] ${selectedProject && selectedProject.name === item.name
                                        ? "bg-gradient-to-br from-blue-50 to-blue-50 border-2 border-white shadow-xl"
                                        : "bg-white border-2 border-gray-100 hover:border-white shadow-md hover:shadow-xl"
                                    }`}
                            >
                                <div className="relative group">
                                    <img
                                        src={item.logo}
                                        alt={item.name}
                                        className="w-24 h-24 object-contain transition-transform duration-300 group-hover:scale-110"
                                    />
                                    {selectedProject && selectedProject.name === item.name && (
                                        <motion.div
                                            layoutId="activeIndicator"
                                            className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-blue-600 rounded-full"
                                        />
                                    )}
                                </div>
                                <p className="text-xs font-medium text-gray-600 mt-3 text-center line-clamp-2">
                                    {item.name}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </AnimatePresence>
            </motion.div>

            {/* RIGHT SIDE - Project Details or Default State */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="lg:w-1/3 flex flex-col"
            >
                <AnimatePresence mode="wait">
                    {!selectedProject ? (
                        // DEFAULT STATE
                        <motion.div
                            key="default"
                            initial={{ opacity: 0, y: 40, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -40, scale: 0.95 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 text-center relative overflow-hidden border border-white/50 h-full flex flex-col items-center justify-center"
                        >
                            {/* Background Gradient Orbs */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-purple-400/20 to-blue-400/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

                            <div className="relative z-10">
                                {/* Icon */}
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                                    className="mb-6"
                                >
                                    <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center shadow-lg">
                                        <img
                                            src={companyLogo}
                                            alt="Company Logo"
                                            className="w-80 h-80 object-contain"
                                        />
                                    </div>
                                </motion.div>


                                {/* Text Content */}
                                <motion.h2
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="text-3xl font-bold text-[#1b4c87] mb-4"
                                >
                                    Gessdemn Global Services
                                </motion.h2>

                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="text-gray-600 text-lg mb-6 max-w-md"
                                >
                                    Click on any project from the left to view detailed information, tech stack, and live preview.
                                </motion.p>

                                {/* Stats */}
                                {/* <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 }}
                                    className="grid grid-cols-3 gap-4 mt-8"
                                >
                                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4">
                                        <div className="text-2xl font-bold text-[#1b4c87]">{projects.filter(p => p.category === "Static").length}</div>
                                        <div className="text-xs text-gray-600 mt-1">Static</div>
                                    </div>
                                    <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4">
                                        <div className="text-2xl font-bold text-green-700">{projects.filter(p => p.category === "Dynamic").length}</div>
                                        <div className="text-xs text-gray-600 mt-1">Dynamic</div>
                                    </div>
                                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4">
                                        <div className="text-2xl font-bold text-purple-700">{projects.filter(p => p.category === "E-commerce").length}</div>
                                        <div className="text-xs text-gray-600 mt-1">E-commerce</div>
                                    </div>
                                </motion.div> */}
                            </div>
                        </motion.div>
                    ) : (
                        // PROJECT DETAILS
                        <motion.div
                            ref={mainRef}
                            key={selectedProject.name}
                            initial={{ opacity: 0, y: 40, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -40, scale: 0.95 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 text-center relative overflow-hidden border border-white/50 h-full flex flex-col"
                        >
                            {/* Background Gradient Orbs */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-purple-400/20 to-blue-400/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

                            <div className="relative z-10 flex-1 flex flex-col">
                                {/* Logo */}
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                                    className="mb-6"
                                >
                                    <div className="relative inline-block">
                                        <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-400 opacity-20 rounded-2xl blur-xl"></div>
                                        <div className="relative bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl shadow-lg">
                                            <img
                                                src={selectedProject.logo}
                                                alt={selectedProject.name}
                                                className="w-32 h-32 object-contain mx-auto"
                                            />
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Project Name */}
                                <motion.h2
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight"
                                >
                                    {selectedProject.name}
                                </motion.h2>

                                {/* Category Badge */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.35 }}
                                    className="mb-5"
                                >
                                    <span className={`inline-block px-5 py-2 rounded-full text-sm font-bold shadow-md ${selectedProject.category === "Static" ? "bg-[#1b4c87] text-white" :
                                            selectedProject.category === "Dynamic" ? "bg-[#1b4c87] text-white" :
                                                "bg-[#1b4c87] text-white"
                                        }`}>
                                        {selectedProject.category}
                                    </span>
                                </motion.div>

                                {/* Description */}
                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="text-gray-600 mb-6 text-base leading-relaxed"
                                >
                                    {selectedProject.desc}
                                </motion.p>

                                {/* Tech Stack */}
                                {selectedProject.stack && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.45 }}
                                        className="mb-5 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl p-4"
                                    >
                                        <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Tech Stack</h4>
                                        <p className="text-gray-800 font-semibold">{selectedProject.stack}</p>
                                    </motion.div>
                                )}

                                {/* Technologies */}
                                {selectedProject.technologies && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.5 }}
                                        className="mb-8"
                                    >
                                        <h5 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Technologies</h5>
                                        <div className="flex flex-wrap justify-center gap-2">
                                            {selectedProject.technologies.map((tech, index) => (
                                                <motion.span
                                                    key={index}
                                                    initial={{ opacity: 0, scale: 0 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    transition={{ delay: 0.5 + index * 0.05 }}
                                                    className="px-3 py-1.5 bg-white text-gray-700 rounded-lg text-sm font-medium shadow-sm border border-gray-200"
                                                >
                                                    {tech}
                                                </motion.span>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {/* CTA Button */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.55 }}
                                    className="mt-auto"
                                >
                                    <motion.button
                                        onClick={handleViewProject}
                                        whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.15)" }}
                                        whileTap={{ scale: 0.98 }}
                                        className="w-full px-8 py-4 bg-[#1b4c87] text-white font-bold rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
                                    >
                                        <span className="relative z-10 flex items-center justify-center gap-2">
                                            View Project
                                            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                            </svg>
                                        </span>
                                        <div className="absolute inset-0 bg-[#1b4c87] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    </motion.button>
                                </motion.div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
};

export default PortfolioPage;