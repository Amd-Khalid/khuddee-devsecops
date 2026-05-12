import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useModal } from '../context/ModalContext';
import Image from 'next/image';
import { XMarkIcon } from '@heroicons/react/24/outline';

interface ItemModalProps {
  item: {
    id: string;
    name: string;
    price: number;
    description: string;
    image?: string;
  };
  isOpen: boolean;
  onClose: () => void;
}

export default function ItemModal({ item, isOpen, onClose }: ItemModalProps) {
  const { addItem } = useCart();
  const { setIsModalOpen } = useModal();
  const [instructions, setInstructions] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setIsModalOpen(isOpen);
  }, [isOpen, setIsModalOpen]);

  if (!isOpen) return null;

  const handleAddToCart = () => {
    addItem({
      ...item,
      instructions: instructions.trim() || undefined,
      quantity,
    });
    onClose();
    setInstructions('');
    setQuantity(1);
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-2 sm:p-4" onClick={handleBackdropClick}>
      <div className="bg-light rounded-lg w-full max-w-xs sm:max-w-md max-h-[90vh] overflow-y-auto relative">
        {/* Sticky Close Button */}
        <button
          onClick={onClose}
          className="sticky top-0 right-0 z-20 m-2 sm:m-4 ml-auto block border border-secondary/30 bg-white text-dark hover:bg-accent/10 transition-all rounded-full shadow p-1 focus:outline-none"
          style={{ position: 'sticky', float: 'right' }}
        >
          <XMarkIcon className="h-6 w-6" />
        </button>
        {/* Header */}
        <div className="p-3 sm:p-4 border-b border-peach/40">
          <div className="flex justify-between items-start">
            <h2 className="text-lg sm:text-xl font-bold text-dark">{item.name}</h2>
          </div>
        </div>

        {/* Content */}
        <div className="p-3 sm:p-4">
          {item.image && (
            <div className="relative min-h-48 sm:h-[400px] w-full md:flex-1 mb-4 rounded-lg overflow-hidden">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover"
              />
            </div>
          )}

          <p className="text-dark/70 mb-4 text-sm sm:text-base">{item.description}</p>
          
          <div className="mb-4">
            <label className="block text-dark font-medium mb-2 text-sm sm:text-base">
              Special Instructions
            </label>
            <textarea
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="Add any special instructions or preferences..."
              className="w-full p-2 border border-peach/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-peach text-sm sm:text-base"
              rows={3}
            />
          </div>

          <div className="mb-4">
            <label className="block text-dark font-medium mb-2 text-sm sm:text-base">
              Quantity
            </label>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 flex items-center justify-center rounded border border-secondary/30 bg-white text-dark hover:bg-secondary hover:text-white transition-colors"
                aria-label="Decrease quantity"
              >
                -
              </button>
              <span className="text-dark font-semibold px-2">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 flex items-center justify-center rounded border border-secondary/30 bg-white text-dark hover:bg-secondary hover:text-white transition-colors"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex justify-between items-center mb-4">
            <span className="text-dark font-medium text-sm sm:text-base">Price:</span>
            <span className="text-dark font-bold text-lg sm:text-xl">
              PKR {item.price * quantity}
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full btn-primary py-2 sm:py-3 rounded-full text-sm sm:text-base"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
} 