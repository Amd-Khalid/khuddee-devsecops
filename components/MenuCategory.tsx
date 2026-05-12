import { useState } from 'react';
import { useCart } from '../context/CartContext';
import Image from 'next/image';
import ItemModal from './ItemModal';

interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  image_url?: string;
}

interface MenuCategoryProps {
  title: string;
  items: MenuItem[];
  onAddToCart?: (item: MenuItem) => void;
}

const MenuCategory: React.FC<MenuCategoryProps> = ({ title, items, onAddToCart }) => {
  const { addItem } = useCart();
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const handleAddToCart = (item: MenuItem) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: 1,
      image: item.image_url,
      instructions: ''
    });
    if (onAddToCart) {
      onAddToCart(item);
    }
  };

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div className="mb-12 lg:mb-16">
      {/* Category Header */}
      <div className="text-center mb-8 lg:mb-12">
        <h2 className="text-2xl lg:text-4xl font-bold text-dark mb-4 font-heading">
          {title}
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-accent to-primary mx-auto rounded-full"></div>
      </div>
      
      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {items.map((item, index) => (
          <div
            key={item.id}
            className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border border-gray-100"
            onClick={() => setSelectedItem(item)}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Image Container */}
            <div className="relative h-48 lg:h-56 overflow-hidden bg-gradient-to-br from-accent/10 to-primary/10">
              {item.image_url ? (
                <Image
                  src={item.image_url}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  priority={index < 6}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">{item.name.charAt(0)}</span>
                  </div>
                </div>
              )}
            </div>
            
            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl lg:text-2xl font-bold text-dark mb-3 font-heading leading-tight">
                {item.name}
              </h3>
              <p className="text-gray-600 text-sm lg:text-base leading-relaxed line-clamp-3">
                {item.description || 'Delicious and carefully crafted for your enjoyment.'}
              </p>
              
              {/* Quick Add Button */}
              <div className="mt-4 flex items-center justify-between">
                <span className="text-accent font-bold text-lg lg:text-xl">
                  Rs{item.price.toLocaleString()}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCart(item);
                  }}
                  className="bg-gradient-to-r from-accent to-primary text-white px-4 py-2 rounded-full hover:from-accent/90 hover:to-primary/90 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg font-medium text-sm"
                >
                  Add +
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ItemModal
        item={selectedItem!}
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
};

export default MenuCategory; 