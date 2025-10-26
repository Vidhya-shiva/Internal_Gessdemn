import React, { useState } from 'react';

const CareerPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [currentJob, setCurrentJob] = useState('');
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
      title: "MERN Full Stack Developer",
      experience: "2-4 Years",
      location: "Coimbatore",
      type: "Full-time",
      requirements: [
        "Proficient in MongoDB, Express.js, React, and Node.js",
        "Strong understanding of RESTful APIs and database design",
        "Experience in integrating front-end and back-end functionalities",
        "Ability to manage projects and work collaboratively"
      ],
      bonus: "Knowledge of cloud hosting (AWS/Hostinger) and deployment pipelines"
    },
    {
      title: "Frontend Developer",
      experience: "1 Year",
      location: "Coimbatore",
      type: "Full-time",
      requirements: [
        "Proficiency in React.js, HTML5, CSS3, JavaScript, Tailwind CSS",
        "Experience in responsive and cross-browser design",
        "Knowledge of version control (Git)"
      ],
      bonus: "Experience with animations and UI performance optimization"
    },
    {
      title: "Backend Developer",
      experience: "1-3 Years",
      location: "Coimbatore",
      type: "Full-time",
      requirements: [
        "Strong in Node.js, Express.js, and MongoDB",
        "Good understanding of API creation, authentication, data handling",
        "Experience in backend optimization and server management"
      ],
      bonus: "Familiarity with deployment tools like PM2 or Docker"
    },
    {
      title: "Digital Marketing Executive",
      experience: "1-3 Years",
      location: "Coimbatore",
      type: "Full-time",
      requirements: [
        "Hands-on experience in SEO, Google Ads, Social Media Marketing",
        "Ability to manage campaigns and monitor performance analytics",
        "Knowledge of Content Marketing and Email Campaigns"
      ],
      bonus: "Experience with SEMrush, Google Analytics, Meta Ads Manager"
    },
    {
      title: "UI/UX Designer",
      experience: "1 Year",
      location: "Coimbatore",
      type: "Full-time",
      requirements: [
        "Proficiency in Figma, Adobe XD, or Sketch",
        "Strong understanding of user-centered design principles",
        "Ability to create wireframes, prototypes, high-fidelity designs"
      ],
      bonus: "Knowledge of motion design or front-end collaboration"
    },
    {
      title: "Video Editor",
      experience: "1 Year",
      location: "Coimbatore",
      type: "Full-time",
      requirements: [
        "Proficiency in Adobe Premiere Pro, After Effects, DaVinci Resolve",
        "Ability to edit promotional, social media, corporate videos",
        "Strong sense of storytelling, transitions, and pacing"
      ],
      bonus: "Basic knowledge of motion graphics or animation"
    },
    {
      title: "Data Entry Operator",
      experience: "1+ Year",
      location: "Coimbatore",
      type: "Full-time",
      requirements: [
        "Fast and accurate typing skills",
        "Proficiency in MS Excel and Google Sheets",
        "Attention to detail and ability to handle large datasets"
      ],
      bonus: null
    },
    {
      title: "Junior HR Executive",
      experience: "1 Year",
      location: "Coimbatore",
      type: "Full-time",
      requirements: [
        "Basic knowledge of HR operations and recruitment process",
        "Strong communication and interpersonal skills",
        "Experience in onboarding, documentation, attendance tracking"
      ],
      bonus: null
    },
    {
      title: "Frontend Developer (Fresher)",
      experience: "Fresher",
      location: "Coimbatore",
      type: "Internship/Full-time",
      requirements: [
        "Knowledge of React.js, HTML, CSS, and JavaScript",
        "Eagerness to learn and contribute to real-time projects",
        "Ability to work in a team and adapt to new technologies"
      ],
      bonus: null
    }
  ];

  const openModal = (jobTitle) => {
    setCurrentJob(jobTitle);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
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
      setFileName(file.name);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const message = `🎯 *New Job Application*\n\n` +
      `*Position:* ${currentJob}\n` +
      `*Name:* ${formData.fullName}\n` +
      `*Email:* ${formData.email}\n` +
      `*Phone:* ${formData.phone}\n` +
      `*Experience:* ${formData.experience}\n` +
      `*Cover Letter:* ${formData.coverLetter || 'Not provided'}\n` +
      `*Resume:* ${fileName}`;

    const adminWhatsApp = '919876543210'; // REPLACE WITH YOUR ADMIN NUMBER
    const whatsappURL = `https://wa.me/${adminWhatsApp}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappURL, '_blank');
    
    setTimeout(() => {
      setIsModalOpen(false);
      setIsSuccessOpen(true);
    }, 1000);
  };

  const closeSuccessPopup = () => {
    setIsSuccessOpen(false);
    closeModal();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-blue-100 relative overflow-hidden">
      {/* Floating Shapes */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-1/4 left-[5%] w-72 h-72 bg-blue-400 rounded-full opacity-10 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-[10%] w-48 h-48 bg-blue-500 rounded-full opacity-10 animate-pulse"></div>
        <div className="absolute top-1/2 right-[5%] w-36 h-36 bg-sky-400 rounded-full opacity-10 animate-pulse"></div>
      </div>

      {/* Header */}
      <header className="bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 text-white py-20 px-6 text-center relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight animate-fade-in">Career Opportunities</h1>
          <p className="text-xl md:text-2xl opacity-95">Join Gessdemn Global Services</p>
        </div>
      </header>

      {/* Intro Section */}
      <div className="max-w-6xl mx-auto px-6 -mt-8 relative z-10">
        <div className="bg-white rounded-3xl shadow-2xl shadow-blue-500/10 p-8 md:p-12 text-center">
          <p className="text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
            At <strong className="text-blue-600">Gessdemn Global Services</strong>, we believe in innovation, teamwork, and growth. 
            We're looking for passionate individuals who are eager to take on challenges, push boundaries, and build impactful digital solutions.
          </p>
        </div>
      </div>

      {/* Jobs Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-4xl md:text-5xl font-bold text-blue-900 text-center mb-12">Open Positions</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {jobs.map((job, index) => (
            <div
              key={index}
              onClick={() => openModal(job.title)}
              className="bg-white rounded-2xl p-8 shadow-lg shadow-blue-500/5 hover:shadow-2xl hover:shadow-blue-500/10 
                         transition-all duration-300 cursor-pointer hover:-translate-y-2 border-2 border-transparent 
                         hover:border-blue-200 relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 
                            scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              
              <h3 className="text-2xl font-bold text-blue-900 mb-4">{job.title}</h3>
              
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  {job.experience}
                </span>
                <span className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  {job.location}
                </span>
                <span className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  {job.type}
                </span>
              </div>

              <div>
                <h4 className="text-blue-600 font-semibold mb-3">Requirements:</h4>
                <ul className="space-y-2 mb-4">
                  {job.requirements.map((req, i) => (
                    <li key={i} className="text-slate-600 text-sm flex items-start gap-2">
                      <span className="text-blue-500 font-bold mt-0.5">✓</span>
                      <span className="flex-1">{req}</span>
                    </li>
                  ))}
                </ul>
                {job.bonus && (
                  <div className="bg-gradient-to-r from-blue-50 to-sky-50 border-l-4 border-blue-500 rounded-lg p-3 mt-4">
                    <p className="text-blue-900 text-sm">
                      <strong>Bonus:</strong> {job.bonus}
                    </p>
                  </div>
                )}
              </div>

              <button className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-blue-400 to-blue-500 text-white 
                               rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/30 
                               transition-all duration-300 hover:-translate-y-0.5">
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Application Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-blue-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
             onClick={closeModal}>
          <div className="bg-white rounded-3xl p-8 md:p-12 max-w-2xl w-full max-h-[90vh] overflow-y-auto 
                        shadow-2xl shadow-blue-500/20"
               onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-blue-900">Apply for {currentJob}</h2>
                <p className="text-slate-600 mt-2">Fill in your details to apply</p>
              </div>
              <button onClick={closeModal} 
                      className="w-10 h-10 flex items-center justify-center rounded-full 
                               hover:bg-slate-100 text-slate-400 hover:text-blue-900 
                               transition-all duration-300 hover:rotate-90 text-3xl">
                ×
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-blue-900 font-semibold mb-2">Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-sky-100 bg-slate-50 rounded-xl 
                           focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 
                           focus:ring-blue-500/10 transition-all duration-300"
                />
              </div>

              <div>
                <label className="block text-blue-900 font-semibold mb-2">Email *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-sky-100 bg-slate-50 rounded-xl 
                           focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 
                           focus:ring-blue-500/10 transition-all duration-300"
                />
              </div>

              <div>
                <label className="block text-blue-900 font-semibold mb-2">Phone *</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-sky-100 bg-slate-50 rounded-xl 
                           focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 
                           focus:ring-blue-500/10 transition-all duration-300"
                />
              </div>

              <div>
                <label className="block text-blue-900 font-semibold mb-2">Experience *</label>
                <input
                  type="text"
                  required
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-sky-100 bg-slate-50 rounded-xl 
                           focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 
                           focus:ring-blue-500/10 transition-all duration-300"
                />
              </div>

              <div>
                <label className="block text-blue-900 font-semibold mb-2">Why join us?</label>
                <textarea
                  value={formData.coverLetter}
                  onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                  placeholder="Tell us about yourself..."
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-sky-100 bg-slate-50 rounded-xl 
                           focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 
                           focus:ring-blue-500/10 transition-all duration-300 resize-none"
                ></textarea>
              </div>

              <div>
                <label className="block text-blue-900 font-semibold mb-2">Resume (PDF/DOC) *</label>
                <label className="block w-full px-4 py-4 bg-gradient-to-r from-blue-50 to-sky-50 
                                border-2 border-dashed border-blue-400 rounded-xl text-center 
                                cursor-pointer hover:from-sky-50 hover:to-blue-100 
                                transition-all duration-300 text-blue-900 font-semibold">
                  📄 Click to select your resume
                  <input
                    type="file"
                    required
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
                {fileName && (
                  <p className="text-slate-600 text-sm mt-2 font-medium">Selected: {fileName}</p>
                )}
              </div>

              <button
                onClick={handleSubmit}
                className="w-full px-6 py-4 bg-gradient-to-r from-blue-400 to-blue-500 text-white 
                         rounded-xl font-bold text-lg hover:shadow-xl hover:shadow-blue-500/30 
                         transition-all duration-300 hover:-translate-y-0.5"
              >
                Submit Application
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Popup */}
      {isSuccessOpen && (
        <div className="fixed inset-0 bg-blue-900/50 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-12 max-w-md w-full text-center shadow-2xl shadow-blue-500/30">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full 
                          flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-500/30 
                          animate-pulse">
              <span className="text-white text-5xl font-bold">✓</span>
            </div>
            <h3 className="text-3xl font-bold text-blue-900 mb-4">Application Submitted!</h3>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Thank you for applying! Your application has been submitted successfully. 
              Our team will review your profile and contact you soon.
            </p>
            <button
              onClick={closeSuccessPopup}
              className="px-8 py-3 bg-gradient-to-r from-blue-400 to-blue-500 text-white 
                       rounded-xl font-bold hover:shadow-xl hover:shadow-blue-500/30 
                       transition-all duration-300 hover:-translate-y-0.5"
            >
              Got it!
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CareerPage;