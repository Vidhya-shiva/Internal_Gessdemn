import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaFileContract, FaExclamationTriangle, FaUserCheck, FaShieldAlt, FaGavel } from 'react-icons/fa';

const TermsAndConditions = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link 
            to="/" 
            className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4 transition-colors duration-300"
          >
            <FaArrowLeft className="mr-2" />
            Back to Home
          </Link>
          <div className="flex items-center mb-4">
            <FaFileContract className="text-3xl text-blue-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-900">Terms and Conditions</h1>
          </div>
          <p className="text-gray-600 text-lg">
            Last updated: December 2023
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Introduction */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">1. Introduction</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Welcome to Gessdemn Global Services ("Company," "we," "our," "us"). These Terms and Conditions 
              govern your use of our website located at www.gessdemn.com and our services. By accessing or using 
              our website and services, you agree to be bound by these Terms and Conditions.
            </p>
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
              <div className="flex items-start">
                <FaExclamationTriangle className="text-yellow-500 mt-1 mr-3 flex-shrink-0" />
                <p className="text-yellow-700">
                  <strong>Important:</strong> Please read these Terms and Conditions carefully before using our website or services. 
                  If you disagree with any part of these terms, you may not access our website or use our services.
                </p>
              </div>
            </div>
          </section>

          {/* Services Description */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">2. Services Description</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Gessdemn Global Services provides comprehensive IT solutions including:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 ml-4">
              <li>Software Development and Custom Applications</li>
              <li>Mobile App Development (iOS & Android)</li>
              <li>Web Development and E-commerce Solutions</li>
              <li>Search Engine Optimization (SEO) and Digital Marketing</li>
              <li>Business Process Outsourcing (BPO) Services</li>
              <li>IT Consulting and Technical Support</li>
              <li>Cloud Solutions and Infrastructure Management</li>
            </ul>
          </section>

          {/* User Responsibilities */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
              <FaUserCheck className="text-green-500 mr-2" />
              3. User Responsibilities
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              By using our services, you agree to:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 ml-4">
              <li>Provide accurate and complete information when registering or using our services</li>
              <li>Maintain the confidentiality of your account credentials</li>
              <li>Use our services only for lawful purposes</li>
              <li>Not engage in any activity that disrupts or interferes with our services</li>
              <li>Not attempt to gain unauthorized access to our systems or other users' accounts</li>
              <li>Comply with all applicable laws and regulations</li>
            </ul>
          </section>

          {/* Intellectual Property */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">4. Intellectual Property Rights</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              All content, features, and functionality available on our website and through our services, including 
              but not limited to text, graphics, logos, images, and software, are the exclusive property of Gessdemn 
              Global Services and are protected by international copyright, trademark, and other intellectual property laws.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              You may not:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 ml-4">
              <li>Copy, modify, or create derivative works of our content</li>
              <li>Use our trademarks or logos without prior written permission</li>
              <li>Reverse engineer, decompile, or disassemble any software provided through our services</li>
              <li>Remove any copyright or other proprietary notices from our content</li>
            </ul>
          </section>

          {/* Service Payments */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">5. Service Payments and Billing</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              For paid services:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 ml-4">
              <li>All fees are quoted in the currency specified during the ordering process</li>
              <li>Payment must be made according to the terms specified in your service agreement</li>
              <li>We reserve the right to change our pricing with 30 days' notice to existing clients</li>
              <li>Late payments may result in service suspension or termination</li>
              <li>Refund policies are outlined in individual service agreements</li>
            </ul>
          </section>

          {/* Privacy and Data Protection */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
              <FaShieldAlt className="text-blue-500 mr-2" />
              6. Privacy and Data Protection
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Your privacy is important to us. Please review our 
              <Link to="/privacy-policy" className="text-blue-600 hover:text-blue-800 mx-1">
                Privacy Policy
              </Link>
              which explains how we collect, use, and protect your personal information.
            </p>
          </section>

          {/* Limitation of Liability */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">7. Limitation of Liability</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              To the maximum extent permitted by law, Gessdemn Global Services shall not be liable for:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2 ml-4">
              <li>Any indirect, incidental, special, consequential, or punitive damages</li>
              <li>Loss of profits, data, business, or goodwill</li>
              <li>Service interruptions or delays beyond our reasonable control</li>
              <li>Third-party actions or content</li>
              <li>Security breaches resulting from user negligence</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              Our total liability for any claims under these terms shall not exceed the amount paid by you 
              for the services in the six months preceding the claim.
            </p>
          </section>

          {/* Termination */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">8. Termination</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We may terminate or suspend your access to our services immediately, without prior notice or liability, 
              for any reason whatsoever, including without limitation if you breach these Terms and Conditions.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Upon termination, your right to use our services will cease immediately. All provisions of these Terms 
              which by their nature should survive termination shall survive, including ownership provisions, 
              warranty disclaimers, and limitations of liability.
            </p>
          </section>

          {/* Governing Law */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
              <FaGavel className="text-gray-600 mr-2" />
              9. Governing Law
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              These Terms and Conditions shall be governed and construed in accordance with the laws of [Your Country/State], 
              without regard to its conflict of law provisions.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Any disputes arising from these Terms and Conditions or your use of our services shall be subject to the 
              exclusive jurisdiction of the courts located in [Your City/Region].
            </p>
          </section>

          {/* Changes to Terms */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">10. Changes to Terms and Conditions</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We reserve the right, at our sole discretion, to modify or replace these Terms and Conditions at any time. 
              If a revision is material, we will provide at least 30 days' notice prior to any new terms taking effect.
            </p>
            <p className="text-gray-700 leading-relaxed">
              By continuing to access or use our services after any revisions become effective, you agree to be bound 
              by the revised terms. If you do not agree to the new terms, you must stop using our services.
            </p>
          </section>

          {/* Contact Information */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">11. Contact Information</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              If you have any questions about these Terms and Conditions, please contact us at:
            </p>
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <p className="text-gray-700 mb-2">
                <strong>Gessdemn Global Services</strong>
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Email:</strong> legal@gessdemn.com
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Website:</strong> www.gessdemn.com
              </p>
              <p className="text-gray-700">
                <strong>Business Hours:</strong> Monday - Friday, 9:00 AM - 6:00 PM
              </p>
            </div>
          </section>

          {/* Acceptance */}
          <section className="text-center pt-6 border-t border-gray-200">
            <p className="text-gray-600 text-sm">
              By using our website and services, you acknowledge that you have read, understood, and agree to be 
              bound by these Terms and Conditions.
            </p>
          </section>
        </div>

        {/* Quick Links */}
        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          <Link 
            to="/privacy-policy" 
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300"
          >
            Privacy Policy
          </Link>
          <Link 
            to="/" 
            className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-300"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;