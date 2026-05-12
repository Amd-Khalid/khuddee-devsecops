import type { NextPage } from 'next';
import Head from 'next/head';
import HeroSection from "../components/HeroSection";
import Image from 'next/image';
import Link from 'next/link';
import { motion, Variants } from 'framer-motion';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, type: 'spring' as const }
  })
};

const Home: NextPage = () => {
  return (
    <>
      <Head>
        <title>Khudee Café - A Café with a Cause</title>
        <meta name="description" content="A unique social venture by KVTC, offering hands-on training in hospitality and food services. Cozy, Mediterranean-inspired space in DHA. Open daily (except Tuesday) 8am–12am." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="pt-16">
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <HeroSection />
        </motion.div>
        
        {/* About Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="py-16 lg:py-24 bg-gradient-to-br from-light to-cream"
        >
          <div className="container mx-auto px-4">
            <motion.div className="text-center mb-16" variants={fadeUp}>
              <div className="flex justify-center mb-8">
                <Image 
                  src="/images/khudee-logo.png" 
                  alt="Khudee Cafe Logo" 
                  height={120} 
                  width={400} 
                  className="h-auto w-auto object-contain" 
                  priority 
                />
              </div>
              <h2 className="text-3xl lg:text-5xl font-bold text-dark mb-6 font-heading">
                More Than Just a Café
              </h2>
              <p className="text-lg lg:text-xl text-dark/80 max-w-3xl mx-auto font-body leading-relaxed">
                Pakistan's first café and bakery run by individuals with cognitive disabilities, 
                offering hands-on training in hospitality and food services.
              </p>
            </motion.div>
            
            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mb-16"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
            >
              {[0, 1, 2].map(i => (
                <motion.div
                  key={i}
                  className="text-center group"
                  custom={i + 1}
                  variants={fadeUp}
                  whileHover={{ scale: 1.04 }}
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    {/* SVGs are repeated, so just use the same as original */}
                    {i === 0 && (
                      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                      </svg>
                    )}
                    {i === 1 && (
                      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18z" />
                      </svg>
                    )}
                    {i === 2 && (
                      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    )}
                  </div>
                  <h3 className="text-xl lg:text-2xl font-bold text-dark mb-4 font-heading">
                    {i === 0 && 'Inclusive Employment'}
                    {i === 1 && 'Quality Food'}
                    {i === 2 && 'Community Impact'}
                  </h3>
                  <p className="text-dark/70 font-body">
                    {i === 0 && 'Providing meaningful employment opportunities and vocational training for individuals with cognitive disabilities.'}
                    {i === 1 && 'Delicious, carefully crafted dishes made with fresh ingredients and served with warmth and care.'}
                    {i === 2 && 'Building a more inclusive society through awareness, acceptance, and meaningful participation.'}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>

        {/* Video Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="py-16 lg:py-24 bg-white"
        >
          <div className="container mx-auto px-4">
            <motion.div className="text-center mb-12" variants={fadeUp}>
              <h2 className="text-3xl lg:text-5xl font-bold text-dark mb-6 font-heading">
                See Our Story
              </h2>
              <p className="text-lg lg:text-xl text-dark/80 max-w-2xl mx-auto font-body">
                Watch how Khudee Café is making a difference in the lives of individuals with cognitive disabilities.
              </p>
            </motion.div>
            <motion.div className="max-w-4xl mx-auto" variants={fadeUp}>
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/Wt0megxyFo8"
                  title="Khudee Café Video"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Features Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="py-16 lg:py-24 bg-gradient-to-br from-dark to-dark/95 text-white"
        >
          <div className="container mx-auto px-4">
            <motion.div className="text-center mb-16" variants={fadeUp}>
              <h2 className="text-3xl lg:text-5xl font-bold mb-6 font-heading">
                Why Choose Khudee Café?
              </h2>
              <p className="text-lg lg:text-xl text-white/80 max-w-2xl mx-auto font-body">
                Experience exceptional food while supporting a meaningful cause.
              </p>
            </motion.div>
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
            >
              {[0, 1, 2, 3].map(i => (
                <motion.div
                  key={i}
                  className="text-center group"
                  custom={i + 1}
                  variants={fadeUp}
                  whileHover={{ scale: 1.04 }}
                >
                  <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-accent transition-colors duration-300">
                    {/* SVGs as in original */}
                    {i === 0 && (
                      <svg className="w-8 h-8 text-accent group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                    {i === 1 && (
                      <svg className="w-8 h-8 text-accent group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    )}
                    {i === 2 && (
                      <svg className="w-8 h-8 text-accent group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18z" />
                      </svg>
                    )}
                    {i === 3 && (
                      <svg className="w-8 h-8 text-accent group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    )}
                  </div>
                  <h3 className="text-xl font-bold mb-3 font-heading">
                    {i === 0 && 'Extended Hours'}
                    {i === 1 && 'Prime Location'}
                    {i === 2 && 'Diverse Menu'}
                    {i === 3 && 'Warm Service'}
                  </h3>
                  <p className="text-white/70 text-sm">
                    {i === 0 && 'Open daily (except Tuesday) from 8am to 11pm'}
                    {i === 1 && 'Conveniently located in DHA Phase 4, Karachi'}
                    {i === 2 && '50+ delicious items from breakfast to dinner'}
                    {i === 3 && 'Heartfelt hospitality from our dedicated team'}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="py-16 lg:py-24 bg-gradient-to-r from-accent to-primary"
        >
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6 font-heading">
              Join Us for Delicious Food
            </h2>
            <p className="text-xl lg:text-2xl text-white/90 mb-8 font-body max-w-2xl mx-auto">
              Be part of a movement for inclusion and empowerment while enjoying exceptional cuisine.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/menu"
                className="inline-flex items-center justify-center bg-white text-dark px-8 py-4 rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl font-medium text-lg"
              >
                View Our Menu
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-transparent text-white border-2 border-white px-8 py-4 rounded-full hover:bg-white hover:text-dark transition-all duration-300 transform hover:scale-105 font-medium text-lg"
              >
                Contact Us
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </motion.section>
      </main>
    </>
  );
};

export default Home; 