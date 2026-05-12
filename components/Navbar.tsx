import { useState, useEffect } from 'react';
import Link from 'next/link';
import Cart from './Cart';
import Image from 'next/image';
import { useRouter } from 'next/router';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();
  const isHomePage = router.pathname === '/';

  const showSolidNav = isScrolled || isHomePage || !isHomePage;

  // Function to check if a link is active
  const isActiveLink = (href: string) => {
    if (href === '/') {
      return router.pathname === '/';
    }
    return router.pathname.startsWith(href);
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Check if scrolled for background change
      setIsScrolled(currentScrollY > 50);
      
      if (currentScrollY < lastScrollY) {
        // Scrolling up
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down and past 100px
        setIsVisible(false);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isVisible ? 'translate-y-0' : '-translate-y-full'
    } ${
      showSolidNav 
        ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/50' 
        : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16 lg:h-20">
          <Link href="/" className="flex items-center group" aria-label="Home">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Image 
                  src="/images/khudee-logo.png" 
                  alt="Khudee Cafe Logo" 
                  height={showSolidNav ? 40 : 45} 
                  width={showSolidNav ? 180 : 202} 
                  className="object-contain transition-all duration-300 group-hover:scale-105 h-10 lg:h-12 w-auto" 
                  priority 
                />
              </div>
              <div className="hidden sm:flex items-center px-2 py-1 bg-accent/90 backdrop-blur-sm rounded-full text-white text-xs font-medium">
                <span className="w-1.5 h-1.5 bg-white rounded-full mr-2 animate-pulse"></span>
                Pakistan's First Inclusive Café
              </div>
            </div>
          </Link>
          
          {/* Hamburger for mobile */}
          <button
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg bg-accent/10 hover:bg-accent/20 transition-colors"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <div className="relative w-6 h-6">
              <span className={`absolute w-6 h-0.5 transform transition-all duration-300 ${ showSolidNav ? 'bg-dark' : 'bg-white' } ${
                menuOpen ? 'rotate-45 translate-y-0' : '-translate-y-2'
              }`}></span>
              <span className={`absolute w-6 h-0.5 transform transition-all duration-300 ${ showSolidNav ? 'bg-dark' : 'bg-white' } ${
                menuOpen ? 'opacity-0' : 'opacity-100'
              }`}></span>
              <span className={`absolute w-6 h-0.5 transform transition-all duration-300 ${ showSolidNav ? 'bg-dark' : 'bg-white' } ${
                menuOpen ? '-rotate-45 translate-y-0' : 'translate-y-2'
              }`}></span>
            </div>
          </button>
          
          {/* Desktop nav */}
          <div className="hidden lg:flex items-center space-x-1">
            <NavLink href="/" isScrolled={showSolidNav} isActive={isActiveLink('/')}>Home</NavLink>
            <NavLink href="/menu" isScrolled={showSolidNav} isActive={isActiveLink('/menu')}>Menu</NavLink>
            <NavLink href="/about" isScrolled={showSolidNav} isActive={isActiveLink('/about')}>About</NavLink>
            <NavLink href="/catering" isScrolled={showSolidNav} isActive={isActiveLink('/catering')}>Catering</NavLink>
            <NavLink href="/talent" isScrolled={showSolidNav} isActive={isActiveLink('/talent')}>Talent</NavLink>
            <NavLink href="/contact" isScrolled={showSolidNav} isActive={isActiveLink('/contact')}>Contact</NavLink>
            <Link 
              href="/donate" 
              className={`ml-4 px-6 py-2.5 rounded-full transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg font-medium ${
                isActiveLink('/donate')
                  ? 'bg-gradient-to-r from-accent/90 to-primary/90 text-white'
                  : 'bg-gradient-to-r from-accent to-primary text-white hover:from-accent/90 hover:to-primary/90'
              }`}
            >
              Donate
            </Link>
            <div className="ml-4">
              <Cart />
            </div>
          </div>
        </div>
        
        {/* Mobile nav dropdown */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? 'max-h-[80vh] opacity-100 overflow-y-auto' : 'max-h-0 opacity-0'
        }`}>
          <div className="py-4 space-y-2 border-t border-gray-200/50">
            {/* Mobile Inclusive Cafe Badge */}
            <div className="flex items-center justify-center px-4 py-2">
              <div className="flex items-center px-3 py-1.5 bg-accent/90 backdrop-blur-sm rounded-full text-white text-xs font-medium">
                <span className="w-1.5 h-1.5 bg-white rounded-full mr-2 animate-pulse"></span>
                Pakistan's First Inclusive Café
              </div>
            </div>
            <MobileNavLink href="/" onClick={() => setMenuOpen(false)} isActive={isActiveLink('/')}>Home</MobileNavLink>
            <MobileNavLink href="/menu" onClick={() => setMenuOpen(false)} isActive={isActiveLink('/menu')}>Menu</MobileNavLink>
            <MobileNavLink href="/about" onClick={() => setMenuOpen(false)} isActive={isActiveLink('/about')}>About</MobileNavLink>
            <MobileNavLink href="/catering" onClick={() => setMenuOpen(false)} isActive={isActiveLink('/catering')}>Catering</MobileNavLink>
            <MobileNavLink href="/talent" onClick={() => setMenuOpen(false)} isActive={isActiveLink('/talent')}>Talent</MobileNavLink>
            <MobileNavLink href="/contact" onClick={() => setMenuOpen(false)} isActive={isActiveLink('/contact')}>Contact</MobileNavLink>
            <Link 
              href="/donate" 
              className={`block px-6 py-3 rounded-full transition-all duration-300 text-center font-medium ${
                isActiveLink('/donate')
                  ? 'bg-gradient-to-r from-accent/90 to-primary/90 text-white'
                  : 'bg-gradient-to-r from-accent to-primary text-white hover:from-accent/90 hover:to-primary/90'
              }`}
              onClick={() => setMenuOpen(false)}
            >
              Donate
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

// NavLink component for desktop
function NavLink({ href, children, isScrolled, isActive }: { href: string; children: React.ReactNode; isScrolled: boolean; isActive: boolean }) {
  return (
    <Link 
      href={href} 
      className={`relative px-4 py-2 rounded-lg font-medium transition-all duration-300 group ${
        isActive
          ? 'text-accent bg-accent/10'
          : isScrolled 
            ? 'text-dark hover:text-accent' 
            : 'text-white hover:text-accent'
      }`}
    >
      {children}
      <span className={`absolute bottom-0 left-1/2 h-0.5 bg-accent transform -translate-x-1/2 transition-all duration-300 ${
        isActive ? 'w-full' : 'w-0 group-hover:w-full'
      }`}></span>
    </Link>
  );
}

// MobileNavLink component
function MobileNavLink({ href, children, onClick, isActive }: { href: string; children: React.ReactNode; onClick: () => void; isActive: boolean }) {
  return (
    <Link 
      href={href} 
      className={`block px-4 py-3 rounded-lg transition-all duration-300 font-medium ${
        isActive
          ? 'text-accent bg-accent/10 border-l-4 border-accent'
          : 'text-dark hover:text-accent hover:bg-accent/10'
      }`}
      onClick={onClick}
    >
      {children}
    </Link>
  );
} 