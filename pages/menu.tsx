import MenuCategory from '../components/MenuCategory';
import { useRef, useEffect, useState, useCallback } from 'react';
import { supabase, MenuItem } from '../lib/supabase';

interface MenuCategoryType {
  id: number;
  name: string;
  display_order: number;
}

export default function Menu() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [grouped, setGrouped] = useState<Record<string, MenuItem[]>>({});
  const [categories, setCategories] = useState<MenuCategoryType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [mainHeaderNode, setMainHeaderNode] = useState<null | HTMLHeadingElement>(null);
  const [showFloating, setShowFloating] = useState(false);
  const [navbarVisible, setNavbarVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const navbarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchMenu = async () => {
      setLoading(true);
      try {
        // Fetch all available menu items first
        const { data: itemsData, error: itemsError } = await supabase.from('menu_items').select('*').eq('is_available', true);

        if (itemsError) throw itemsError;

        setMenuItems(itemsData as MenuItem[] || []);
        
        // Get unique categories from fetched items
        const uniqueCategories = Array.from(new Set(itemsData?.map(item => item.category))).filter(Boolean);

        // If no unique categories are found from items, set categories to empty and return
        if (uniqueCategories.length === 0) {
          setCategories([]);
          setGrouped({});
          setLoading(false);
          return;
        }

        // Now, fetch categories from the categories table, but only those that exist in our uniqueCategories list
        const { data: catsData, error: catsError } = await supabase
          .from('menu_categories')
          .select('*')
          .in('name', uniqueCategories) // Filter by categories that have items
          .order('display_order', { ascending: true });

        if (catsError) throw catsError;
        setCategories(catsData as MenuCategoryType[] || []);
          
        // Group items by category name
        const groupedData: Record<string, MenuItem[]> = {};
        (itemsData as MenuItem[]).forEach((item) => {
          if (!groupedData[item.category]) groupedData[item.category] = [];
          groupedData[item.category].push(item);
        });
        setGrouped(groupedData);
        
      } catch (err: any) {
        console.error('Error fetching menu:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, []);

  // Track navbar visibility based on scroll direction
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY < lastScrollY) {
        setNavbarVisible(true); // Scrolling up
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setNavbarVisible(false); // Scrolling down
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Floating header only shows when navbar is hidden
  useEffect(() => {
    setShowFloating(!navbarVisible);
  }, [navbarVisible]);

  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (loading) return <div className="p-8 text-center">Loading menu...</div>;

  if (!menuItems || menuItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Menu</h1>
            <p className="text-gray-600">No menu items available at the moment.</p>
          </div>
        </div>
      </div>
    );
  }

  // Build sections dynamically from categories (ordered)
  // Filter categories again here to ensure only those with grouped items are rendered
  const sections = categories
    .filter(cat => grouped[cat.name] && grouped[cat.name].length > 0)
    .map(cat => ({
      id: cat.name.toLowerCase().replace(/\s+/g, '-'),
      label: cat.name
    }));

  return (
    <div className="container mx-auto px-2 sm:px-4 py-6 sm:py-8">
      {/* Floating Header */}
      {showFloating && (
        <div className="fixed top-2 left-1/2 -translate-x-1/2 z-40 bg-light/90 rounded-full shadow-lg flex gap-2 px-2 sm:px-4 py-2 overflow-x-auto max-w-full border border-dark/20 backdrop-blur scrollbar-thin scrollbar-thumb-primary/30">
          {sections.map(section => (
            <button
              key={section.id}
              onClick={() => handleScroll(section.id)}
              className="text-xs sm:text-sm font-semibold px-2 sm:px-3 py-1 rounded-full hover:bg-primary/20 transition-colors whitespace-nowrap"
            >
              {section.label}
            </button>
          ))}
        </div>
      )}
      <div className="pt-20 sm:pt-24"> {/* Add padding to prevent content from being under navbar */}
        <h1 ref={setMainHeaderNode} className="text-2xl sm:text-4xl font-bold text-center text-dark mb-8 sm:mb-12 font-heading">Our Menu</h1>
        
        {sections.map(section => (
          <div key={section.id} id={section.id} className="scroll-mt-32">
            <MenuCategory
              title={section.label}
              items={(grouped[section.label] || []).map(item => ({
                ...item,
                image: item.image_url // map image_url to image for the component
              }))}
            />
          </div>
        ))}
      </div>
    </div>
  );
}