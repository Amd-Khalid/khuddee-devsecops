import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import AdminLayout from '@/components/AdminLayout';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'next/router';

interface Inquiry {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: string;
  created_at: string;
}

type InquiryStatus = 'all' | 'unread' | 'read' | 'archived';

const STATUS_TABS: { status: InquiryStatus; label: string }[] = [
  { status: 'all', label: 'All Inquiries' },
  { status: 'unread', label: 'Unread' },
  { status: 'read', label: 'Read' },
  { status: 'archived', label: 'Archived' },
];

export default function Inquiries() {
  const router = useRouter();
  const { user, loading: authLoading, isAdminUser } = useAuth();
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [fetching, setFetching] = useState(true);
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [activeTab, setActiveTab] = useState<InquiryStatus>('all');
  const [inquiryToDelete, setInquiryToDelete] = useState<Inquiry | null>(null);

  useEffect(() => {
    if (!authLoading && (!user || !isAdminUser)) {
      router.replace('/admin/login');
      return;
    }
    if (!authLoading && user && isAdminUser) {
      fetchInquiries();
    }
  }, [user, authLoading, isAdminUser]);

  const fetchInquiries = async () => {
    setFetching(true);
    try {
      let query = supabase
        .from('contact_inquiries')
        .select('*')
        .order('created_at', { ascending: false });

      if (activeTab !== 'all') {
        query = query.eq('status', activeTab);
      }

      const { data, error } = await query;

      if (error) {
        if ((error as any).code === 'PGRST116') {
          console.error('Access denied');
        } else {
          console.error('Error fetching inquiries:', error);
        }
      } else {
        setInquiries(data || []);
      }
    } catch (error) {
      console.error('Error fetching inquiries:', error);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    if (user && isAdminUser) {
      fetchInquiries();
    }
  }, [activeTab, user, isAdminUser]);

  const updateStatus = async (id: number, newStatus: string) => {
    if (!user || !isAdminUser) {
      console.error('Access denied');
      return;
    }
    try {
      const { error } = await supabase
        .from('contact_inquiries')
        .update({ status: newStatus })
        .eq('id', id);

      if (error) {
        if ((error as any).code === 'PGRST116') {
          console.error('Access denied');
        } else {
          console.error('Error updating status:', error);
        }
      } else {
        fetchInquiries();
      }
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const deleteInquiry = async (id: number) => {
    if (!user || !isAdminUser) {
      console.error('Access denied');
      return;
    }
    try {
      const { error } = await supabase
        .from('contact_inquiries')
        .delete()
        .eq('id', id);

      if (error) {
        if ((error as any).code === 'PGRST116') {
          console.error('Access denied');
        } else {
          console.error('Error deleting inquiry:', error);
        }
      } else {
        setInquiryToDelete(null);
        fetchInquiries();
      }
    } catch (error) {
      console.error('Error deleting inquiry:', error);
    }
  };

  const openInquiryModal = (inquiry: Inquiry) => {
    setSelectedInquiry(inquiry);
    if (inquiry.status === 'unread') {
      updateStatus(inquiry.id, 'read');
    }
  };

  const closeInquiryModal = () => {
    setSelectedInquiry(null);
  };

  const filteredInquiries = inquiries;

  return (
    <AdminLayout>
      <div className="container mx-auto px-2 sm:px-4 py-6 sm:py-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
          <h1 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-0">Contact Inquiries</h1>
        </div>

        {/* Status Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-4 sm:space-x-8 overflow-x-auto">
              {STATUS_TABS.map(({ status, label }) => (
                <button
                  key={status}
                  onClick={() => setActiveTab(status)}
                  className={`
                    whitespace-nowrap py-2 sm:py-4 px-1 border-b-2 font-medium text-sm sm:text-base
                    ${activeTab === status
                      ? 'border-accent text-accent'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}
                  `}
                >
                  {label}
                  <span className="ml-2 text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                    {status === 'all' 
                      ? inquiries.length 
                      : inquiries.filter(inquiry => inquiry.status === status).length}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {fetching ? (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-accent border-t-transparent"></div>
            <p className="mt-2 text-gray-600">Loading inquiries...</p>
          </div>
        ) : filteredInquiries.length === 0 ? (
          <div className="text-center py-8 bg-gray-50 rounded-lg">
            <p className="text-gray-600">No inquiries found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-[600px] sm:min-w-full bg-white border border-gray-200 text-xs sm:text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="px-2 sm:px-6 py-2 sm:py-3 border-b text-left">Contact Info</th>
                  <th className="px-2 sm:px-6 py-2 sm:py-3 border-b text-left">Subject</th>
                  <th className="px-2 sm:px-6 py-2 sm:py-3 border-b text-left">Message</th>
                  <th className="px-2 sm:px-6 py-2 sm:py-3 border-b text-left">Status</th>
                  <th className="px-2 sm:px-6 py-2 sm:py-3 border-b text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredInquiries.map((inquiry) => (
                  <tr 
                    key={inquiry.id} 
                    className="hover:bg-gray-50 cursor-pointer"
                    onClick={() => openInquiryModal(inquiry)}
                  >
                    <td className="px-2 sm:px-6 py-2 sm:py-4 border-b">
                      <div className="font-medium">{inquiry.name}</div>
                      <div className="text-xs sm:text-sm text-gray-500">{inquiry.email}</div>
                      <div className="text-xs text-gray-400">
                        {new Date(inquiry.created_at).toLocaleString()}
                      </div>
                    </td>
                    <td className="px-2 sm:px-6 py-2 sm:py-4 border-b">
                      <div className="font-medium">{inquiry.subject}</div>
                    </td>
                    <td className="px-2 sm:px-6 py-2 sm:py-4 border-b">
                      <div className="max-w-xs truncate">{inquiry.message}</div>
                    </td>
                    <td className="px-2 sm:px-6 py-2 sm:py-4 border-b">
                      <span className={`px-2 py-1 rounded-full text-xs sm:text-sm ${
                        inquiry.status === 'unread' ? 'bg-yellow-100 text-yellow-800' :
                        inquiry.status === 'read' ? 'bg-green-100 text-green-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {inquiry.status}
                      </span>
                    </td>
                    <td className="px-2 sm:px-6 py-2 sm:py-4 border-b" onClick={(e) => e.stopPropagation()}>
                      <div className="flex gap-2">
                        <select
                          value={inquiry.status}
                          onChange={(e) => updateStatus(inquiry.id, e.target.value)}
                          className="p-1 sm:p-2 border rounded text-xs sm:text-sm"
                        >
                          <option value="unread">Unread</option>
                          <option value="read">Read</option>
                          <option value="archived">Archived</option>
                        </select>
                        {(inquiry.status === 'read' || inquiry.status === 'archived') && (
                          <button
                            onClick={() => setInquiryToDelete(inquiry)}
                            className="p-1 sm:p-2 text-red-600 hover:text-red-800"
                            title="Delete Inquiry"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {inquiryToDelete && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full">
              <h3 className="text-lg font-semibold mb-4">Delete Inquiry</h3>
              <p className="text-gray-600 mb-6">
                Are you sure you want to delete this inquiry? This action cannot be undone.
              </p>
              <div className="flex justify-end gap-4">
                <button
                  onClick={() => setInquiryToDelete(null)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800"
                >
                  Cancel
                </button>
                <button
                  onClick={() => deleteInquiry(inquiryToDelete.id)}
                  className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Inquiry Details Modal */}
        {selectedInquiry && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-2 sm:p-4 z-50">
            <div className="bg-white rounded-lg p-3 sm:p-6 w-full max-w-xs sm:max-w-2xl max-h-[90vh] overflow-y-auto relative">
              <button
                onClick={closeInquiryModal}
                className="absolute top-2 sm:top-3 right-2 sm:right-3 text-gray-500 hover:text-gray-700"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <h2 className="text-lg sm:text-xl font-bold mb-2 sm:mb-4">Inquiry Details</h2>
              <div className="space-y-1 sm:space-y-2 text-gray-700 text-xs sm:text-sm">
                <p><strong>Name:</strong> {selectedInquiry.name}</p>
                <p><strong>Email:</strong> {selectedInquiry.email}</p>
                <p><strong>Subject:</strong> {selectedInquiry.subject}</p>
                <p><strong>Message:</strong></p>
                <div className="border p-2 sm:p-3 rounded bg-gray-50 max-h-40 overflow-y-auto" style={{ whiteSpace: 'normal', overflowWrap: 'anywhere' }}>
                  {selectedInquiry.message}
                </div>
                <p><strong>Status:</strong> {selectedInquiry.status}</p>
                <p><strong>Received:</strong> {new Date(selectedInquiry.created_at).toLocaleString()}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
} 