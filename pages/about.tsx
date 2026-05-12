import type { NextPage } from 'next';
import Head from 'next/head';
import Image from 'next/image';
import { motion, Variants } from 'framer-motion';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, type: 'spring' as const }
  })
};

const About: NextPage = () => {
  return (
    <>
      <Head>
        <title>About Us | Cafe Template</title>
        <meta name="description" content="Learn about our cafe's history, values, and commitment to quality food and service." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <div className="container mx-auto px-2 sm:px-4 py-6 sm:py-8">
            <div className="pt-20 sm:pt-24">
              <div className="max-w-4xl mx-auto">
                <h1 className="text-2xl sm:text-4xl font-bold text-dark mb-8 sm:mb-12 text-center font-heading">About Khudee Café</h1>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-4 sm:mb-12 items-center">
                <div className="relative h-48 sm:h-[400px]">
                  <Image
                    src="/images/Khudee Cafe Interior.jpg"
                    alt="Khudee Cafe Interior"
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
                <div>
                  <h2 className="text-lg sm:text-2xl font-bold text-dark mb-2 sm:mb-4 font-heading">Our Mission & Belief</h2>
                  <p className="text-dark/70 mb-2 sm:mb-4 text-sm sm:text-base font-body">
                    Khudee Café empowers individuals with cognitive disabilities through professional culinary and service training. We believe everyone deserves the opportunity to contribute meaningfully to society, and that work brings dignity, confidence, and purpose.
                  </p>
                  <h2 className="text-lg sm:text-2xl font-bold text-dark mb-2 sm:mb-4 font-heading">Our Story</h2>
                  <p className="text-dark/70 mb-2 sm:mb-4 text-sm sm:text-base font-body">
                    Launched in 2024 as the flagship vocational project of Karachi Vocational Training Centre (KVTC), Khudee Café is a safe, inspiring environment where trainees learn to prepare food, manage a café, and serve with pride and professionalism.
                  </p>
                </div>
              </div>
              <div className="flex flex-col-reverse md:flex-row gap-6 sm:gap-8 mb-4 sm:mb-12 items-center">
                <div className="flex-1">
                  <h2 className="text-lg sm:text-2xl font-bold text-dark mb-2 sm:mb-4 font-heading">The Name "Khudee"</h2>
                  <p className="text-dark/70 text-sm sm:text-base font-body mb-4">
                    Inspired by the Urdu word for "selfhood", Khudee reflects our belief in the potential of every individual to grow and thrive.
                  </p>
                  <h2 className="text-lg sm:text-2xl font-bold text-dark mb-2 sm:mb-4 font-heading">Our Impact</h2>
                  <p className="text-dark/70 mb-2 sm:mb-4 text-sm sm:text-base font-body">
                    In Pakistan, over six percent of children are diagnosed with developmental disorders, including cognitive disabilities. These individuals often face social stigma and limited economic opportunities.
                  </p>
                  <p className="text-dark/70 text-sm sm:text-base font-body">
                    At Khudee Cafe, we're changing this narrative by providing a supportive environment where our trainees can learn, grow, and gain the confidence they need to succeed in the workforce.
                  </p>
                </div>
                <div className="relative min-h-48 sm:h-[400px] w-full md:flex-1">
                  <Image
                    src="/images/Khudee Cafe Outside.jpeg"
                    alt="Khudee Cafe Exterior"
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
              </div>
              <div>
                <h2 className="text-lg sm:text-2xl font-bold text-dark mb-2 sm:mb-4 font-heading">Join Our Journey</h2>
                <p className="text-dark/70 mb-2 sm:mb-4 text-sm sm:text-base font-body">
                  When you visit Khudee Cafe, you're not just enjoying great food and service - you're supporting a meaningful cause. Our trainees work under the guidance of professional chefs and staff, learning valuable skills that will help them build independent lives.
                </p>
                <p className="text-dark/70 text-sm sm:text-base font-body">
                  We offer a diverse menu featuring delectable pastries, cakes, savory breakfast platters, and both local and international cuisines. Every visit helps us continue our mission of empowering individuals with cognitive disabilities.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </>
  );
};

export default About;