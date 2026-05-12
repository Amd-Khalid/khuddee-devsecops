import { useEffect, useState, Fragment } from 'react';
import { supabase } from '../../lib/supabase';
import AdminLayout from '@/components/AdminLayout';
import { Dialog, Transition } from '@headlessui/react';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'next/router';

interface HiringRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  position: string;
  location: string;
  start_date: string;
  duration?: string;
  requirements: string;
  budget?: string;
  additional_info?: string;
  status: string;
  created_at: string;
}

type StatusTab = 'all' | 'pending' | 'approved' | 'rejected' | 'archived';

export default function HiringRequests() {
  const router = useRouter();
  const { user, loading: authLoading, isAdminUser } = useAuth();
  const [requests, setRequests] = useState<HiringRequest[]>([]);
  const [fetching, setFetching] = useState(true);
  const [activeTab, setActiveTab] = useState<StatusTab>('all');
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [requestToDelete, setRequestToDelete] = useState<HiringRequest | null>(null);

  useEffect(() => {
    if (!authLoading && (!user || !isAdminUser)) {
      router.replace('/admin/login');
      return;
    }
    if (!authLoading && user && isAdminUser) {
      fetchRequests();
    }
  }, [user, authLoading, isAdminUser]);

  const fetchRequests = async () => {
    setFetching(true);
    try {
      const { data, error } = await supabase
        .from('hiring_requests')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) {
        if ((error as any).code === 'PGRST116') {
          console.error('Access denied');
        } else {
          console.error('Error fetching requests:', error);
        }
      } else {
        setRequests(data || []);
      }
    } catch (error) {
      console.error('Error fetching requests:', error);
    } finally {
      setFetching(false);
    }
  };

  const updateStatus = async (id: string, newStatus: string) => {
    if (!user || !isAdminUser) {
      console.error('Access denied');
      return;
    }
    try {
      const { error } = await supabase
        .from('hiring_requests')
        .update({ status: newStatus })
        .eq('id', id);
      if (error) {
        if ((error as any).code === 'PGRST116') {
          console.error('Access denied');
        } else {
          console.error('Error updating status:', error);
        }
      } else {
        fetchRequests();
      }
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const deleteRequest = async () => {
    if (!requestToDelete) return;
    if (!user || !isAdminUser) {
      console.error('Access denied');
      return;
    }
    try {
      const { error } = await supabase
        .from('hiring_requests')
        .delete()
        .eq('id', requestToDelete.id);
      if (error) {
        if ((error as any).code === 'PGRST116') {
          console.error('Access denied');
        } else {
          console.error('Error deleting request:', error);
        }
      } else {
        fetchRequests();
        setDeleteConfirmOpen(false);
        setRequestToDelete(null);
      }
    } catch (error) {
      console.error('Error deleting request:', error);
    }
  };

  const filteredRequests = requests.filter(request => {
    if (activeTab === 'all') return true;
    return request.status === activeTab;
  });

  const getStatusCount = (status: StatusTab) => {
    if (status === 'all') return requests.length;
    return requests.filter(r => r.status === status).length;
  };

  const StatusBadge = ({ count }: { count: number }) => (
    <span className="ml-2 px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded-full">
      {count}
    </span>
  );

  return (
    <AdminLayout>
      <div className="container mx-auto px-2 sm:px-4 py-6 sm:py-8">
        <h1 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Hiring Requests</h1>
        {/* Status Tabs */}
        <div className="mb-6 border-b border-gray-200">
          <nav className="-mb-px flex space-x-4 sm:space-x-8 overflow-x-auto">
            {(['all', 'pending', 'approved', 'rejected', 'archived'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm sm:text-base ${
                  activeTab === tab
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                <StatusBadge count={getStatusCount(tab)} />
              </button>
            ))}
          </nav>
        </div>
        {fetching ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-300 border-t-blue-600"></div>
            <p className="mt-4 text-gray-500">Loading requests...</p>
          </div>
        ) : filteredRequests.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-500">No {activeTab === 'all' ? '' : activeTab} requests found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-[900px] sm:min-w-full bg-white border border-gray-200 text-xs sm:text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="px-2 sm:px-4 py-2 sm:py-3 border-b text-left">Name</th>
                  <th className="px-2 sm:px-4 py-2 sm:py-3 border-b text-left">Job Details</th>
                  <th className="px-2 sm:px-4 py-2 sm:py-3 border-b text-left">Requirements</th>
                  <th className="px-2 sm:px-4 py-2 sm:py-3 border-b text-left">Budget</th>
                  <th className="px-2 sm:px-4 py-2 sm:py-3 border-b text-left">Status</th>
                  <th className="px-2 sm:px-4 py-2 sm:py-3 border-b text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredRequests.map((request) => (
                  <tr key={request.id} className="hover:bg-gray-50">
                    <td className="px-2 sm:px-4 py-2 sm:py-4 border-b">
                      <div className="font-medium">{request.name}</div>
                      <div className="text-xs sm:text-sm text-gray-500">{request.email}</div>
                      <div className="text-xs sm:text-sm text-gray-500">{request.phone}</div>
                      {request.company && (
                        <div className="text-xs sm:text-sm text-gray-500">{request.company}</div>
                      )}
                    </td>
                    <td className="px-2 sm:px-4 py-2 sm:py-4 border-b">
                      <div>Position: {request.position}</div>
                      <div>Location: {request.location}</div>
                      <div>Start Date: {request.start_date}</div>
                      {request.duration && <div>Duration: {request.duration}</div>}
                    </td>
                    <td className="px-2 sm:px-4 py-2 sm:py-4 border-b">
                      <div>{request.requirements}</div>
                      {request.additional_info && (
                        <div className="text-xs text-gray-500 mt-1">{request.additional_info}</div>
                      )}
                    </td>
                    <td className="px-2 sm:px-4 py-2 sm:py-4 border-b">
                      {request.budget}
                    </td>
                    <td className="px-2 sm:px-4 py-2 sm:py-4 border-b">
                      <span className={`px-2 py-1 rounded-full text-xs sm:text-sm ${
                        request.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        request.status === 'approved' ? 'bg-green-100 text-green-800' :
                        request.status === 'rejected' ? 'bg-red-100 text-red-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {request.status}
                      </span>
                    </td>
                    <td className="px-2 sm:px-4 py-2 sm:py-4 border-b">
                      <div className="flex space-x-2">
                        <select
                          value={request.status}
                          onChange={(e) => updateStatus(request.id, e.target.value)}
                          className="p-1 sm:p-2 border rounded text-xs sm:text-sm"
                        >
                          <option value="pending">Pending</option>
                          <option value="approved">Approved</option>
                          <option value="rejected">Rejected</option>
                          <option value="archived">Archive</option>
                        </select>
                        {(request.status === 'rejected' || request.status === 'archived') && (
                          <button
                            onClick={() => {
                              setRequestToDelete(request);
                              setDeleteConfirmOpen(true);
                            }}
                            className="p-1 sm:p-2 text-red-600 hover:text-red-800"
                          >
                            Delete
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
      </div>
      {/* Delete Confirmation Dialog */}
      <Transition.Root show={deleteConfirmOpen} as={Fragment}>
        <Dialog as="div" className="relative z-10" onClose={() => setDeleteConfirmOpen(false)}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black bg-opacity-25" />
          </Transition.Child>
          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                  <Dialog.Title as="h3" className="text-lg font-medium leading-6 text-gray-900">
                    Delete Hiring Request
                  </Dialog.Title>
                  <div className="mt-2">
                    <p className="text-sm text-gray-500">
                      Are you sure you want to delete this hiring request? This action cannot be undone.
                    </p>
                  </div>
                  <div className="mt-4 flex justify-end space-x-3">
                    <button
                      type="button"
                      className="inline-flex justify-center rounded-md border border-transparent bg-red-100 px-4 py-2 text-sm font-medium text-red-900 hover:bg-red-200"
                      onClick={deleteRequest}
                    >
                      Delete
                    </button>
                    <button
                      type="button"
                      className="inline-flex justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                      onClick={() => setDeleteConfirmOpen(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition.Root>
    </AdminLayout>
  );
} 