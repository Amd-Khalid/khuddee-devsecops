import { useEffect, useState, useRef } from 'react';
import type { NextPage } from 'next';
import Head from 'next/head';
import CateringForm from '../components/CateringForm';
import CateringMenuCategory from '../components/CateringMenuCategory';
import { supabase } from '../lib/supabase';
import { motion, Variants } from 'framer-motion';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, type: 'spring' as const }
  })
};

interface CateringMenuCategoryType {
  id: number;
  name: string;
  display_order: number;
}

interface CateringMenuItemType {
  id: string;
  name: string;
  price: number;
  description: string;
  image_url: string;
  category: string;
  is_available: boolean;
}

const Catering: NextPage = () => {
  const [items, setItems] = useState<CateringMenuItemType[]>([]);
  const [categories, setCategories] = useState<CateringMenuCategoryType[]>([]);
  const [grouped, setGrouped] = useState<Record<string, CateringMenuItemType[]>>({});
  const [loading, setLoading] = useState(true);

  const mainHeaderRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const fetchCateringMenu = async () => {
      setLoading(true);
      
      // Fetch all available menu items first
      const { data: itemsData, error: itemsError } = await supabase.from('catering_menu_items').select('*').eq('is_available', true);
      
      if (itemsError) {
        console.error("Error fetching catering menu items:", itemsError);
        setLoading(false);
        return;
      }
      
      setItems(itemsData || []);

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
      const { data: categoriesData, error: categoriesError } = await supabase
        .from('catering_menu_categories')
        .select('*')
        .in('name', uniqueCategories) // Filter by categories that have items
        .order('display_order', { ascending: true });

      if (categoriesError) {
        console.error("Error fetching catering categories:", categoriesError);
      } else {
        setCategories(categoriesData as CateringMenuCategoryType[] || []);
      }

      // Group items by category name
      const groupedData: Record<string, CateringMenuItemType[]> = {};
      (itemsData as CateringMenuItemType[]).forEach((item) => {
        if (!groupedData[item.category]) groupedData[item.category] = [];
        groupedData[item.category].push(item);
      });
      setGrouped(groupedData);
      setLoading(false);
    };
    fetchCateringMenu();
  }, []);

  const scrollToMenu = () => {
    const menuSection = document.getElementById('catering-menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (loading) return <div className="p-8 text-center">Loading catering menu...</div>;

  // Build sections dynamically from categories (ordered)
  // Filter categories again here to ensure only those with grouped items are rendered
  const sections = categories
    .filter(cat => grouped[cat.name] && grouped[cat.name].length > 0)
    .map((cat) => ({
      id: cat.name.toLowerCase().replace(/\s+/g, '-'),
      label: cat.name
    }));

  if (!items || items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Catering Menu</h1>
            <p className="text-gray-600">No catering menu items available at the moment.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>Catering Services | Khudee Cafe</title>
        <meta name="description" content="Let us cater your next event with our delicious food and professional service." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          {/* Hero Section with colored background */}
          <section className="relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary" />
            <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
              <div className="max-w-3xl text-white mx-auto text-center">
                <h1
                  ref={mainHeaderRef}
                  className="text-4xl md:text-5xl font-heading font-bold mb-6 leading-tight"
                >
                  Catering by Khudee Café
                </h1>
                <p className="text-xl text-light leading-relaxed mb-0">
                  Thoughtfully prepared. Beautifully served.
                </p>
              </div>
            </div>
          </section>

          {/* Main Content Section */}
          <section className="container mx-auto px-4 py-6 sm:py-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Left column: all text content except heading/subheading */}
              <div>
                <p className="text-dark/70 mb-8 font-body text-lg max-w-2xl">
                  Whether you're hosting an intimate gathering or a large-scale celebration, Khudee Café offers catering that reflects care, craft, and community. Each menu is tailored with intention—every plate prepared by our trained team, every event an opportunity to support inclusive employment.
                </p>
                <h2 className="text-2xl font-semibold mb-6 font-heading">Services We Offer</h2>
                <ul className="list-disc list-inside text-dark/70 mb-10 font-body">
                  <li>Full-service catering for private, corporate, and community events</li>
                  <li>Custom menu consultation based on your needs and preferences</li>
                  <li>Professional on-site staff to manage food and service</li>
                  <li>Equipment rental and event setup</li>
                  <li>Accommodation for dietary requirements upon request</li>
                </ul>
                <h2 className="text-2xl font-semibold mb-6 font-heading">Minimum Order Requirements</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                  <div className="text-center">
                    <h3 className="text-xl font-semibold mb-2">Small Events</h3>
                    <p className="text-dark/70">10-25 people</p>
                    <p className="text-accent font-semibold mt-2">PKR 250 minimum</p>
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-semibold mb-2">Medium Events</h3>
                    <p className="text-dark/70">26-50 people</p>
                    <p className="text-accent font-semibold mt-2">PKR 500 minimum</p>
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-semibold mb-2">Large Events</h3>
                    <p className="text-dark/70">51+ people</p>
                    <p className="text-accent font-semibold mt-2">Custom quote</p>
                  </div>
                </div>
              </div>
              {/* Right column: quote form */}
              <div>
                <h2 className="text-2xl font-semibold mb-6 font-heading">Request a Quote</h2>
                <CateringForm />
              </div>
            </div>

            {/* Menu Section */}
            <div id="catering-menu" className="mt-16">
              <h2 className="text-3xl font-bold text-center mb-12">Our Catering Menu</h2>
              {sections.map((section) => (
                <div
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-32"
                >
                  <CateringMenuCategory
                    title={section.label}
                    items={(grouped[section.label] || []).map(item => ({
                      ...item,
                      image: item.image_url // map image_url to image for the component
                    }))}
                  />
                </div>
              ))}
            </div>
          </section>
        </motion.div>
      </main>
    </>
  );
};

export default Catering; 