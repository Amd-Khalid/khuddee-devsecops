import type { NextPage } from 'next';
import Head from 'next/head';
import { useState } from 'react';
import { MapPinIcon, PhoneIcon, EnvelopeIcon, ClockIcon, TruckIcon, CheckCircleIcon, ArrowPathIcon, ChatBubbleLeftIcon } from '@heroicons/react/24/outline';
import ContactForm from '../components/ContactForm';

const Contact: NextPage = () => {
  const [activeTab, setActiveTab] = useState('contact');

  const contactInfo = [
    {
      icon: PhoneIcon,
      title: "Call Us",
      details: [
        "+92 312 8267366",
        "Available during cafe hours"
      ],
      action: "Call Now"
    },
    {
      icon: EnvelopeIcon,
      title: "Email Us",
      details: [
        "info@khudee.com",
        "We'll respond within 24 hours"
      ],
      action: "Send Email"
    },
    {
      icon: ClockIcon,
      title: "Cafe Hours",
      details: [
        "Saturday - Monday: 8:00 AM - 11:00 PM",
        "Wednesday - Friday: 8:00 AM - 11:00 PM",
        "Tuesday: Closed"
      ],
      action: "View Hours"
    }
  ];

  const faqs = [
    {
      question: "How can I place an order?",
      answer: "You can place orders through our website, by visiting our cafe, or by calling us directly. Online orders are processed within 24 hours."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept cash on delivery, bank transfers, and major credit cards. All online payments are processed securely."
    },
    {
      question: "Do you offer delivery services?",
      answer: "Yes, we offer delivery within Karachi. Delivery costs and times vary by location. Contact us for specific rates."
    },
    {
      question: "What is your return policy?",
      answer: "We offer a 30-day return policy for unused items in original condition. Food items may have different return terms."
    },
    {
      question: "Can I customize my order?",
      answer: "Yes, many of our menu items can be customized. Please contact us at least 2 hours in advance for custom orders."
    },
    {
      question: "Do you offer catering services?",
      answer: "Yes, we offer catering for events and special occasions. Please contact us for pricing and menu options."
    },
    {
      question: "Do you have vegetarian/vegan options?",
      answer: "Yes, we have a variety of vegetarian and vegan options available. Check our menu for current offerings."
    },
    {
      question: "How can I support Khudee Cafe's mission?",
      answer: "Every purchase supports our mission. You can also donate directly to KVTC or volunteer your time. Contact us to learn more about opportunities."
    }
  ];

  const deliveryInfo = [
    {
      icon: TruckIcon,
      title: "Local Delivery",
      description: "Free delivery within D.H.A. for orders over Rs. 2,000. Standard delivery: Rs. 200",
      timeframe: "30-60 minutes"
    },
    {
      icon: TruckIcon,
      title: "Karachi Delivery",
      description: "Delivery available throughout Karachi. Rates vary by location and order size.",
      timeframe: "1-2 hours"
    },
    {
      icon: TruckIcon,
      title: "Catering Delivery",
      description: "Special delivery service for catering orders and large events.",
      timeframe: "As scheduled"
    }
  ];

  return (
    <>
      <Head>
        <title>Contact & Support | Khudee Cafe - Get in Touch</title>
        <meta name="description" content="Contact Khudee Cafe for questions, support, or to learn more about our mission. We're here to help with orders, delivery, and more." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Contact & Support | Khudee Cafe" />
        <meta property="og:description" content="Get in touch with Khudee Cafe for support and information" />
      </Head>

      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary" />
          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
            <div className="max-w-3xl text-white">
              <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6 leading-tight">
                Get in Touch
              </h1>
              <p className="text-xl text-light leading-relaxed">
                Have questions? Need support? We're here to help with everything from orders to our mission.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Information Cards */}
        <section className="py-16 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 justify-center items-center">
              {contactInfo.map((info, index) => (
                <div key={index} className="card p-6 text-center hover-lift">
                  <div className="flex justify-center mb-4">
                    <info.icon className="w-12 h-12 text-accent" />
                  </div>
                  <h3 className="text-xl font-heading font-semibold mb-4 text-dark">
                    {info.title}
                  </h3>
                  <div className="space-y-2 mb-4">
                    {info.details.map((detail, i) => (
                      <p key={i} className="text-dark/70 text-sm">
                        {detail}
                      </p>
                    ))}
                  </div>
                  <button className="text-accent hover:text-accent/80 font-medium text-sm transition-colors">
                    {info.action}
                  </button>
                </div>
              ))}
            </div>

            {/* Tab Navigation */}
            <div className="flex flex-wrap gap-4 mb-12">
              <button
                onClick={() => setActiveTab('contact')}
                className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                  activeTab === 'contact'
                    ? 'bg-accent text-white'
                    : 'bg-light text-dark hover:bg-secondary'
                }`}
              >
                Contact Form
              </button>
              <button
                onClick={() => setActiveTab('faq')}
                className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                  activeTab === 'faq'
                    ? 'bg-accent text-white'
                    : 'bg-light text-dark hover:bg-secondary'
                }`}
              >
                FAQ
              </button>
              <button
                onClick={() => setActiveTab('delivery')}
                className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                  activeTab === 'delivery'
                    ? 'bg-accent text-white'
                    : 'bg-light text-dark hover:bg-secondary'
                }`}
              >
                Delivery Info
              </button>
            </div>

            {/* Tab Content */}
            <div className="min-h-[600px]">
              {/* Contact Form Tab */}
              {activeTab === 'contact' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div>
                    <h2 className="text-3xl font-heading font-bold mb-6 text-dark">
                      Send us a Message
                    </h2>
                    <p className="text-dark/70 mb-8 leading-relaxed">
                      Have a question about our menu, mission, or need support? 
                      Fill out the form and we'll get back to you within 24 hours.
                    </p>
                    <ContactForm />
                  </div>
                  <div>
                    <h2 className="text-3xl font-heading font-bold mb-6 text-dark">
                      Visit Our Cafe
                    </h2>
                    <div className="card p-6 mb-6">
                      <div className="flex items-start space-x-3 mb-4">
                        <MapPinIcon className="w-6 h-6 text-accent mt-1" />
                        <div>
                          <h3 className="font-semibold text-dark">Cafe Location</h3>
                          <p className="text-dark/70">
                            Plot 10 Commercial Ave, D.H.A. Phase 4<br />
                            Defence Housing Authority, Karachi, 75500<br />
                            Pakistan
                          </p>
                        </div>
                      </div>
                      <button className="btn-primary w-full">
                        Get Directions
                      </button>
                    </div>
                    <div className="w-full h-64 rounded-lg overflow-hidden">
                      <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d28969.10747818209!2d67.056479!3d24.824939!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33d0014362f75%3A0xd6ec8ffd9d7684c4!2sKHUDEE-%20Bakery%20%26%20Cafe%20by%20KVTC!5e0!3m2!1sen!2sus!4v1749993795904!5m2!1sen!2sus" 
                        width="100%" 
                        height="100%" 
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* FAQ Tab */}
              {activeTab === 'faq' && (
                <div>
                  <h2 className="text-3xl font-heading font-bold mb-6 text-dark">
                    Frequently Asked Questions
                  </h2>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {faqs.map((faq, index) => (
                      <div key={index} className="card p-6 hover-lift">
                        <h3 className="text-lg font-heading font-semibold mb-3 text-dark">
                          {faq.question}
                        </h3>
                        <p className="text-dark/70 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Delivery Tab */}
              {activeTab === 'delivery' && (
                <div>
                  <h2 className="text-3xl font-heading font-bold mb-6 text-dark">
                    Delivery Information
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    {deliveryInfo.map((info, index) => (
                      <div key={index} className="card p-6 text-center hover-lift">
                        <div className="flex justify-center mb-4">
                          <info.icon className="w-12 h-12 text-accent" />
                        </div>
                        <h3 className="text-xl font-heading font-semibold mb-3 text-dark">
                          {info.title}
                        </h3>
                        <p className="text-dark/70 mb-4 leading-relaxed">
                          {info.description}
                        </p>
                        <div className="bg-light px-4 py-2 rounded-lg">
                          <span className="text-sm font-medium text-dark">
                            {info.timeframe}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="card p-8">
                    <h3 className="text-2xl font-heading font-semibold mb-6 text-dark">
                      Delivery Policies
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="font-semibold text-dark mb-3">Order Processing</h4>
                        <ul className="space-y-2 text-dark/70">
                          <li>• Orders placed before 2 PM are processed same day</li>
                          <li>• Custom orders may take 2-3 hours</li>
                          <li>• You'll receive delivery updates via SMS</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-dark mb-3">Delivery Areas</h4>
                        <ul className="space-y-2 text-dark/70">
                          <li>• Free delivery within D.H.A. for orders over Rs. 2,000</li>
                          <li>• Standard delivery fee: Rs. 200 for other areas</li>
                          <li>• Catering delivery available for events</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Contact; 