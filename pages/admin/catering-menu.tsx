'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { supabase, MenuItem, uploadImage } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import AdminLayout from '../../components/AdminLayout';

export default function CateringMenuPage() {
  const { user, loading, isAdminUser } = useAuth();
  const router = useRouter();
  const [items, setItems] = useState<MenuItem[]>([]);
  const [form, setForm] = useState<Partial<MenuItem>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [formLoading, setFormLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [categories, setCategories] = useState<string[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Move fetchData to top-level so it can be called after add/edit/delete
  const fetchData = async () => {
    setFetching(true);
    try {
      // Fetch all catering menu items
      const { data: itemsData, error: itemsError } = await supabase
        .from('catering_menu_items')
        .select('*')
        .order('created_at', { ascending: false });

      if (itemsError) {
        console.error("Error fetching catering menu items:", itemsError);
        setError("Failed to load catering menu items");
        return;
      }
      setItems(itemsData || []);

      // Fetch all categories from catering_menu_categories
      const { data: categoriesData, error: categoriesError } = await supabase
        .from('catering_menu_categories')
        .select('name')
        .order('display_order', { ascending: true });

      if (categoriesError) {
        console.error('Error fetching categories:', categoriesError);
        setError('Failed to load categories');
      } else if (categoriesData) {
        setCategories(categoriesData.map((c: { name: string }) => c.name));
      }
    } catch (error) {
      console.error("Error in fetchData:", error);
      setError("An unexpected error occurred while loading data");
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    if (!loading && (!user || !isAdminUser)) {
      router.replace('/admin/login');
      return;
    }
    if (loading || !user || !isAdminUser) return;
    fetchData();
  }, [user, loading, isAdminUser, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user || !isAdminUser) {
      setError('Access denied. Admin privileges required.');
      return;
    }
    setFormLoading(true);
    setError(null);
    let image_url = form.image_url || '';
    
    try {
      if (imageFile) {
        image_url = await uploadImage(imageFile, 'menu-images', 'catering');
      }
      
      if (editingId) {
        // Update
        const { error } = await supabase.from('catering_menu_items').update({ ...form, image_url }).eq('id', editingId);
        if (error) {
          if (error.code === 'PGRST116') {
            throw new Error('Access denied. Admin privileges required.');
          }
          throw error;
        }
      } else {
        // Insert
        const { error } = await supabase.from('catering_menu_items').insert([{ ...form, image_url }]);
        if (error) {
          if (error.code === 'PGRST116') {
            throw new Error('Access denied. Admin privileges required.');
          }
          throw error;
        }
      }
      setForm({});
      setImageFile(null);
      setEditingId(null);
      setShowForm(false);
      await fetchData();
    } catch (err: any) {
      console.error('Form submission error:', err);
      setError(err.message || 'An error occurred while saving the catering menu item');
    } finally {
      setFormLoading(false);
    }
  }

  function startEdit(item: any) {
    setForm(item);
    setEditingId(item.id);
    setImageFile(null);
    setShowForm(true);
  }

  function openAddForm() {
    setForm({});
    setEditingId(null);
    setImageFile(null);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setForm({});
    setEditingId(null);
    setImageFile(null);
    setError(null);
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this catering menu item?')) return;
    if (!user || !isAdminUser) {
      setError('Access denied. Admin privileges required.');
      return;
    }
    const { error } = await supabase.from('catering_menu_items').delete().eq('id', id);
    if (error) {
      if (error.code === 'PGRST116') {
        setError('Access denied. Admin privileges required.');
      } else {
        setError(error.message);
      }
    } else {
      await fetchData();
    }
  }

  // Filter items based on search query and category
  const filteredItems = items.filter(item => {
    const matchesSearch = searchQuery === '' || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  if (loading || fetching || !user || !isAdminUser) return (
    <AdminLayout>
      <div className="p-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mb-4"></div>
            <p className="text-gray-600">Loading catering menu items...</p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Catering Menu Items</h1>
            <p className="text-gray-600 mt-1">Manage your catering menu items and categories</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:flex-none">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1116.65 16.65z" />
                </svg>
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-accent focus:border-accent text-sm"
                placeholder="Search menu items..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
            <select
              className="block w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-lg focus:ring-accent focus:border-accent text-sm"
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
            >
              <option value="all">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <button
              className="bg-accent text-white px-6 py-2 rounded-lg font-medium hover:bg-accent/90 transition-colors"
              onClick={openAddForm}
            >
              + Add Item
            </button>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-600">
            {filteredItems.length} item{filteredItems.length !== 1 ? 's' : ''} found
          </p>
          <button
            onClick={openAddForm}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-accent to-primary text-white px-4 py-2 rounded-lg hover:from-accent/90 hover:to-primary/90 transition-all duration-200 transform hover:scale-105"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>Add New Item</span>
          </button>
        </div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center space-x-2">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm font-medium">{error}</span>
          </div>
        )}

        {/* Catering Menu Items Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map(item => (
              <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200">
                {item.image_url && (
                  <div className="h-48 bg-gray-100 overflow-hidden">
                    <img 
                      src={item.image_url} 
                      alt={item.name} 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
                      onError={(e) => {
                        // Use placeholder image if the original fails to load
                        e.currentTarget.src = '/images/placeholder.svg';
                      }}
                    />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-gray-900 mb-1">{item.name}</h3>
                      <p className="text-sm text-gray-600 line-clamp-2">{item.description}</p>
                    </div>
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ml-2 ${
                      item.is_available 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {item.is_available ? 'Available' : 'Unavailable'}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-sm text-gray-500">
                      <span className="font-medium text-gray-900">Rs {item.price}</span>
                    </div>
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      {item.category}
                    </span>
                  </div>
                  
                  <div className="flex gap-2">
                    <button 
                      onClick={() => startEdit(item)}
                      className="flex-1 flex items-center justify-center space-x-1 bg-yellow-50 text-yellow-700 px-3 py-2 rounded-lg hover:bg-yellow-100 transition-colors text-sm font-medium"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      <span>Edit</span>
                    </button>
                    <button 
                      onClick={() => handleDelete(item.id)}
                      className="flex-1 flex items-center justify-center space-x-1 bg-red-50 text-red-700 px-3 py-2 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No catering menu items found</h3>
            <p className="text-gray-600 mb-4">
              {searchQuery || selectedCategory !== 'all' 
                ? 'Try adjusting your search or filter criteria.' 
                : 'Get started by adding your first catering menu item.'}
            </p>
            {!searchQuery && selectedCategory === 'all' && (
              <button
                onClick={openAddForm}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-accent to-primary text-white px-4 py-2 rounded-lg hover:from-accent/90 hover:to-primary/90 transition-all duration-200"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span>Add First Item</span>
              </button>
            )}
          </div>
        )}
        {/* Popup Form */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 rounded-t-2xl">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      {editingId ? 'Edit Catering Menu Item' : 'Add New Catering Menu Item'}
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">
                      {editingId ? 'Update the catering menu item details below.' : 'Fill in the details to add a new catering menu item.'}
                    </p>
                  </div>
                  <button 
                    onClick={closeForm}
                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
              <form className="p-6 space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Item Name *
                    </label>
                    <input 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-colors" 
                      value={form.name || ''} 
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))} 
                      required 
                      placeholder="Enter item name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Category *
                    </label>
                    <select
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-colors"
                      value={form.category || ''}
                      onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                      required
                    >
                      <option value="" disabled>Select category</option>
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-colors resize-none" 
                    rows={3}
                    value={form.description || ''} 
                    onChange={e => setForm(f => ({ ...f, description: e.target.value }))} 
                    placeholder="Enter item description"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Price (PKR) *
                    </label>
                    <input
                      type="number"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-colors"
                      value={form.price || ''}
                      onChange={e => setForm(f => ({ ...f, price: Number(e.target.value) }))}
                      min={0}
                      required
                      placeholder="Enter price"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Image
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={e => setImageFile(e.target.files?.[0] || null)}
                    />
                    {form.image_url && (
                      <img src={form.image_url} alt="Preview" className="mt-2 h-24 rounded-lg object-cover" />
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <label className="inline-flex items-center">
                    <input
                      type="checkbox"
                      className="form-checkbox h-5 w-5 text-accent"
                      checked={form.is_available ?? true}
                      onChange={e => setForm(f => ({ ...f, is_available: e.target.checked }))}
                    />
                    <span className="ml-2 text-sm text-gray-700">Available</span>
                  </label>
                  <button
                    type="submit"
                    className="ml-auto bg-accent text-white px-6 py-2 rounded-lg font-medium hover:bg-accent/90 transition-colors disabled:opacity-60"
                    disabled={formLoading}
                  >
                    {formLoading ? 'Saving...' : (editingId ? 'Update' : 'Add')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
} 