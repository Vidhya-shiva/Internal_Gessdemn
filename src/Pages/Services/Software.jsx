import React from "react";

export default function SoftwareDevelopment() {
  return (
    <section className="bg-white text-gray-800">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 text-center px-6">
        <h1 className="text-4xl sm:text-5xl font-semibold mb-4">
          Software Development
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-blue-100">
          Building reliable, scalable, and intelligent software solutions that
          empower businesses to achieve digital excellence.
        </p>
      </div>

      {/* About Section */}
      <div className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-semibold text-blue-700 mb-6">
          Transforming Ideas into Functional Solutions
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
          At <span className="font-semibold text-blue-700">[Your Company Name]</span>, 
          we focus on delivering customized software designed to streamline processes,
          improve efficiency, and strengthen business performance. Our team ensures 
          every solution is built with precision, reliability, and scalability in mind.
        </p>
      </div>

      {/* Key Offerings */}
      <div className="bg-blue-50 py-16 px-6">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8 text-center">
          <div className="bg-white shadow-md rounded-2xl p-8 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-blue-700 mb-3">
              Custom Software Solutions
            </h3>
            <p className="text-gray-600">
              Tailor-made software built to match your exact business workflow,
              ensuring seamless integration and performance.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-2xl p-8 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-blue-700 mb-3">
              Enterprise Systems
            </h3>
            <p className="text-gray-600">
              Scalable and secure enterprise software that optimizes operations
              and supports your organization’s growth.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-2xl p-8 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-blue-700 mb-3">
              Software Maintenance
            </h3>
            <p className="text-gray-600">
              Continuous monitoring, updates, and optimization to keep your
              systems efficient, secure, and future-ready.
            </p>
          </div>
        </div>
      </div>

      {/* Approach Section */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-semibold text-blue-700 text-center mb-6">
          Our Approach
        </h2>
        <p className="text-gray-600 text-center max-w-3xl mx-auto mb-10">
          We follow a structured and transparent process to deliver solutions
          that meet expectations and exceed industry standards.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {[
            { step: "1. Analysis", desc: "Understanding client goals and defining clear requirements." },
            { step: "2. Design", desc: "Creating intuitive and efficient system architecture." },
            { step: "3. Development", desc: "Building secure, high-performance applications." },
            { step: "4. Deployment", desc: "Testing, delivery, and ongoing support post-launch." },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-blue-50 p-6 rounded-2xl shadow-sm hover:shadow-md transition"
            >
              <h4 className="font-semibold text-blue-700 mb-2">{item.step}</h4>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-blue-700 text-white py-16 text-center">
        <h2 className="text-3xl font-semibold mb-4">
          Let’s Build Something Exceptional Together
        </h2>
        <p className="text-blue-100 mb-8">
          Partner with us to create intelligent, future-ready software that drives business growth.
        </p>
        <a
          href="/company/contactus"
          className="bg-white text-blue-700 px-8 py-3 font-medium rounded-full hover:bg-blue-100 transition"
        >
          Get in Touch
        </a>
      </div>
    </section>
  );
}
