import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import AdminLayout from '../../components/AdminLayout';

interface Order {
  id: string;
  total_amount: number;
  payment_method: string;
  created_at: string;
  customer_name: string;
  customer_email: string;
  items: any[];
  status: string;
}

interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
}

const PAYMENT_METHODS = [
  { key: 'cash', label: 'Cash' },
  { key: 'card', label: 'Card' },
  { key: 'easypaisa', label: 'EasyPaisa' },
  { key: 'jazzcash', label: 'JazzCash' },
];

const ORDER_STATUSES = [
  { key: 'pending', label: 'Pending' },
  { key: 'preparing', label: 'Preparing' },
  { key: 'completed', label: 'Completed' },
  { key: 'cancelled', label: 'Cancelled' },
];

export default function AdminAnalytics() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);
    setError(null);
    try {
      // Fetch orders with items
      const { data: ordersData, error: ordersError } = await supabase
        .from('orders')
        .select('id, total_amount, payment_method, created_at, customer_name, customer_email, items, status');
      if (ordersError) throw ordersError;

      // Fetch menu items
      const { data: menuData, error: menuError } = await supabase
        .from('menu_items')
        .select('id, name, price, category');
      if (menuError) throw menuError;

      setOrders(ordersData || []);
      setMenuItems(menuData || []);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  }

  // Helper functions
  const today = new Date();
  const todayStr = today.toISOString().slice(0, 10);
  const monthStr = today.toISOString().slice(0, 7);
  const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);

  const ordersToday = orders.filter(o => o.created_at.slice(0, 10) === todayStr);
  const ordersMonth = orders.filter(o => o.created_at.slice(0, 7) === monthStr);
  const ordersWeek = orders.filter(o => new Date(o.created_at) >= weekAgo);

  // Overview calculations
  const totalOrdersToday = ordersToday.length;
  const totalOrdersMonth = ordersMonth.length;
  const totalOrdersWeek = ordersWeek.length;
  const totalAmountToday = ordersToday.reduce((sum, o) => sum + (o.total_amount || 0), 0);
  const totalAmountMonth = ordersMonth.reduce((sum, o) => sum + (o.total_amount || 0), 0);
  const totalAmountWeek = ordersWeek.reduce((sum, o) => sum + (o.total_amount || 0), 0);

  // Payment method stats
  const paymentStats = PAYMENT_METHODS.map(pm => {
    const ordersByMethod = orders.filter(o => o.payment_method === pm.key);
    const amountByMethod = ordersByMethod.reduce((sum, o) => sum + (o.total_amount || 0), 0);
    return {
      ...pm,
      count: ordersByMethod.length,
      amount: amountByMethod,
    };
  });

  // Status stats
  const statusStats = ORDER_STATUSES.map(status => {
    const ordersByStatus = orders.filter(o => o.status === status.key);
    const amountByStatus = ordersByStatus.reduce((sum, o) => sum + (o.total_amount || 0), 0);
    return {
      ...status,
      count: ordersByStatus.length,
      amount: amountByStatus,
    };
  });

  // Popular items analysis
  const itemStats = menuItems.map(item => {
    const itemOrders = orders.filter(order => 
      order.items?.some((orderItem: any) => orderItem.id === item.id)
    );
    const totalQuantity = itemOrders.reduce((sum, order) => {
      const orderItem = order.items?.find((oi: any) => oi.id === item.id);
      return sum + (orderItem?.quantity || 0);
    }, 0);
    const totalRevenue = itemOrders.reduce((sum, order) => {
      const orderItem = order.items?.find((oi: any) => oi.id === item.id);
      return sum + ((orderItem?.quantity || 0) * item.price);
    }, 0);
    return {
      ...item,
      orders: itemOrders.length,
      quantity: totalQuantity,
      revenue: totalRevenue,
    };
  }).sort((a, b) => b.quantity - a.quantity).slice(0, 10);

  // Customer insights
  const customerStats = orders.reduce((acc, order) => {
    const email = order.customer_email;
    if (!acc[email]) {
      acc[email] = {
        email,
        name: order.customer_name,
        orders: 0,
        totalSpent: 0,
        lastOrder: order.created_at,
      };
    }
    acc[email].orders++;
    acc[email].totalSpent += order.total_amount;
    if (new Date(order.created_at) > new Date(acc[email].lastOrder)) {
      acc[email].lastOrder = order.created_at;
    }
    return acc;
  }, {} as Record<string, any>);

  const topCustomers = Object.values(customerStats)
    .sort((a: any, b: any) => b.totalSpent - a.totalSpent)
    .slice(0, 10);

  // Revenue trends (last 7 days)
  const dailyRevenue = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today.getTime() - i * 24 * 60 * 60 * 1000);
    const dateStr = date.toISOString().slice(0, 10);
    const dayOrders = orders.filter(o => o.created_at.slice(0, 10) === dateStr);
    const revenue = dayOrders.reduce((sum, o) => sum + (o.total_amount || 0), 0);
    return {
      date: dateStr,
      revenue,
      orders: dayOrders.length,
    };
  }).reverse();

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'revenue', label: 'Revenue', icon: '💰' },
    { id: 'items', label: 'Popular Items', icon: '🍽️' },
    { id: 'customers', label: 'Customers', icon: '👥' },
    { id: 'trends', label: 'Trends', icon: '📈' },
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">Total Orders Today</h2>
          <div className="text-3xl font-bold text-accent">{totalOrdersToday}</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">Total Orders This Month</h2>
          <div className="text-3xl font-bold text-accent">{totalOrdersMonth}</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">Total Amount Today</h2>
          <div className="text-3xl font-bold text-green-600">Rs {totalAmountToday.toLocaleString()}</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">Total Amount This Month</h2>
          <div className="text-3xl font-bold text-green-600">Rs {totalAmountMonth.toLocaleString()}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-6 text-center">Orders by Payment Method</h2>
          <div className="grid grid-cols-2 gap-4">
            {paymentStats.map(pm => (
              <div key={pm.key} className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-xl font-bold text-dark mb-1">{pm.label}</div>
                <div className="text-2xl font-bold text-accent mb-1">{pm.count}</div>
                <div className="text-sm text-gray-600">Orders</div>
                <div className="text-lg font-bold text-green-600 mt-2">Rs {pm.amount.toLocaleString()}</div>
                <div className="text-xs text-gray-500">Total Amount</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-6 text-center">Orders by Status</h2>
          <div className="space-y-3">
            {statusStats.map(status => (
              <div key={status.key} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">{status.label}</div>
                  <div className="text-sm text-gray-600">{status.count} orders</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-green-600">Rs {status.amount.toLocaleString()}</div>
                  <div className="text-xs text-gray-500">Total Revenue</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderRevenue = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">Today's Revenue</h2>
          <div className="text-3xl font-bold text-green-600">Rs {totalAmountToday.toLocaleString()}</div>
          <div className="text-sm text-gray-600 mt-1">{totalOrdersToday} orders</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">This Week's Revenue</h2>
          <div className="text-3xl font-bold text-green-600">Rs {totalAmountWeek.toLocaleString()}</div>
          <div className="text-sm text-gray-600 mt-1">{totalOrdersWeek} orders</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">This Month's Revenue</h2>
          <div className="text-3xl font-bold text-green-600">Rs {totalAmountMonth.toLocaleString()}</div>
          <div className="text-sm text-gray-600 mt-1">{totalOrdersMonth} orders</div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-6 text-center">Daily Revenue (Last 7 Days)</h2>
        <div className="space-y-3">
          {dailyRevenue.map(day => (
            <div key={day.date} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">
                  {new Date(day.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                </div>
                <div className="text-sm text-gray-600">{day.orders} orders</div>
              </div>
              <div className="text-right">
                <div className="font-bold text-green-600">Rs {day.revenue.toLocaleString()}</div>
                <div className="text-xs text-gray-500">Revenue</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderItems = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-6 text-center">Top 10 Most Popular Items</h2>
        <div className="space-y-4">
          {itemStats.map((item, index) => (
            <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>
                <div>
                  <div className="font-medium text-gray-900">{item.name}</div>
                  <div className="text-sm text-gray-600">{item.category} • Rs {item.price}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-accent">{item.quantity} sold</div>
                <div className="text-sm text-green-600">Rs {item.revenue.toLocaleString()}</div>
                <div className="text-xs text-gray-500">{item.orders} orders</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderCustomers = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-6 text-center">Top 10 Customers by Spending</h2>
        <div className="space-y-4">
          {topCustomers.map((customer: any, index) => (
            <div key={customer.email} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>
                <div>
                  <div className="font-medium text-gray-900">{customer.name}</div>
                  <div className="text-sm text-gray-600">{customer.email}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-green-600">Rs {customer.totalSpent.toLocaleString()}</div>
                <div className="text-sm text-accent">{customer.orders} orders</div>
                <div className="text-xs text-gray-500">
                  Last: {new Date(customer.lastOrder).toLocaleDateString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderTrends = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4 text-center">Average Order Value</h2>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent">
              Rs {orders.length > 0 ? (orders.reduce((sum, o) => sum + o.total_amount, 0) / orders.length).toFixed(0) : 0}
            </div>
            <div className="text-sm text-gray-600 mt-1">per order</div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4 text-center">Total Customers</h2>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent">{Object.keys(customerStats).length}</div>
            <div className="text-sm text-gray-600 mt-1">unique customers</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-6 text-center">Revenue Growth</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <div className="font-medium text-gray-900">Today vs Yesterday</div>
              <div className="text-sm text-gray-600">Revenue comparison</div>
            </div>
            <div className="text-right">
              <div className="font-bold text-green-600">
                {totalAmountToday > 0 ? '+' : ''}Rs {totalAmountToday.toLocaleString()}
              </div>
              <div className="text-xs text-gray-500">Today's revenue</div>
            </div>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <div className="font-medium text-gray-900">This Week vs Last Week</div>
              <div className="text-sm text-gray-600">Weekly comparison</div>
            </div>
            <div className="text-right">
              <div className="font-bold text-green-600">
                Rs {totalAmountWeek.toLocaleString()}
              </div>
              <div className="text-xs text-gray-500">This week's revenue</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverview();
      case 'revenue':
        return renderRevenue();
      case 'items':
        return renderItems();
      case 'customers':
        return renderCustomers();
      case 'trends':
        return renderTrends();
      default:
        return renderOverview();
    }
  };

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Analytics Dashboard</h1>
        
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center space-x-2">
            <span className="text-sm font-medium">{error}</span>
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                    activeTab === tab.id
                      ? 'border-accent text-accent'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
          
          <div className="p-6">
            {loading ? (
              <div className="flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                  <div className="inline-block animate-spin rounded-full h-10 w-10 border-4 border-accent border-t-transparent mb-4"></div>
                  <p className="text-gray-600">Loading analytics...</p>
                </div>
              </div>
            ) : (
              renderTabContent()
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
} 