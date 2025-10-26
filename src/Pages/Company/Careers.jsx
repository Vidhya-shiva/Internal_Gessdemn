import React, { useState } from 'react';
import career from '../../assets/career-banner.jpg'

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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="relative text-white py-20 px-6 text-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${career})`,
          }}
        >
          <div className="absolute inset-0"></div>
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Career Opportunities</h1>
          <p className="text-lg md:text-xl opacity-90">Join Gessdemn Global Services</p>
        </div>
      </header>

      {/* Intro Section */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="bg-white rounded-lg shadow-sm p-8 text-center border border-slate-200">
          <p className="text-base text-slate-700 leading-relaxed max-w-3xl mx-auto">
            At <strong className="text-blue-800">Gessdemn Global Services</strong>, we believe in innovation, teamwork, and growth.
            We're looking for passionate individuals who are eager to take on challenges, push boundaries, and build impactful digital solutions.
          </p>
        </div>
      </div>

      {/* Jobs Section */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-900 text-center mb-10">Open Positions</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map((job, index) => (
            <div
              key={index}
              onClick={() => openModal(job.title)}
              className="bg-white rounded-lg p-6 shadow-sm hover:shadow-lg 
                         transition-all duration-300 cursor-pointer hover:-translate-y-1 
                         border border-slate-200 hover:border-blue-800 
                         flex flex-col h-full"
            >
              <div className="flex-grow">
                <h3 className="text-xl font-bold text-blue-900 mb-4 min-h-[56px] flex items-center">{job.title}</h3>

                <div className="flex flex-wrap gap-2 mb-5">
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm">
                    {job.experience}
                  </span>
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm">
                    {job.location}
                  </span>
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm">
                    {job.type}
                  </span>
                </div>

                <div className="mb-4">
                  <h4 className="text-blue-800 font-semibold mb-3 text-sm">Requirements:</h4>
                  <ul className="space-y-2">
                    {job.requirements.map((req, i) => (
                      <li key={i} className="text-slate-600 text-sm flex items-start gap-2">
                        <span className="text-blue-800 mt-0.5">•</span>
                        <span className="flex-1">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {job.bonus && (
                  <div className="bg-blue-50 border-l-3 border-blue-800 rounded p-3 mb-4">
                    <p className="text-blue-900 text-sm">
                      <strong>Bonus:</strong> {job.bonus}
                    </p>
                  </div>
                )}
              </div>

              <button className="w-full mt-4 px-6 py-2.5 bg-blue-800 text-white 
                               rounded-lg font-semibold hover:bg-blue-900 
                               transition-colors duration-200">
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Application Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={closeModal}>
          <div className="bg-white rounded-lg p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
            onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-blue-900">Apply for {currentJob}</h2>
                <p className="text-slate-600 mt-1 text-sm">Fill in your details to apply</p>
              </div>
              <button onClick={closeModal}
                className="w-10 h-10 flex items-center justify-center rounded-full 
                               hover:bg-slate-100 text-slate-500 hover:text-blue-900 
                               transition-colors text-2xl font-bold">
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-blue-900 font-semibold mb-2 text-sm">Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg 
                           focus:border-blue-800 focus:outline-none focus:ring-2 
                           focus:ring-blue-800/20 transition-all"
                />
              </div>

              <div>
                <label className="block text-blue-900 font-semibold mb-2 text-sm">Email *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg 
                           focus:border-blue-800 focus:outline-none focus:ring-2 
                           focus:ring-blue-800/20 transition-all"
                />
              </div>

              <div>
                <label className="block text-blue-900 font-semibold mb-2 text-sm">Phone *</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg 
                           focus:border-blue-800 focus:outline-none focus:ring-2 
                           focus:ring-blue-800/20 transition-all"
                />
              </div>

              <div>
                <label className="block text-blue-900 font-semibold mb-2 text-sm">Experience *</label>
                <input
                  type="text"
                  required
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  placeholder="e.g., 2 years"
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg 
                           focus:border-blue-800 focus:outline-none focus:ring-2 
                           focus:ring-blue-800/20 transition-all"
                />
              </div>

              <div>
                <label className="block text-blue-900 font-semibold mb-2 text-sm">Why join us?</label>
                <textarea
                  value={formData.coverLetter}
                  onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                  placeholder="Tell us about yourself..."
                  rows={4}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg 
                           focus:border-blue-800 focus:outline-none focus:ring-2 
                           focus:ring-blue-800/20 transition-all resize-none"
                ></textarea>
              </div>

              <div>
                <label className="block text-blue-900 font-semibold mb-2 text-sm">Resume (PDF/DOC) *</label>
                <label className="block w-full px-4 py-3 bg-slate-50 
                                border-2 border-dashed border-slate-300 rounded-lg text-center 
                                cursor-pointer hover:bg-slate-100 hover:border-blue-800
                                transition-all text-slate-700">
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
                  <p className="text-slate-600 text-sm mt-2">Selected: <strong>{fileName}</strong></p>
                )}
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-blue-800 text-white 
                         rounded-lg font-semibold hover:bg-blue-900 
                         transition-colors duration-200"
              >
                Submit Application
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Success Popup */}
      {isSuccessOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-10 max-w-md w-full text-center shadow-xl">
            <div className="w-16 h-16 bg-blue-800 rounded-full 
                          flex items-center justify-center mx-auto mb-5">
              <span className="text-white text-3xl">✓</span>
            </div>
            <h3 className="text-2xl font-bold text-blue-900 mb-3">Application Submitted!</h3>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Thank you for applying! Your application has been submitted successfully.
              Our team will review your profile and contact you soon.
            </p>
            <button
              onClick={closeSuccessPopup}
              className="px-8 py-2.5 bg-blue-800 text-white 
                       rounded-lg font-semibold hover:bg-blue-900 
                       transition-colors duration-200"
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