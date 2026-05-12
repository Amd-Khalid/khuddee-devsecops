'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import AdminLayout from '../../components/AdminLayout';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  TouchSensor
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import {CSS} from '@dnd-kit/utilities';

interface CateringCategory {
  id: number;
  name: string;
  display_order: number;
}

function SortableCateringCategory({cat, index, onNameChange, onDelete, saving, disabled}: any) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({id: cat.id});

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.7 : 1,
    background: isDragging ? '#f9fafb' : undefined
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200 ${isDragging ? 'shadow-lg' : ''}`}
      {...attributes}
      {...listeners}
    >
      <div className="flex items-center gap-4 p-4">
        <div className="cursor-grab active:cursor-grabbing p-2 hover:bg-gray-100 rounded transition-colors">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-gray-400"
          >
            <circle cx="9" cy="12" r="1" />
            <circle cx="9" cy="5" r="1" />
            <circle cx="9" cy="19" r="1" />
            <circle cx="15" cy="12" r="1" />
            <circle cx="15" cy="5" r="1" />
            <circle cx="15" cy="19" r="1" />
          </svg>
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500 font-medium">#{index + 1}</span>
            <input
              className="flex-1 border-0 bg-transparent text-lg font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-inset rounded px-2 py-1 disabled:opacity-50"
              value={cat.name}
              onChange={e => onNameChange(cat.id, e.target.value)}
              disabled={disabled}
            />
          </div>
        </div>
        
        <button
          className="flex items-center justify-center space-x-1 bg-red-50 text-red-700 px-3 py-2 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={() => onDelete(cat.id)}
          disabled={saving || disabled}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          <span>Delete</span>
        </button>
      </div>
    </div>
  );
}

export default function AdminCateringCategories() {
  const { user, loading, isAdminUser } = useAuth();
  const router = useRouter();
  const [categories, setCategories] = useState<CateringCategory[]>([]);
  const [newCategory, setNewCategory] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && (!user || !isAdminUser)) {
      router.replace('/admin/login');
      return;
    }
    if (!loading && user && isAdminUser) fetchCategories();
  }, [user, loading, isAdminUser, router]);

  async function fetchCategories() {
    const { data, error } = await supabase.from('catering_menu_categories').select('*').order('display_order', { ascending: true });
    if (error) setError(error.message);
    else setCategories(data || []);
  }

  async function handleAddCategory(e: React.FormEvent) {
    e.preventDefault();
    if (!user || !isAdminUser) {
      setError('Access denied. Admin privileges required.');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const maxOrder = categories.length > 0 ? Math.max(...categories.map(c => c.display_order)) : 0;
      const { error } = await supabase.from('catering_menu_categories').insert([{ name: newCategory, display_order: maxOrder + 1 }]);
      if (error) throw error;
      setNewCategory('');
      fetchCategories();
    } catch (err: any) {
      if (err.code === 'PGRST116') {
        setError('Access denied. Admin privileges required.');
      } else {
        setError(err.message);
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleNameChange(id: number, newName: string) {
    if (!user || !isAdminUser) {
      setError('Access denied. Admin privileges required.');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const { error } = await supabase.from('catering_menu_categories').update({ name: newName }).eq('id', id);
      if (error) throw error;
      setCategories(categories => categories.map(cat => cat.id === id ? { ...cat, name: newName } : cat));
    } catch (err: any) {
      if (err.code === 'PGRST116') {
        setError('Access denied. Admin privileges required.');
      } else {
        setError(err.message);
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm('Are you sure you want to delete this category?')) return;
    if (!user || !isAdminUser) {
      setError('Access denied. Admin privileges required.');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const { error } = await supabase.from('catering_menu_categories').delete().eq('id', id);
      if (error) throw error;
      fetchCategories();
    } catch (err: any) {
      if (err.code === 'PGRST116') {
        setError('Access denied. Admin privileges required.');
      } else {
        setError(err.message);
      }
    } finally {
      setSaving(false);
    }
  }

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 100, tolerance: 5 } })
  );

  async function handleDragEnd(event: any) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    if (!user || !isAdminUser) {
      setError('Access denied. Admin privileges required.');
      return;
    }
    const oldIndex = categories.findIndex(cat => cat.id === active.id);
    const newIndex = categories.findIndex(cat => cat.id === over.id);
    const newCategories = arrayMove(categories, oldIndex, newIndex).map((cat, idx) => ({ ...cat, display_order: idx + 1 }));
    setCategories(newCategories);
    setSaving(true);
    setError(null);
    try {
      const { error } = await supabase.from('catering_menu_categories').upsert(
        newCategories.map(cat => ({ id: cat.id, name: cat.name, display_order: cat.display_order }))
      );
      if (error) throw error;
    } catch (err: any) {
      if (err.code === 'PGRST116') {
        setError('Access denied. Admin privileges required.');
      } else {
        setError(err.message);
      }
      fetchCategories();
    } finally {
      setSaving(false);
    }
  }

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Catering Categories</h1>
            <p className="text-gray-600 mt-1">Manage your catering menu categories and their display order</p>
          </div>
        </div>

        {/* Add Category Form */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Add New Catering Category</h2>
          <form className="flex flex-col sm:flex-row gap-3" onSubmit={handleAddCategory}>
            <div className="flex-1">
              <input
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-colors"
                placeholder="Enter category name"
                value={newCategory}
                onChange={e => setNewCategory(e.target.value)}
                required
                disabled={loading || !user || !isAdminUser || saving}
              />
            </div>
            <button 
              type="submit" 
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-accent to-primary text-white px-6 py-3 rounded-lg hover:from-accent/90 hover:to-primary/90 transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={saving || loading || !user || !isAdminUser}
            >
              {saving ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Adding...</span>
                </div>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  <span>Add Category</span>
                </>
              )}
            </button>
          </form>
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

        {/* Categories List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Manage Catering Categories</h2>
            <p className="text-sm text-gray-600 mt-1">Drag and drop to reorder categories</p>
          </div>
          
          <div className="p-6">
            {loading || !user || !isAdminUser ? (
              <div className="flex items-center justify-center min-h-[200px]">
                <div className="text-center">
                  <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-accent border-t-transparent mb-4"></div>
                  <p className="text-gray-600">Loading categories...</p>
                </div>
              </div>
            ) : categories.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No catering categories found</h3>
                <p className="text-gray-600">Get started by adding your first category above.</p>
              </div>
            ) : (
              <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                <SortableContext items={categories.map(cat => cat.id)} strategy={verticalListSortingStrategy}>
                  <div className="space-y-3">
                    {categories.map((cat, idx) => (
                      <SortableCateringCategory
                        key={cat.id}
                        cat={cat}
                        index={idx}
                        onNameChange={handleNameChange}
                        onDelete={handleDelete}
                        saving={saving}
                        disabled={loading || !user || !isAdminUser || saving}
                      />
                    ))}
                  </div>
                </SortableContext>
              </DndContext>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
} 