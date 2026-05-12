import { useState, useEffect } from 'react';
import { useModal } from '../context/ModalContext';

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const { isModalOpen } = useModal();

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);

    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      {isVisible && !isModalOpen && (
        <button
          onClick={scrollToTop}
          className="fixed left-6 bottom-6 bg-gradient-to-r from-accent to-primary text-white p-4 rounded-full shadow-lg hover:from-accent/90 hover:to-primary/90 transition-all z-50"
          aria-label="Scroll to top"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-7 w-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 10l7-7m0 0l7 7m-7-7v18"
            />
          </svg>
        </button>
      )}
    </>
  );
} 