import React, { useState } from 'react';
import { Eye, Calendar, ChevronRight, Clock, Briefcase, Brain } from 'lucide-react';

const BlogPage = () => {
  const [expandedBlog, setExpandedBlog] = useState(null);
  const [views, setViews] = useState({ 1: 12543, 2: 18921 });

  const blogs = [
    {
      id: 1,
      title: "LinkedIn in 2025: How the Platform is Redefining Jobs and Career Growth",
      author: "Sarah Johnson",
      role: "Career Strategy Expert",
      date: "Oct 25, 2025",
      category: "Career",
      readTime: "8 min read",
      color: "#1b4c87",
      icon: Briefcase,
      preview: "In 2025, LinkedIn has evolved far beyond a networking site. It has become a global job ecosystem, blending professional connections, AI-driven hiring, and skill development in one platform...",
      images: [
        { url: "https://images.unsplash.com/photo-1611944212129-29977ae1398c?w=400&h=300&fit=crop", caption: "Professional networking" },
        { url: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop", caption: "Career development" },
        { url: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop", caption: "Job opportunities" }
      ],
      content: [
        {
          heading: "The Evolution of LinkedIn Jobs",
          text: "Since its launch, LinkedIn has always focused on connecting professionals. But in 2025, it's not just about posting resumes—it's about showcasing your entire career identity. Recruiters now rely on LinkedIn's AI-powered job recommendations, which match candidates based on real-time skill analysis, work history, and behavioral insights.\n\nLinkedIn's Smart Match Algorithm has redefined how hiring works. It not only helps companies discover the right talent faster but also assists job seekers in finding roles aligned with their passions, preferred work models, and career goals."
        },
        {
          heading: "AI-Powered Recruitment and Personal Branding",
          text: "Artificial Intelligence has taken the lead in recruitment. LinkedIn's Recruiter 2025 tools use predictive analytics to assess candidate potential, cultural fit, and growth capability. Meanwhile, professionals are focusing more on personal branding—optimizing profiles with SEO-driven headlines, featured content, and keyword-rich skill tags to rank higher in recruiter searches.\n\nThe rise of LinkedIn Creator Mode and AI-assisted post suggestions has also made it easier for users to share industry insights, build thought leadership, and attract job offers directly through their content."
        },
        {
          heading: "The Rise of Skill-Based Hiring",
          text: "Gone are the days when degrees alone decided your career path. In 2025, skill-based hiring dominates LinkedIn's job ecosystem. Companies now prioritize verified skills, micro-certifications, and LinkedIn Learning achievements over traditional qualifications.\n\nProfessionals who continuously update their skill profiles have a higher chance of being discovered by recruiters. LinkedIn's Skill Graph now connects skills with career opportunities, guiding users toward trending job roles and in-demand expertise areas."
        },
        {
          heading: "Freelancing and Remote Work Opportunities",
          text: "The future of work is flexible—and LinkedIn reflects that. Remote jobs, contract roles, and freelance projects are now integrated into the LinkedIn Job Marketplace. With advanced filters for hybrid and remote preferences, professionals can choose projects across borders. The platform's verified payment system and work portfolio features help freelancers showcase their credibility and attract clients globally."
        }
      ]
    },
    {
      id: 2,
      title: "AI in 2025: How Artificial Intelligence Is Transforming Every Industry",
      author: "Michael Chen",
      role: "AI Technology Analyst",
      date: "Oct 24, 2025",
      category: "Technology",
      readTime: "10 min read",
      color: "#1b4c87",
      icon: Brain,
      preview: "In 2025, Artificial Intelligence is no longer a futuristic buzzword—it's a driving force behind the world's most advanced innovations. From healthcare and finance to education and entertainment...",
      images: [
        { url: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop", caption: "AI innovation" },
        { url: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop", caption: "Healthcare technology" },
        { url: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=300&fit=crop", caption: "Future technology" }
      ],
      content: [
        {
          heading: "The Evolution of AI in 2025",
          text: "AI has evolved beyond automation. Today's AI systems understand context, emotion, and intent, making them more human-like and reliable. Tools like ChatGPT, Gemini, and Claude have set a new benchmark for communication and creativity, while AI copilots assist developers, marketers, and designers in real time.\n\nThe major shift in 2025 is not just technological—it's strategic. Companies are integrating AI into their core business operations instead of treating it as an optional tool. This means better decision-making, faster innovation, and smarter resource management."
        },
        {
          heading: "AI in Healthcare: Precision and Personalization",
          text: "The healthcare industry has witnessed a massive leap through AI-powered diagnostics and predictive analytics. Machine learning models now detect diseases earlier than traditional methods, while AI-assisted surgeries ensure higher precision with lower risk.\n\nWearable devices, powered by AI algorithms, continuously monitor heart rate, sleep patterns, and stress levels, sending early alerts to users and doctors. In 2025, healthcare is no longer reactive—it's predictive and preventive."
        },
        {
          heading: "AI in Finance: Smarter Decisions and Safer Systems",
          text: "AI is transforming finance into a data-driven powerhouse. Intelligent algorithms now analyze vast financial data sets in seconds, helping businesses detect fraud, manage risks, and automate trading.\n\nRobo-advisors are guiding investors with real-time insights, while banks use AI chatbots to provide 24/7 customer support. With AI monitoring every transaction, financial security is stronger than ever, making digital banking safer and more efficient."
        },
        {
          heading: "AI in Manufacturing: The Smart Factory Era",
          text: "Manufacturing in 2025 is powered by AI and the Internet of Things (IoT). Smart factories use predictive maintenance to prevent machinery breakdowns and minimize downtime. Robots equipped with computer vision perform quality checks faster and more accurately than humans.\n\nThis level of automation leads to cost savings, zero defects, and higher productivity, helping industries achieve sustainability goals without compromising performance."
        }
      ]
    }
  ];

  const handleBlogClick = (blogId) => {
    if (expandedBlog === blogId) {
      setExpandedBlog(null);
    } else {
      setExpandedBlog(blogId);
      setViews(prev => ({ ...prev, [blogId]: prev[blogId] + 1 }));
    }
  };

  const currentImages = expandedBlog 
    ? blogs.find(b => b.id === expandedBlog)?.images 
    : [
        { url: "https://images.unsplash.com/photo-1611944212129-29977ae1398c?w=400&h=300&fit=crop", caption: "Professional networking" },
        { url: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop", caption: "AI technology" }
      ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-xl font-semibold text-[#1b4c87]">Insights</div>
          <div className="text-sm text-gray-600">Technology & Career</div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Blog List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              {blogs.map((blog, index) => (
                <div
                  key={blog.id}
                  className={`p-8 cursor-pointer transition-colors ${
                    index !== blogs.length - 1 ? 'border-b border-gray-200' : ''
                  } ${
                    expandedBlog === blog.id 
                      ? blog.color === 'blue' ? 'bg-#1b4c87' : 'bg-purple-50'
                      : 'hover:bg-gray-50'
                  }`}
                  onClick={() => handleBlogClick(blog.id)}
                >
                  {/* Category Badge */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                      blog.color === '#1b4c87' 
                        ? 'bg-[#1b4c87] text-white' 
                        : 'bg-purple-100 text-purple-700'
                    }`}>
                      {React.createElement(blog.icon, { className: 'w-3.5 h-3.5' })}
                      <span>{blog.category}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{blog.readTime}</span>
                    </div>
                  </div>

                  {/* Author */}
                  <div className="flex items-center gap-3 mb-4">
                    <img
                      src={`https://ui-avatars.com/api/?name=${blog.author.replace(' ', '+')}&background=${blog.color === '#1b4c87' ? '2563eb' : '7c3aed'}&color=fff&size=100`}
                      alt={blog.author}
                      className="w-11 h-11 rounded-full"
                    />
                    <div>
                      <div className="text-sm font-medium text-gray-900">{blog.author}</div>
                      <div className="text-xs text-gray-500">{blog.role}</div>
                    </div>
                  </div>

                  {/* Title */}
                  <h2 className="text-2xl font-semibold text-gray-900 mb-3 leading-tight">
                    {blog.title}
                  </h2>

                  {/* Preview */}
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {blog.preview}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-6 text-sm text-gray-500">
                    <div className="flex items-center gap-1.5">
                      <Eye className="w-4 h-4" />
                      <span>{views[blog.id].toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      <span>{blog.date}</span>
                    </div>
                  </div>

                  {/* Read More */}
                  <div className={`flex items-center gap-1 font-medium text-sm mt-4 group ${
                    blog.color === '#1b4c87' ? 'text-[#1b4c87]' : 'text-purple-600'
                  }`}>
                    <span>{expandedBlog === blog.id ? 'Show less' : 'Read full article'}</span>
                    <ChevronRight className={`w-4 h-4 transition-transform ${expandedBlog === blog.id ? 'rotate-90' : 'group-hover:translate-x-1'}`} />
                  </div>

                  {/* Full Content */}
                  {expandedBlog === blog.id && (
                    <div className="mt-6 pt-6 border-t border-gray-200 space-y-6">
                      {blog.content.map((section, idx) => (
                        <div key={idx}>
                          <h3 className="text-lg font-semibold text-gray-900 mb-3">
                            {section.heading}
                          </h3>
                          {section.text.split('\n\n').map((para, pIdx) => (
                            <p key={pIdx} className="text-gray-600 leading-relaxed mb-3">
                              {para}
                            </p>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Images Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 px-1">Related Images</h3>
              {currentImages.map((img, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-lg overflow-hidden border border-gray-200 hover:shadow-md transition-shadow"
                >
                  <img
                    src={img.url}
                    alt={img.caption}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <p className="text-sm text-gray-600">{img.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;