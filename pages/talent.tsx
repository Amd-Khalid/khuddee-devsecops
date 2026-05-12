import type { NextPage } from 'next';
import Head from 'next/head';
import { useState } from 'react';
import { motion, Variants } from 'framer-motion';
import Image from 'next/image';
import { CheckCircleIcon, PhoneIcon, EnvelopeIcon, MapPinIcon } from '@heroicons/react/24/outline';

const whyHire = [
  {
    icon: <CheckCircleIcon className="w-7 h-7 text-accent" />,
    text: 'Specialized culinary training and certification',
  },
  {
    icon: <CheckCircleIcon className="w-7 h-7 text-accent" />,
    text: 'Proven work ethic and reliability',
  },
  {
    icon: <CheckCircleIcon className="w-7 h-7 text-accent" />,
    text: 'Diverse skill sets and specializations',
  },
  {
    icon: <CheckCircleIcon className="w-7 h-7 text-accent" />,
    text: 'Ongoing support and mentorship',
  },
];

const Talent: NextPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    position: '',
    location: '',
    startDate: '',
    duration: '',
    requirements: '',
    budget: '',
    additionalInfo: ''
  });

  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus('idle');
    setSubmitMessage('');
    try {
      const res = await fetch('/api/talent/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok) {
        setSubmitStatus('success');
        setSubmitMessage('Thank you for your interest! We will contact you soon.');
        setFormData({
          name: '', email: '', phone: '', company: '', position: '', location: '', startDate: '', duration: '', requirements: '', budget: '', additionalInfo: ''
        });
      } else {
        setSubmitStatus('error');
        setSubmitMessage(data.message || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      setSubmitStatus('error');
      setSubmitMessage('Something went wrong. Please try again.');
    }
  };

  // Animation variants
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.7, type: 'spring' as const }
    })
  };

  return (
    <>
      <Head>
        <title>Talent & Hiring | Khudee Cafe</title>
        <meta name="description" content="Hire talented KVTC graduates for your culinary team. Discover our success stories and bring inclusion to your kitchen." />
      </Head>
      <main className="min-h-screen bg-light">
        {/* Hero Section */}
        <motion.section
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary" />
          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 flex flex-col items-center">
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-white text-center drop-shadow-lg">Talent & Success</h1>
            <p className="text-lg text-white/90 max-w-2xl text-center mb-2">Discover the journey of our KVTC graduates and hire talented individuals with cognitive disabilities for your culinary team.</p>
          </div>
        </motion.section>

        {/* Success Story Card */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
          className="py-12"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
            <motion.div
              className="bg-white rounded-3xl shadow-2xl p-0 max-w-3xl w-full flex flex-col md:flex-row items-center border border-gray-100 overflow-hidden group hover:shadow-accent/30 transition-shadow duration-300"
              whileHover={{ scale: 1.015 }}
            >
              {/* Photo */}
              <div className="relative w-full md:w-1/2 h-64 md:h-80 flex-shrink-0">
                <Image
                  src="/images/Khudee Cafe Interior.jpg"
                  alt="Ahmed Hassan at Khudee Cafe"
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/40 via-transparent to-transparent" />
              </div>
              {/* Text */}
              <div className="flex-1 p-8 flex flex-col justify-center">
                <h3 className="text-2xl font-heading font-bold text-dark mb-1">Ahmed Hassan</h3>
                <p className="text-accent font-medium mb-3">Senior Chef Assistant</p>
                <p className="text-dark/80 leading-relaxed mb-2">
                  Ahmed joined KVTC's culinary training program in 2020. Through specialized training, he developed culinary skills, confidence, and teamwork.
                </p>
                <p className="text-dark/80 leading-relaxed mb-2">
                  Today, Ahmed is a valued member of Khudee Cafe, specializing in pastry and customer service. His dedication and attention to detail make him essential to our kitchen.
                </p>
                <p className="italic text-accent font-medium">"Working at Khudee Cafe has given me purpose and independence. This job has changed my life."</p>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Why Hire Us Tiles */}
        <section className="py-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-heading font-bold text-dark text-center mb-8">Why Hire KVTC Graduates?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {whyHire.map((item, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center border border-gray-100">
                  <div className="mb-3">{item.icon}</div>
                  <span className="text-dark/80 font-medium text-base">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Hiring Form */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="py-12 bg-light"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
            <motion.div
              className="bg-white rounded-3xl shadow-2xl p-8 max-w-3xl w-full border border-gray-100"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, type: 'spring' as const }}
            >
              <h2 className="text-2xl font-heading font-bold text-dark mb-6 text-center">Hire Our Talented Team</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-dark mb-2">Full Name *</label>
                    <input type="text" name="name" value={formData.name} onChange={handleInputChange} required className="form-input" placeholder="Enter your full name" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-dark mb-2">Email Address *</label>
                    <input type="email" name="email" value={formData.email} onChange={handleInputChange} required className="form-input" placeholder="Enter your email" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-dark mb-2">Phone Number *</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required className="form-input" placeholder="Enter your phone number" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-dark mb-2">Company/Organization</label>
                    <input type="text" name="company" value={formData.company} onChange={handleInputChange} className="form-input" placeholder="Enter company name" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-dark mb-2">Position Title *</label>
                    <input type="text" name="position" value={formData.position} onChange={handleInputChange} required className="form-input" placeholder="e.g., Chef, Sous Chef" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-dark mb-2">Work Location *</label>
                    <input type="text" name="location" value={formData.location} onChange={handleInputChange} required className="form-input" placeholder="Enter work location" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-dark mb-2">Start Date *</label>
                    <input type="date" name="startDate" value={formData.startDate} onChange={handleInputChange} required className="form-input" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-dark mb-2">Duration</label>
                    <select name="duration" value={formData.duration} onChange={handleInputChange} className="form-select">
                      <option value="">Select duration</option>
                      <option value="temporary">Temporary (1-3 months)</option>
                      <option value="contract">Contract (3-12 months)</option>
                      <option value="permanent">Permanent</option>
                      <option value="part-time">Part-time</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-dark mb-2">Specific Requirements *</label>
                  <textarea name="requirements" value={formData.requirements} onChange={handleInputChange} required rows={3} className="form-textarea" placeholder="Describe the specific skills, experience, and requirements for this position..." />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-dark mb-2">Budget Range</label>
                    <select name="budget" value={formData.budget} onChange={handleInputChange} className="form-select">
                      <option value="">Select budget range</option>
                      <option value="25k-50k">Rs. 25,000 - 50,000</option>
                      <option value="50k-75k">Rs. 50,000 - 75,000</option>
                      <option value="75k-100k">Rs. 75,000 - 100,000</option>
                      <option value="100k+">Rs. 100,000+</option>
                      <option value="negotiable">Negotiable</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-dark mb-2">Additional Information</label>
                  <textarea name="additionalInfo" value={formData.additionalInfo} onChange={handleInputChange} rows={2} className="form-textarea" placeholder="Any additional information about your organization, work environment, or specific needs..." />
                </div>
                <div className="text-center">
                  <button type="submit" className="btn-primary text-lg px-8 py-4">Submit Hiring Request</button>
                  {submitStatus === 'success' && (
                    <div className="mt-4 text-green-600 font-semibold">{submitMessage}</div>
                  )}
                  {submitStatus === 'error' && (
                    <div className="mt-4 text-red-600 font-semibold">{submitMessage}</div>
                  )}
                </div>
              </form>
            </motion.div>
          </div>
        </motion.section>
      </main>
    </>
  );
};

export default Talent; 