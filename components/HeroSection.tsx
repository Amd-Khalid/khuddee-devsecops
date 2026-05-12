import Image from 'next/image';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <div className="relative min-h-[380px] md:h-[400px] lg:h-[500px] overflow-hidden">
      <Image
        src="/images/Khudee Cafe Outside.jpeg"
        alt="Khudee Cafe Exterior"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-r from-dark/70 via-dark/50 to-dark/30" />
      
      <div className="absolute top-16 right-8 hidden lg:block">
        <div className="w-24 h-24 bg-accent/20 rounded-full blur-xl animate-pulse"></div>
      </div>
      <div className="absolute bottom-16 left-8 hidden lg:block">
        <div className="w-20 h-20 bg-primary/30 rounded-full blur-xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="relative container mx-auto px-4 h-full flex items-center">
        <div className="max-w-xs sm:max-w-md md:max-w-2xl w-full pb-8 mt-10 md:mt-0">
          <h1 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 font-heading leading-tight animate-slide-up">
            Brewing{' '}
            <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              Independence
            </span>
            <br />
            at Khudee Cafe
          </h1>
          
          <p className="text-sm xs:text-base md:text-lg text-white/90 mb-3 font-body leading-relaxed max-w-xl animate-slide-up-delay">
            Pakistan's first café and bakery led by individuals who are differently-abled, where every dish is a celebration of inclusion, dignity, and exceptional craft.
          </p>
          
          <div className="flex flex-col xs:flex-row gap-2 xs:gap-3 mt-4 animate-slide-up-delay-2">
            <Link
              href="/menu"
              className="group inline-flex items-center justify-center bg-gradient-to-r from-accent to-primary text-white px-4 py-2 md:px-6 md:py-3 rounded-full hover:from-accent/90 hover:to-primary/90 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl font-medium text-sm md:text-base w-full xs:w-auto"
            >
              View Our Menu
              <svg className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link
              href="/about"
              className="group inline-flex items-center justify-center bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 px-4 py-2 md:px-6 md:py-3 rounded-full hover:bg-white/20 hover:border-white/50 transition-all duration-300 transform hover:scale-105 font-medium text-sm md:text-base w-full xs:w-auto"
            >
              Learn More
              <svg className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          
          <div className="flex flex-wrap gap-4 mt-4 animate-fade-in-delay">
            <div className="text-center">
              <div className="text-lg md:text-xl font-bold text-white mb-1">100%</div>
              <div className="text-white/70 text-xs">Inclusive</div>
            </div>
            <div className="text-center">
              <div className="text-lg md:text-xl font-bold text-white mb-1">24/7</div>
              <div className="text-white/70 text-xs">Support</div>
            </div>
            <div className="text-center">
              <div className="text-lg md:text-xl font-bold text-white mb-1">50+</div>
              <div className="text-white/70 text-xs">Menu Items</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 