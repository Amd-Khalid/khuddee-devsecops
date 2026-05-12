import { createClient, Session } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Initialize Supabase client with session persistence
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    detectSessionInUrl: false,
  },
});

// Helper to fetch the current session and user
async function getSession(): Promise<Session | null> {
  const { data: { session }, error } = await supabase.auth.getSession();
  if (error) {
    console.error('[supabase.ts] Error fetching session:', error);
    return null;
  }
  return session;
}

// Check if the current user has admin or super_admin role
export const isAdmin = async (): Promise<boolean> => {
  const session = await getSession();
  if (!session) {
    return false;
  }

  const userId = session.user.id;
  const { data: adminUser, error } = await supabase
    .from('admin_users')
    .select('role')
    .eq('id', userId)
    .single();

  if (error || !adminUser) {
    console.error('[supabase.ts] Admin lookup error:', error, 'adminUser:', adminUser);
    return false;
  }
  return adminUser.role === 'admin' || adminUser.role === 'super_admin';
};

// Retrieve the admin role of the current user
export const getAdminRole = async (): Promise<'admin' | 'super_admin' | null> => {
  const session = await getSession();
  if (!session) {
    return null;
  }

  const userId = session.user.id;
  const { data: adminUser, error } = await supabase
    .from('admin_users')
    .select('role')
    .eq('id', userId)
    .single();

  if (error || !adminUser) {
    console.error('[supabase.ts] Admin role lookup error:', error, 'adminUser:', adminUser);
    return null;
  }
  return adminUser.role as 'admin' | 'super_admin';
};

// Generic image upload utility
export const uploadImage = async (file: File, bucket: string, folder: string = ''): Promise<string> => {
  try {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}_${Math.random().toString(36).substring(2)}.${fileExt}`;
    const filePath = folder ? `${folder}/${fileName}` : fileName;

    const { data: uploadData, error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(filePath, file, { cacheControl: '3600', upsert: false });

    if (uploadError) {
      console.error('[supabase.ts] Upload error:', uploadError);
      throw new Error(`Failed to upload image: ${uploadError.message}`);
    }

    const { data: { publicUrl } } = supabase.storage
      .from(bucket)
      .getPublicUrl(uploadData.path);

    return publicUrl;
  } catch (error) {
    console.error('[supabase.ts] Image upload error:', error);
    throw error;
  }
};

// Specific upload functions
export const uploadMenuImage = (file: File) => uploadImage(file, 'menu-images', 'items');
export const uploadCateringImage = (file: File) => uploadImage(file, 'catering-images', 'items');
export const uploadPaymentProof = (file: File) => uploadImage(file, 'orders', 'payment-proofs');

// Data fetching helpers
export const fetchMenuItems = async () => {
  const { data, error } = await supabase
    .from('menu_items')
    .select('*')
    .eq('is_available', true)
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return data;
};

export const fetchCategories = async () => {
  const { data, error } = await supabase
    .from('menu_categories')
    .select('*')
    .order('name');
  if (error) throw new Error(error.message);
  return data;
};

export const fetchCateringCategories = async () => {
  const { data, error } = await supabase
    .from('catering_menu_categories')
    .select('*')
    .order('name');
  if (error) throw new Error(error.message);
  return data;
};

export const fetchCateringMenuItems = async () => {
  const { data, error } = await supabase
    .from('catering_menu_items')
    .select('*')
    .eq('is_available', true)
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return data;
};

export const fetchOrders = async () => {
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return data;
};

export const fetchContactInquiries = async () => {
  const { data, error } = await supabase
    .from('contact_inquiries')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return data;
};

export const fetchCateringRequests = async () => {
  const { data, error } = await supabase
    .from('catering_requests')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return data;
};

// CRUD operations for menu_items
export const createMenuItem = async (itemData: any) => {
  const timestamp = new Date().toISOString();
  const { data, error } = await supabase
    .from('menu_items')
    .insert([{ ...itemData, created_at: timestamp, updated_at: timestamp }])
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
};

export const updateMenuItem = async (id: string, itemData: any) => {
  const { data, error } = await supabase
    .from('menu_items')
    .update({ ...itemData, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
};

export const deleteMenuItem = async (id: string) => {
  const { error } = await supabase
    .from('menu_items')
    .delete()
    .eq('id', id);
  if (error) throw new Error(error.message);
  return true;
};

// TypeScript types for tables
export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image_url: string;
  is_available: boolean;
  created_at: string;
  updated_at?: string;
};

export type Category = {
  id: string;
  name: string;
  description?: string;
  created_at: string;
};

export type CateringCategory = {
  id: string;
  name: string;
  description?: string;
  created_at: string;
};

export type CateringMenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category_id: string;
  image_url: string;
  is_available: boolean;
  created_at: string;
  updated_at?: string;
};

export type Order = {
  id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  delivery_address: string;
  city: string;
  zip_code: string;
  payment_method: string;
  total_amount: number;
  status: string;
  items: OrderItem[];
  payment_proof_url?: string;
  payment_verified?: boolean;
  created_at: string;
  updated_at?: string;
};

export type OrderItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  instructions?: string;
  image?: string;
};

export type ContactInquiry = {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  created_at: string;
  updated_at?: string;
};

export type CateringRequest = {
  id: string;
  name: string;
  email: string;
  phone: string;
  event_date: string;
  event_type: string;
  guest_count: number;
  message: string;
  status: string;
  created_at: string;
  updated_at?: string;
};

export type OperatingHours = {
  id: string;
  day_of_week: number;
  open_time: string;
  close_time: string;
  is_closed: boolean;
};

export type AdminUser = {
  id: string;
  email: string;
  role: 'admin' | 'super_admin';
  created_at: string;
  updated_at?: string;
};
