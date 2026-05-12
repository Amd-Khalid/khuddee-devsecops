import { createContext, useContext, useEffect, useState } from 'react';
import { User } from '@supabase/supabase-js';
import { supabase, isAdmin, getAdminRole } from '../lib/supabase';

type AuthContextType = {
  user: User | null;
  loading: boolean;
  isAdminUser: boolean;
  adminRole: 'admin' | 'super_admin' | null;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  checkAdminStatus: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [adminLoading, setAdminLoading] = useState(true);
  const [isAdminUser, setIsAdminUser] = useState(false);
  const [adminRole, setAdminRole] = useState<'admin' | 'super_admin' | null>(null);

  const checkAdminStatus = async () => {
    if (!user) {
      setIsAdminUser(false);
      setAdminRole(null);
      setAdminLoading(false);
      return;
    }

    try {
      const adminStatus = await isAdmin();
      const role = await getAdminRole();
      setIsAdminUser(adminStatus);
      setAdminRole(role);
    } catch (error) {
      console.error('Error checking admin status:', error);
      setIsAdminUser(false);
      setAdminRole(null);
    } finally {
      setAdminLoading(false);
    }
  };

  useEffect(() => {
    // Check active sessions and sets the user
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Listen for changes on auth state
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Check admin status when user changes
  useEffect(() => {
    setAdminLoading(true);
    checkAdminStatus();
  }, [user]);

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    setIsAdminUser(false);
    setAdminRole(null);
    setAdminLoading(true);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      loading: loading || adminLoading, 
      isAdminUser, 
      adminRole, 
      signIn, 
      signOut, 
      checkAdminStatus 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
} 