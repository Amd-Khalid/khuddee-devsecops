import AdminLayout from '../../components/AdminLayout';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../../context/AuthContext';
import Link from 'next/link';
import { supabase } from '../../lib/supabase';

interface DashboardStats {
  totalOrders: number;
  pendingOrders: number;
  totalMenuItems: number;
  totalCateringRequests: number;
  totalInquiries: number;
  recentOrders: any[];
}

export default function AdminDashboard() {
  const { user, loading, isAdminUser } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats>({
    totalOrders: 0,
    pendingOrders: 0,
    totalMenuItems: 0,
    totalCateringRequests: 0,
    totalInquiries: 0,
    recentOrders: []
  });
  const [loadingStats, setLoadingStats] = useState(true);

  useEffect(() => {
    if (!loading) {
      if (!user || !isAdminUser) {
        router.replace('/admin/login');
        return;
      }
      
      if (user && isAdminUser) {
        fetchDashboardStats();
      }
    }
  }, [user, loading, isAdminUser, router]);

  const fetchDashboardStats = async () => {
    setLoadingStats(true);
    try {
      // Fetch orders count
      const { count: ordersCount } = await supabase
        .from('orders')
        .select('*', { count: 'exact', head: true });

      // Fetch pending orders count
      const { count: pendingCount } = await supabase
        .from('orders')
        .select('*', { count: 'exact', head: true })
        .in('status', ['pending', 'awaiting_verification', 'Preparing']);

      // Fetch menu items count
      const { count: menuItemsCount } = await supabase
        .from('menu_items')
        .select('*', { count: 'exact', head: true });

      // Fetch catering requests count
      const { count: cateringCount } = await supabase
        .from('catering_requests')
        .select('*', { count: 'exact', head: true });

      // Fetch inquiries count
      const { count: inquiriesCount } = await supabase
        .from('contact_inquiries')
        .select('*', { count: 'exact', head: true });

      // Fetch recent orders
      const { data: recentOrders } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(5);

      setStats({
        totalOrders: ordersCount || 0,
        pendingOrders: pendingCount || 0,
        totalMenuItems: menuItemsCount || 0,
        totalCateringRequests: cateringCount || 0,
        totalInquiries: inquiriesCount || 0,
        recentOrders: recentOrders || []
      });
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    } finally {
      setLoadingStats(false);
    }
  };

  if (loading || !user || !isAdminUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-accent border-t-transparent"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  const StatCard = ({ title, value, icon, color, link }: { title: string; value: number; icon: string; color: string; link?: string }) => (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200 ${link ? 'cursor-pointer' : ''}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
        </div>
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${color}`}>
          <span className="text-xl">{icon}</span>
        </div>
      </div>
    </div>
  );

  const QuickActionCard = ({ title, description, icon, href, color }: { title: string; description: string; icon: string; href: string; color: string }) => (
    <Link href={href} className="block">
      <div className={`bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200 hover:scale-105 ${color}`}>
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-gradient-to-r from-accent to-primary rounded-lg flex items-center justify-center">
            <span className="text-white text-xl">{icon}</span>
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
            <p className="text-sm text-gray-600">{description}</p>
          </div>
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  );

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-accent to-primary rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold mb-2">Welcome back, Admin!</h1>
              <p className="text-accent-100">Here's what's happening with your restaurant today.</p>
            </div>
            <div className="hidden md:block">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <span className="text-2xl">🍽️</span>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Orders"
            value={stats.totalOrders}
            icon="🛒"
            color="bg-blue-50 text-blue-600"
            link="/admin/orders"
          />
          <StatCard
            title="Pending Orders"
            value={stats.pendingOrders}
            icon="⏳"
            color="bg-yellow-50 text-yellow-600"
            link="/admin/orders"
          />
          <StatCard
            title="Menu Items"
            value={stats.totalMenuItems}
            icon="🍽️"
            color="bg-green-50 text-green-600"
            link="/admin/menu-items"
          />
          <StatCard
            title="Catering Requests"
            value={stats.totalCateringRequests}
            icon="🎉"
            color="bg-purple-50 text-purple-600"
            link="/admin/catering-requests"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-4">
              <QuickActionCard
                title="Manage Menu Items"
                description="Add, edit, or remove menu items"
                icon="🍽️"
                href="/admin/menu-items"
                color="hover:bg-gray-50"
              />
              <QuickActionCard
                title="View Orders"
                description="Check and manage customer orders"
                icon="🛒"
                href="/admin/orders"
                color="hover:bg-gray-50"
              />
              <QuickActionCard
                title="Catering Requests"
                description="Handle catering service requests"
                icon="🎉"
                href="/admin/catering-requests"
                color="hover:bg-gray-50"
              />
              <QuickActionCard
                title="Customer Inquiries"
                description="Respond to customer messages"
                icon="💬"
                href="/admin/inquiries"
                color="hover:bg-gray-50"
              />
              <QuickActionCard
                title="Analytics"
                description="View order and payment analytics"
                icon="📊"
                href="/admin/analytics"
                color="hover:bg-gray-50"
              />
            </div>
          </div>

          {/* Recent Orders */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Recent Orders</h2>
              <Link href="/admin/orders" className="text-sm text-accent hover:text-accent/80">
                View All
              </Link>
            </div>
            {loadingStats ? (
              <div className="text-center py-8">
                <div className="inline-block animate-spin rounded-full h-6 w-6 border-2 border-accent border-t-transparent"></div>
              </div>
            ) : stats.recentOrders.length > 0 ? (
              <div className="space-y-3">
                {stats.recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{order.customer_name}</p>
                      <p className="text-sm text-gray-600">Rs {order.total_amount}</p>
                    </div>
                    <div className="text-right">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        order.status === 'completed' ? 'bg-green-100 text-green-800' :
                        order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        order.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {order.status}
                      </span>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(order.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <p>No recent orders</p>
              </div>
            )}
          </div>
        </div>

        {/* Help Section */}
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-6">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xl">❓</span>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Need Help?</h2>
              <p className="text-gray-600 mb-3">
                If you need assistance with any part of the admin panel, please contact the system administrator.
              </p>
              <div className="flex space-x-3">
                <button className="px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors text-sm">
                  Contact Support
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                  View Documentation
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
} 