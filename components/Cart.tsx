import { useState, useRef, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { TrashIcon } from '@heroicons/react/24/outline';

interface CartProps {
  showInlineButton?: boolean;
}

export default function Cart({ showInlineButton = true }: CartProps) {
  const { items, removeItem, updateQuantity, totalPrice, clearCart, isSidebarOpen, setIsSidebarOpen } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [showFloatingCart, setShowFloatingCart] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [isOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const shouldShow = window.pageYOffset > 300 &&
        !['/checkout', '/catering', '/donate', '/contact', '/about'].includes(router.pathname);
      setShowFloatingCart(shouldShow);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [router.pathname]);

  return (
    <div>
      {/* Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-[90] bg-black bg-opacity-40 transition-opacity duration-300"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      {/* Cart Button (only if showInlineButton) */}
      {showInlineButton && (
        <>
          <button
            ref={buttonRef}
            onClick={() => { setIsOpen(!isOpen); setIsSidebarOpen(false); }}
            className="relative p-2 text-dark hover:text-peach transition-colors"
            style={{ zIndex: 51 }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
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
              <span className="absolute -top-1 -right-1 bg-peach text-dark text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {items.reduce((total, item) => total + item.quantity, 0)}
              </span>
            )}
          </button>
          {/* Cart Dropdown */}
          {isOpen && (
            <div ref={dropdownRef} className="absolute right-0 mt-2 w-80 bg-light rounded-xl shadow-2xl z-50 border border-secondary/20">
              <div className="p-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-dark">Your Cart</h3>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-dark hover:text-peach transition-colors"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
                {items.length === 0 ? (
                  <p className="text-dark/70 text-center py-4">Your cart is empty</p>
                ) : (
                  <>
                    <div className="divide-y divide-secondary/10 max-h-96 overflow-y-auto">
                      {items.map((item) => (
                        <div key={item.id} className="flex items-center gap-4 py-3 group hover:bg-accent/5 transition-colors relative">
                          <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border border-secondary/20">
                            {item.image && (
                              <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                className="object-cover"
                              />
                            )}
                          </div>
                          <div className="flex-grow min-w-0">
                            <h4 className="font-medium text-dark truncate">{item.name}</h4>
                            {item.instructions && (
                              <p className="text-xs text-dark/60 truncate">{item.instructions}</p>
                            )}
                            <div className="flex items-center gap-2 mt-2">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="w-7 h-7 flex items-center justify-center rounded border border-secondary/30 bg-white text-dark hover:bg-secondary hover:text-white transition-colors"
                              >
                                -
                              </button>
                              <span className="text-dark font-semibold px-2">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="w-7 h-7 flex items-center justify-center rounded border border-secondary/30 bg-white text-dark hover:bg-secondary hover:text-white transition-colors"
                              >
                                +
                              </button>
                            </div>
                          </div>
                          <div className="flex flex-col items-end min-w-[70px]">
                            <p className="font-semibold text-dark text-sm whitespace-nowrap">PKR {item.price * item.quantity}</p>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="mt-2 text-dark/40 hover:text-peach transition-colors"
                              title="Remove"
                            >
                              <TrashIcon className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() => { clearCart(); setIsOpen(false); }}
                      className="w-full mt-4 btn-primary font-semibold shadow-sm"
                    >
                      Clear Cart
                    </button>
                    <div className="border-t border-secondary/20 mt-4 pt-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-dark/70">Subtotal:</span>
                        <span className="text-dark/70">PKR {totalPrice}</span>
                      </div>
                      <div className="flex justify-between items-center mb-4">
                        <span className="font-medium text-dark">Total:</span>
                        <span className="font-bold text-dark">PKR {totalPrice}</span>
                      </div>
                      <button
                        onClick={() => {
                          setIsOpen(false);
                          router.push('/checkout');
                        }}
                        className="w-full btn-primary py-2 rounded-full font-bold shadow-md"
                      >
                        Checkout
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </>
      )}
      {/* Sidebar Cart */}
      <div className={`fixed top-0 right-0 h-full w-80 sm:w-96 max-w-full bg-white shadow-2xl z-[110] transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'} overflow-y-auto rounded-l-2xl border-l border-secondary/20`}>
        <div className="flex justify-between items-center p-4 border-b border-secondary/20">
          <h3 className="text-lg font-semibold text-dark">Your Cart</h3>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="text-dark hover:text-peach transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <div className="p-4 flex flex-col h-[calc(100%-64px)]">
          {items.length === 0 ? (
            <p className="text-dark/70 text-center py-4">Your cart is empty</p>
          ) : (
            <>
              <div className="divide-y divide-secondary/10 flex-1 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 py-3 group hover:bg-accent/5 transition-colors relative">
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border border-secondary/20">
                      {item.image && (
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="flex-grow min-w-0">
                      <h4 className="font-medium text-dark truncate">{item.name}</h4>
                      {item.instructions && (
                        <p className="text-xs text-dark/60 truncate">{item.instructions}</p>
                      )}
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center rounded border border-secondary/30 bg-white text-dark hover:bg-secondary hover:text-white transition-colors"
                        >
                          -
                        </button>
                        <span className="text-dark font-semibold px-2">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center rounded border border-secondary/30 bg-white text-dark hover:bg-secondary hover:text-white transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end min-w-[70px]">
                      <p className="font-semibold text-dark text-sm whitespace-nowrap">PKR {item.price * item.quantity}</p>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="mt-2 text-dark/40 hover:text-peach transition-colors"
                        title="Remove"
                      >
                        <TrashIcon className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => { clearCart(); setIsSidebarOpen(false); }}
                className="w-full mt-4 btn-primary font-semibold shadow-sm"
              >
                Clear Cart
              </button>
              <div className="border-t border-secondary/20 mt-4 pt-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-dark/70">Subtotal:</span>
                  <span className="text-dark/70">PKR {totalPrice}</span>
                </div>
                <div className="flex justify-between items-center mb-4">
                  <span className="font-medium text-dark">Total:</span>
                  <span className="font-bold text-dark">PKR {totalPrice}</span>
                </div>
                <button
                  onClick={() => {
                    setIsSidebarOpen(false);
                    router.push('/checkout');
                  }}
                  className="w-full btn-primary py-2 rounded-full font-bold shadow-md"
                >
                  Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
} 