import Image from 'next/image';

interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  image?: string;
}

interface CateringMenuCategoryProps {
  title: string;
  items: MenuItem[];
}

export default function CateringMenuCategory({ title, items }: CateringMenuCategoryProps) {
  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold text-dark mb-6">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center bg-light rounded-lg overflow-hidden shadow-md p-6 gap-6"
          >
            {item.image && (
              <div className="relative min-w-[100px] min-h-[100px] w-[100px] h-[100px] rounded-full overflow-hidden border-2 border-accent">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>
            )}
            <div className="flex-1">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-xl font-bold text-dark uppercase tracking-wide">{item.name}</h3>
                <span className="text-accent font-bold text-lg">Rs{item.price.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
              </div>
              <p className="text-dark/70 text-base">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 