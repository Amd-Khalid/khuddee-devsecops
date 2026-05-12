import { useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import { motion, Variants } from 'framer-motion';

type PaymentMethod = 'easypaisa' | 'jazzcash' | 'card';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, type: 'spring' as const }
  })
};

export default function Donate() {
  const [activeTab, setActiveTab] = useState('donate');
  const [donationAmount, setDonationAmount] = useState<number | ''>('');
  const [customAmount, setCustomAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('easypaisa');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    easypaisaNumber: '',
    jazzcashNumber: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your donation! This is a demo - no actual payment will be processed.');
  };

  const presetAmounts = [500, 1000, 2000, 5000];

  // Impact cards data
  const impactCards = [
    {
      title: 'Training Programs',
      description: 'Your donation helps provide vocational training in food preparation, customer service, and cash handling for individuals with cognitive disabilities. This training empowers them with valuable skills and confidence.'
    },
    {
      title: 'Equipment & Resources',
      description: 'Support the purchase of training materials, kitchen equipment, and learning resources needed for our vocational programs. These tools are essential for creating a professional learning environment.'
    },
    {
      title: 'Professional Development',
      description: 'Help fund professional development opportunities for our trainees, including certifications and specialized training. This ensures they receive comprehensive education and stay current with industry standards.'
    },
    {
      title: 'Community Integration',
      description: 'Your support helps create opportunities for social interaction and community integration, fostering a more inclusive society where everyone can contribute and thrive.'
    }
  ];

  // FAQ data
  const faqs = [
    {
      question: 'Is my donation tax-deductible?',
      answer: 'Yes, all donations to Khudee Cafe (KVTC) are tax-deductible as per local regulations.'
    },
    {
      question: 'How will my donation be used?',
      answer: 'Your donation directly funds training, equipment, and community programs for individuals with cognitive disabilities.'
    },
    {
      question: 'Can I make a recurring donation?',
      answer: 'Currently, we accept one-time donations. For recurring support, please contact us.'
    },
    {
      question: 'Will I receive a receipt?',
      answer: 'Yes, you will receive a digital receipt at the email address you provide.'
    },
    {
      question: "Can I donate in someone's name?",
      answer: 'Absolutely! Please mention this in your email after donating.'
    },
    {
      question: 'How can I sponsor an event or program?',
      answer: 'Please use the "Other Ways to Help" tab or contact us directly for sponsorship opportunities.'
    }
  ];

  // Other ways to help
  const otherWays = [
    {
      title: 'Volunteer',
      description: 'Join our team as a volunteer and help us create a more inclusive community. Opportunities available in training, events, and outreach.'
    },
    {
      title: 'Corporate Sponsorship',
      description: 'Partner with us for events, training programs, or equipment upgrades. Corporate sponsors receive recognition and impact reports.'
    },
    {
      title: 'In-Kind Donations',
      description: 'Donate equipment, supplies, or services to support our mission. Contact us for our current needs list.'
    },
    {
      title: 'Spread the Word',
      description: 'Share our story on social media and help us reach more supporters. Every share makes a difference!'
    }
  ];

  return (
    <>
      <Head>
        <title>Donate | Khudee Cafe</title>
        <meta name="description" content="Support our cause by making a donation." />
      </Head>

      <main className="min-h-screen">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          {/* Hero Section */}
          <section className="relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary" />
            <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
              <div className="max-w-3xl text-white">
                <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6 leading-tight">
                  Support Empowerment Through Action
                </h1>
                <p className="text-xl text-light leading-relaxed">
                  Your donation sustains and grows this one-of-a-kind vocational café, directly funding skills development, operational training, and long-term opportunities for our trainees.
                </p>
              </div>
            </div>
          </section>

          {/* Impact Cards */}
          <section className="py-16 sm:py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                {impactCards.map((card, idx) => (
                  <div
                    key={idx}
                    className="card p-6 text-center hover-lift"
                  >
                    <h3 className="text-xl font-heading font-semibold mb-4 text-dark">
                      {card.title}
                    </h3>
                    <p className="text-dark/70 text-sm">
                      {card.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Tab Navigation */}
              <div className="flex flex-wrap gap-4 mb-12">
                <button
                  onClick={() => setActiveTab('donate')}
                  className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                    activeTab === 'donate'
                      ? 'bg-accent text-white'
                      : 'bg-light text-dark hover:bg-secondary'
                  }`}
                >
                  Donate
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
                  onClick={() => setActiveTab('other')}
                  className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                    activeTab === 'other'
                      ? 'bg-accent text-white'
                      : 'bg-light text-dark hover:bg-secondary'
                  }`}
                >
                  Other Ways to Help
                </button>
              </div>

              {/* Tab Content */}
              <div>
                {/* Donate Tab */}
                {activeTab === 'donate' && (
                  <div className="bg-light/50 p-6 sm:px-8 pb-0 rounded-lg">
                    <h2 className="text-2xl font-bold text-dark mb-6">Select Payment Method</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('easypaisa')}
                        className={`p-4 rounded-lg border-2 transition-colors ${
                          paymentMethod === 'easypaisa'
                            ? 'border-accent bg-accent/10'
                            : 'border-dark/20 hover:border-accent'
                        }`}
                      >
                        <div className="text-center">
                          <svg className="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                          </svg>
                          <span className="text-sm font-medium">EasyPaisa</span>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('jazzcash')}
                        className={`p-4 rounded-lg border-2 transition-colors ${
                          paymentMethod === 'jazzcash'
                            ? 'border-accent bg-accent/10'
                            : 'border-dark/20 hover:border-accent'
                        }`}
                      >
                        <div className="text-center">
                          <svg className="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                          </svg>
                          <span className="text-sm font-medium">JazzCash</span>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('card')}
                        className={`p-4 rounded-lg border-2 transition-colors ${
                          paymentMethod === 'card'
                            ? 'border-accent bg-accent/10'
                            : 'border-dark/20 hover:border-accent'
                        }`}
                      >
                        <div className="text-center">
                          <svg className="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                          </svg>
                          <span className="text-sm font-medium">Credit/Debit Card</span>
                        </div>
                      </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      {paymentMethod === 'card' ? (
                        <div className="bg-accent/10 p-6 rounded-lg text-center">
                          <p className="text-lg font-medium text-dark mb-2">Credit Card Payments Coming Soon!</p>
                          <p className="text-dark/70">We're working on enabling credit card payments. Please use EasyPaisa or JazzCash for now.</p>
                        </div>
                      ) : paymentMethod === 'easypaisa' ? (
                        <div className="bg-light/50 p-6 rounded-lg">
                          <h3 className="text-xl font-semibold text-dark mb-4">EasyPaisa Donation Details</h3>
                          <div className="space-y-4">
                            <p className="text-dark/70">You can donate to Khudee Cafe through our EasyPaisa account:</p>
                            <div className="bg-accent/10 p-4 rounded-lg">
                              <p className="font-medium text-dark">Account Title: <span className="text-accent">KVTC - Khudee Cafe</span></p>
                              <p className="font-medium text-dark">EasyPaisa Number: <span className="text-accent">0300-1234567</span></p>
                            </div>
                            <div className="space-y-2">
                              <p className="text-dark/70">Steps to donate:</p>
                              <ol className="list-decimal list-inside text-dark/70">
                                <li>Open your EasyPaisa app</li>
                                <li>Select 'Send Money'</li>
                                <li>Enter our number: 0300-1234567</li>
                                <li>Enter the amount you wish to donate</li>
                                <li>Complete the transaction</li>
                              </ol>
                            </div>
                            <p className="text-sm text-dark/70 mt-4">After making the donation, please take a screenshot of your transaction and send it to us at <span className="text-accent">donations@khudeecafe.com</span> along with your name for our records.</p>
                          </div>
                        </div>
                      ) : paymentMethod === 'jazzcash' ? (
                        <div className="bg-light/50 p-6 rounded-lg">
                          <h3 className="text-xl font-semibold text-dark mb-4">JazzCash Donation Details</h3>
                          <div className="space-y-4">
                            <p className="text-dark/70">Support our mission by donating through JazzCash:</p>
                            <div className="bg-accent/10 p-4 rounded-lg">
                              <p className="font-medium text-dark">Account Title: <span className="text-accent">KVTC - Khudee Cafe</span></p>
                              <p className="font-medium text-dark">JazzCash Number: <span className="text-accent">0300-9876543</span></p>
                            </div>
                            <div className="space-y-2">
                              <p className="text-dark/70">How to donate:</p>
                              <ol className="list-decimal list-inside text-dark/70">
                                <li>Log in to your JazzCash Mobile Account</li>
                                <li>Select 'Send Money'</li>
                                <li>Enter our number: 0300-9876543</li>
                                <li>Enter the amount you wish to donate</li>
                                <li>Complete the transaction</li>
                              </ol>
                            </div>
                            <p className="text-sm text-dark/70 mt-4">After making the donation, please take a screenshot of your transaction and send it to us at <span className="text-accent">donations@khudeecafe.com</span> along with your name for our records.</p>
                          </div>
                        </div>
                      ) : null}
                    </form>
                  </div>
                )}

                {/* FAQ Tab */}
                {activeTab === 'faq' && (
                  <div className="space-y-8">
                    <h2 className="text-2xl font-bold text-dark mb-6">Frequently Asked Questions</h2>
                    <ul className="space-y-6">
                      {faqs.map((faq, idx) => (
                        <li key={idx} className="bg-light rounded-xl p-6 shadow-md">
                          <h4 className="text-lg font-semibold text-dark mb-2">{faq.question}</h4>
                          <p className="text-dark/70 text-sm">{faq.answer}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Other Ways to Help Tab */}
                {activeTab === 'other' && (
                  <div className="space-y-8">
                    <h2 className="text-2xl font-bold text-dark mb-6">Other Ways to Help</h2>
                    <ul className="space-y-6">
                      {otherWays.map((way, idx) => (
                        <li key={idx} className="bg-light rounded-xl p-6 shadow-md">
                          <h4 className="text-lg font-semibold text-dark mb-2">{way.title}</h4>
                          <p className="text-dark/70 text-sm">{way.description}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Support CTA */}
          <section className="py-16 sm:py-20 bg-light">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6 text-dark">
                Have Questions or Want to Make a Large Donation?
              </h2>
              <p className="text-xl text-dark/70 mb-8 max-w-2xl mx-auto">
                For corporate sponsorships, large donations, or any questions, please contact us directly. We're happy to help you make a difference!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="mailto:donations@khudeecafe.com"
                  className="btn-primary"
                >
                  Email Us
                </a>
                <a 
                  href="/contact"
                  className="btn-secondary"
                >
                  Contact Page
                </a>
              </div>
            </div>
          </section>
        </motion.div>
      </main>
    </>
  );
}