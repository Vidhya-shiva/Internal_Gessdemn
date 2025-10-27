import React, { useState } from 'react';
import career from '../../assets/career-banner.jpg';
import { 
  MapPin, 
  Clock, 
  Briefcase, 
  CheckCircle, 
  Upload,
  X,
  Send
} from 'lucide-react';

const CareerPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [currentJob, setCurrentJob] = useState(null);
  const [fileName, setFileName] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    experience: '',
    coverLetter: ''
  });

  const jobs = [
    {
      id: 1,
      title: "MERN Full Stack Developer",
      experience: "2-4 Years",
      location: "Coimbatore",
      type: "Full-time",
      category: "Development",
      requirements: [
        "Proficient in MongoDB, Express.js, React, and Node.js",
        "Strong understanding of RESTful APIs and database design",
        "Experience in integrating front-end and back-end functionalities",
        "Ability to manage projects and work collaboratively"
      ],
      bonus: "Knowledge of cloud hosting (AWS/Hostinger) and deployment pipelines"
    },
    {
      id: 2,
      title: "Frontend Developer",
      experience: "1 Year",
      location: "Coimbatore",
      type: "Full-time",
      category: "Development",
      requirements: [
        "Proficiency in React.js, HTML5, CSS3, JavaScript, Tailwind CSS",
        "Experience in responsive and cross-browser design",
        "Knowledge of version control (Git)"
      ],
      bonus: "Experience with animations and UI performance optimization"
    },
    {
      id: 3,
      title: "Backend Developer",
      experience: "1-3 Years",
      location: "Coimbatore",
      type: "Full-time",
      category: "Development",
      requirements: [
        "Strong in Node.js, Express.js, and MongoDB",
        "Good understanding of API creation, authentication, data handling",
        "Experience in backend optimization and server management"
      ],
      bonus: "Familiarity with deployment tools like PM2 or Docker"
    },
    {
      id: 4,
      title: "Digital Marketing Executive",
      experience: "1-3 Years",
      location: "Coimbatore",
      type: "Full-time",
      category: "Marketing",
      requirements: [
        "Hands-on experience in SEO, Google Ads, Social Media Marketing",
        "Ability to manage campaigns and monitor performance analytics",
        "Knowledge of Content Marketing and Email Campaigns"
      ],
      bonus: "Experience with SEMrush, Google Analytics, Meta Ads Manager"
    },
    {
      id: 5,
      title: "UI/UX Designer",
      experience: "1 Year",
      location: "Coimbatore",
      type: "Full-time",
      category: "Design",
      requirements: [
        "Proficiency in Figma, Adobe XD, or Sketch",
        "Strong understanding of user-centered design principles",
        "Ability to create wireframes, prototypes, high-fidelity designs"
      ],
      bonus: "Knowledge of motion design or front-end collaboration"
    },
    {
      id: 6,
      title: "Video Editor",
      experience: "1 Year",
      location: "Coimbatore",
      type: "Full-time",
      category: "Creative",
      requirements: [
        "Proficiency in Adobe Premiere Pro, After Effects, DaVinci Resolve",
        "Ability to edit promotional, social media, corporate videos",
        "Strong sense of storytelling, transitions, and pacing"
      ],
      bonus: "Basic knowledge of motion graphics or animation"
    },
    {
      id: 7,
      title: "Data Entry Operator",
      experience: "1+ Year",
      location: "Coimbatore",
      type: "Full-time",
      category: "Operations",
      requirements: [
        "Fast and accurate typing skills",
        "Proficiency in MS Excel and Google Sheets",
        "Attention to detail and ability to handle large datasets"
      ],
      bonus: null
    },
    {
      id: 8,
      title: "Junior HR Executive",
      experience: "1 Year",
      location: "Coimbatore",
      type: "Full-time",
      category: "HR",
      requirements: [
        "Basic knowledge of HR operations and recruitment process",
        "Strong communication and interpersonal skills",
        "Experience in onboarding, documentation, attendance tracking"
      ],
      bonus: null
    },
    {
      id: 9,
      title: "Frontend Developer (Fresher)",
      experience: "Fresher",
      location: "Coimbatore",
      type: "Internship/Full-time",
      category: "Development",
      requirements: [
        "Knowledge of React.js, HTML, CSS, and JavaScript",
        "Eagerness to learn and contribute to real-time projects",
        "Ability to work in a team and adapt to new technologies"
      ],
      bonus: null
    }
  ];

  const openModal = (job) => {
    setCurrentJob(job);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setCurrentJob(null);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      experience: '',
      coverLetter: ''
    });
    setFileName('');
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size should be less than 5MB');
        return;
      }
      
      const allowedTypes = ['.pdf', '.doc', '.docx'];
      const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
      
      if (!allowedTypes.includes(fileExtension)) {
        alert('Please upload a PDF or DOC file');
        return;
      }
      
      setFileName(file.name);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `🎯 *New Job Application - Gessdemn Global Services*\n\n` +
      `*Position Applied:* ${currentJob.title}\n` +
      `*Full Name:* ${formData.fullName}\n` +
      `*Email:* ${formData.email}\n` +
      `*Phone:* ${formData.phone}\n` +
      `*Experience:* ${formData.experience}\n` +
      `*Cover Letter:* ${formData.coverLetter || 'Not provided'}\n` +
      `*Resume File:* ${fileName || 'Not uploaded'}\n\n` +
      `_Application submitted via Career Portal_`;

    const adminWhatsApp = '919043405419';
    const whatsappURL = `https://wa.me/${adminWhatsApp}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, '_blank');

    setTimeout(() => {
      setIsModalOpen(false);
      setIsSuccessOpen(true);
    }, 1500);
  };

  const closeSuccessPopup = () => {
    setIsSuccessOpen(false);
    closeModal();
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Development': 'from-blue-500 to-cyan-500',
      'Marketing': 'from-green-500 to-emerald-500',
      'Design': 'from-purple-500 to-pink-500',
      'Creative': 'from-orange-500 to-red-500',
      'Operations': 'from-gray-500 to-slate-600',
      'HR': 'from-indigo-500 to-blue-500'
    };
    return colors[category] || 'from-gray-500 to-slate-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
      {/* Hero Section */}
      <section className="relative py-20 px-6 text-center overflow-hidden bg-gradient-to-r from-blue-900 via-blue-800 to-cyan-800">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center mix-blend-overlay"></div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Join Our 
            <span className="block bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Dream Team
            </span>
          </h1>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed">
            Build your career with Gessdemn Global Services. Work on exciting projects, 
            learn new technologies, and grow with a team that values innovation and creativity.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="flex items-center gap-2 text-blue-200">
              <MapPin size={20} />
              <span>Coimbatore, Tamil Nadu</span>
            </div>
            <div className="flex items-center gap-2 text-blue-200">
              <Briefcase size={20} />
              <span>9 Open Positions</span>
            </div>
          </div>
        </div>
        
        <div className="absolute top-10 left-10 w-20 h-20 bg-cyan-400/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-blue-400/20 rounded-full blur-xl animate-pulse delay-1000"></div>
      </section>

      {/* Jobs Section - CORRECTED */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Current <span className="text-blue-600">Openings</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore our available positions and find the perfect role that matches your skills and aspirations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl 
                         transition-all duration-500 cursor-pointer border border-gray-100 
                         hover:border-blue-200 hover:-translate-y-2 relative overflow-hidden
                         flex flex-col h-full"
              >
                {/* Category Badge */}
                <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${getCategoryColor(job.category)}`}>
                  {job.category}
                </div>

                <div className="flex-grow">
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                      {job.title}
                    </h3>

                    <div className="flex flex-wrap gap-3 mb-4">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Briefcase size={16} />
                        <span className="text-sm">{job.experience}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin size={16} />
                        <span className="text-sm">{job.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock size={16} />
                        <span className="text-sm">{job.type}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-gray-900 font-semibold mb-3 flex items-center gap-2">
                      <CheckCircle size={16} className="text-green-500" />
                      Key Requirements
                    </h4>
                    <ul className="space-y-2">
                      {job.requirements.slice(0, 3).map((req, i) => (
                        <li key={i} className="text-gray-600 text-sm flex items-start gap-2">
                          <span className="text-blue-500 mt-1.5 flex-shrink-0">•</span>
                          <span>{req}</span>
                        </li>
                      ))}
                      {job.requirements.length > 3 && (
                        <li className="text-blue-600 text-sm font-medium">
                          +{job.requirements.length - 3} more requirements
                        </li>
                      )}
                    </ul>
                  </div>

                  {job.bonus && (
                    <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 rounded-r-lg p-4 mb-6">
                      <p className="text-blue-900 text-sm">
                        <strong>🎁 Bonus:</strong> {job.bonus}
                      </p>
                    </div>
                  )}
                </div>

                {/* Apply Button - Fixed at bottom */}
                <div className="mt-auto pt-4">
                  <button
                    onClick={() => openModal(job)}
                    className="w-full bg-[#1b4c87] text-white py-3 px-6 rounded-xl font-semibold 
                             hover:bg-[#163b6a] transition-all duration-300 shadow-lg hover:shadow-xl
                             flex items-center justify-center gap-2 group/btn"
                  >
                    <Send size={18} />
                    Apply Now
                    <span className="group-hover/btn:translate-x-1 transition-transform duration-300">
                      →
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-900 to-cyan-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Don't See Your Perfect Role?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            We're always looking for talented individuals. Send us your resume and we'll 
            contact you when a suitable position opens up.
          </p>
          <button 
            onClick={() => openModal({ title: "General Application", id: 0 })}
            className="bg-white text-blue-900 px-8 py-4 rounded-xl font-semibold 
                     hover:bg-blue-50 transition-all duration-300 shadow-2xl 
                     hover:shadow-3xl transform hover:-translate-y-1"
          >
            Submit General Application
          </button>
        </div>
      </section>

      {/* Application Modal */}
      {isModalOpen && currentJob && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in-0">
          <div className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in slide-in-from-bottom-0">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Apply for {currentJob.title}</h2>
                <p className="text-gray-600 mt-2">Join our team at Gessdemn Global Services</p>
              </div>
              <button 
                onClick={closeModal}
                className="w-12 h-12 flex items-center justify-center rounded-xl 
                         hover:bg-gray-100 text-gray-500 hover:text-gray-700 
                         transition-colors duration-200"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-900 font-semibold mb-3">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl 
                             focus:border-blue-500 focus:outline-none focus:ring-4 
                             focus:ring-blue-500/20 transition-all duration-200"
                  />
                </div>

                <div>
                  <label className="block text-gray-900 font-semibold mb-3">Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl 
                             focus:border-blue-500 focus:outline-none focus:ring-4 
                             focus:ring-blue-500/20 transition-all duration-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-900 font-semibold mb-3">Phone *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 9876543210"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl 
                             focus:border-blue-500 focus:outline-none focus:ring-4 
                             focus:ring-blue-500/20 transition-all duration-200"
                  />
                </div>

                <div>
                  <label className="block text-gray-900 font-semibold mb-3">Experience *</label>
                  <input
                    type="text"
                    required
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    placeholder="e.g., 2 years in React development"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl 
                             focus:border-blue-500 focus:outline-none focus:ring-4 
                             focus:ring-blue-500/20 transition-all duration-200"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-900 font-semibold mb-3">
                  Why do you want to join us?
                </label>
                <textarea
                  value={formData.coverLetter}
                  onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                  placeholder="Tell us about your passion, skills, and why you're interested in this role..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl 
                           focus:border-blue-500 focus:outline-none focus:ring-4 
                           focus:ring-blue-500/20 transition-all duration-200 resize-none"
                ></textarea>
              </div>

              <div>
                <label className="block text-gray-900 font-semibold mb-3">
                  Upload Resume (PDF/DOC) *
                </label>
                <label className="block w-full p-6 bg-gray-50 
                                border-2 border-dashed border-gray-300 rounded-xl text-center 
                                cursor-pointer hover:bg-gray-100 hover:border-blue-500
                                transition-all duration-200 group">
                  <Upload size={24} className="mx-auto mb-3 text-gray-400 group-hover:text-blue-500" />
                  <div className="text-gray-600 font-medium mb-1">
                    {fileName ? 'File Selected' : 'Click to upload your resume'}
                  </div>
                  <div className="text-gray-500 text-sm">
                    {fileName || 'PDF or DOC files only (Max 5MB)'}
                  </div>
                  <input
                    type="file"
                    required
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 
                         text-white py-4 px-6 rounded-xl font-semibold 
                         hover:from-blue-700 hover:to-cyan-700 
                         transition-all duration-300 shadow-lg hover:shadow-xl
                         flex items-center justify-center gap-3"
              >
                <Send size={20} />
                Submit Application via WhatsApp
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Success Popup */}
      {isSuccessOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in-0">
          <div className="bg-white rounded-2xl p-10 max-w-md w-full text-center shadow-2xl animate-in zoom-in-95">
            <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full 
                          flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={32} className="text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Application Sent!</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Thank you for applying to <strong>Gessdemn Global Services</strong>. 
              Your application has been submitted successfully via WhatsApp.
              Our HR team will review your profile and contact you shortly.
            </p>
            <button
              onClick={closeSuccessPopup}
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 
                       text-white py-3 px-6 rounded-xl font-semibold 
                       hover:from-blue-700 hover:to-cyan-700 
                       transition-all duration-300"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CareerPage;