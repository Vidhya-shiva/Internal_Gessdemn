import React, { useState, useEffect } from 'react';
import { X, Send, User, Phone, Mail, MessageSquare } from 'lucide-react';
import yourImage from '../../assets/Contact_us.png';

const Connect = ({ autoOpen = false }) => {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        number: '',
        email: '',
        service: ''
    });

    // Auto-open form when component mounts if autoOpen prop is true and user hasn't closed it before
    useEffect(() => {
        if (autoOpen) {
            const hasClosedPopup = sessionStorage.getItem('formPopupClosed');
            if (!hasClosedPopup) {
                setIsFormOpen(true);
            }
        }
    }, [autoOpen]);

    const services = [
        'Web Development',
        'Mobile App Development',
        'UI/UX Design',
        'Digital Marketing',
        'Cloud Services',
        'IT Consulting',
        'E-commerce Solutions',
        'Custom Software Development'
    ];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleCloseForm = () => {
        setIsFormOpen(false);
        sessionStorage.setItem('formPopupClosed', 'true');
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.name || !formData.number || !formData.email || !formData.service) {
            alert('Please fill all fields');
            return;
        }

        const message = `*New Service Inquiry*%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.number}%0A*Email:* ${formData.email}%0A*Service Required:* ${formData.service}%0A%0AThank you for contacting Gessdemn Global Services!`;
        const whatsappURL = `https://wa.me/919043405419?text=${message}`;

        window.open(whatsappURL, '_blank');

        setFormData({ name: '', number: '', email: '', service: '' });
        setIsFormOpen(false);
        sessionStorage.setItem('formPopupClosed', 'true');
    };

    return (
        <div className="bg-gradient-to-br from-blue-50 via-white to-blue-50 px-4">
            {/* Hero Section */}
            <section className="w-full max-w-6xl mx-auto text-center py-12">
                <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                    Let's Build Something
                    <span className="text-blue-600"> Amazing Together</span>
                </h1>

                <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
                    Ready to transform your ideas into reality? Get in touch with us and let's start your journey to success.
                </p>

                <button
                    onClick={() => setIsFormOpen(true)}
                    className="inline-flex items-center space-x-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-10 py-5 rounded-full transition-all shadow-lg hover:shadow-xl hover:scale-105 text-lg"
                >
                    <span>Get Started</span>
                    <Send size={22} />
                </button>
            </section>

            {/* Form Modal - Simple & Professional */}
            {isFormOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden">
                        <div className="flex flex-col md:flex-row h-full">
                            {/* Left Side - Form */}
                            <div className="w-full md:w-1/2 p-8 md:p-12 relative">
                                <button
                                    onClick={handleCloseForm}
                                    className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    <X size={24} />
                                </button>

                                <div className="mb-8">
                                    <h2 className="text-3xl font-bold text-gray-900 mb-3">
                                        Build Your App in just 2 Weeks
                                    </h2>
                                    <p className="text-gray-600">
                                        Leave your details and one of our experts will contact you soon
                                    </p>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-5">
                                    {/* Name Field */}
                                    <div>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            placeholder="Full Name*"
                                            className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-blue-600 focus:outline-none transition-colors text-gray-700 bg-transparent"
                                            required
                                        />
                                    </div>

                                    {/* Email Field */}
                                    <div>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            placeholder="Email Address*"
                                            className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-blue-600 focus:outline-none transition-colors text-gray-700 bg-transparent"
                                            required
                                        />
                                    </div>

                                    {/* Phone Field */}
                                    <div>
                                        <input
                                            type="tel"
                                            name="number"
                                            value={formData.number}
                                            onChange={handleInputChange}
                                            placeholder="Mobile Number*"
                                            className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-blue-600 focus:outline-none transition-colors text-gray-700 bg-transparent"
                                            required
                                        />
                                    </div>

                                    {/* Service Field */}
                                    <div>
                                        <select
                                            name="service"
                                            value={formData.service}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-blue-600 focus:outline-none transition-colors text-gray-700 bg-transparent"
                                            required
                                        >
                                            <option value="">Select Service*</option>
                                            {services.map((service, index) => (
                                                <option key={index} value={service}>
                                                    {service}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-4 rounded-full transition-all shadow-md hover:shadow-lg mt-8 flex items-center justify-center space-x-2"
                                    >
                                        <span>Submit</span>
                                        <Send size={18} />
                                    </button>

                                    <p className="text-sm text-gray-500 text-center mt-4 flex items-center justify-center">
                                        <span className="mr-1">🔒</span>
                                        We hate spam, and we respect your privacy.
                                    </p>
                                </form>
                            </div>

                            {/* Right Side - Image */}
                            <div className="hidden md:block w-1/2 bg-gradient-to-br from-blue-400 to-blue-600 p-12 relative overflow-hidden">
                                <div className="absolute inset-0 bg-blue-500/20"></div>
                                <div className="relative z-10 h-full flex flex-col items-center justify-center">
                                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center">
                                        <div className="w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden shadow-2xl border-4 border-white/30">
                                            <img
                                                src={yourImage}
                                                alt="Expert Solutions"
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <h3 className="text-2xl font-bold text-white mb-3">
                                            Expert Solutions
                                        </h3>
                                        <p className="text-blue-100">
                                            Transform your ideas into powerful digital solutions with our expert team
                                        </p>
                                    </div>

                                    {/* Decorative elements */}
                                    <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
                                    <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Connect;