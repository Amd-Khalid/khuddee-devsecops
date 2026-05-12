import { useCart } from '../context/CartContext';
import { useModal } from '../context/ModalContext';
import { useRouter } from 'next/router';

export default function FloatingCartButton() {
  const { items, setIsSidebarOpen } = useCart();
  const { isModalOpen } = useModal();
  const router = useRouter();

  // Exclude on certain routes or when modal is open
  if (['/checkout'].includes(router.pathname) || isModalOpen) return null;

  return (
    <button
      onClick={() => setIsSidebarOpen(true)}
      className="fixed z-50 shadow-lg bg-gradient-to-r from-accent to-primary text-white rounded-full p-4 flex items-center justify-center transition-all hover:from-accent/90 hover:to-primary/90 right-6 bottom-6 sm:right-6 sm:bottom-6"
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
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
      {items.length > 0 && (
        <span className="absolute -top-1 -right-1 bg-light text-accent text-xs w-5 h-5 rounded-full flex items-center justify-center border border-accent">
          {items.reduce((total, item) => total + item.quantity, 0)}
        </span>
      )}
    </button>
  );
} 