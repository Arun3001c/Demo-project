import { useState, useEffect } from 'react';
import { FiSearch, FiTrash2, FiMail, FiUsers } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { newsletterService } from '../../services';
import { Modal, LoadingSpinner } from '../../components/common';

const Newsletter = () => {
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => {
    fetchSubscribers();
  }, []);

  const fetchSubscribers = async () => {
    try {
      const data = await newsletterService.getAll();
      setSubscribers(Array.isArray(data) ? data : data?.data || []);
    } catch (error) {
      toast.error('Failed to fetch subscribers');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await newsletterService.delete(id);
      toast.success('Subscriber removed successfully');
      setSubscribers((prev) => prev.filter((s) => s._id !== id));
      setDeleteConfirm(null);
    } catch (error) {
      toast.error('Failed to remove subscriber');
    }
  };

  const filteredSubscribers = subscribers.filter((subscriber) =>
    subscriber.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleExport = () => {
    const emails = subscribers.map((s) => s.email).join('\n');
    const blob = new Blob([emails], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'newsletter-subscribers.txt';
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Subscribers exported successfully');
  };

  if (loading) {
    return <LoadingSpinner text="Loading subscribers..." />;
  }

  return (
    <div>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-secondary">Newsletter Subscribers</h1>
          <p className="text-gray-500">{subscribers.length} total subscribers</p>
        </div>
        {subscribers.length > 0 && (
          <button onClick={handleExport} className="btn-primary">
            <FiMail className="w-5 h-5" />
            Export Emails
          </button>
        )}
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by email..."
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      {/* Subscribers List */}
      {filteredSubscribers.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl">
          <FiUsers className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500">No subscribers found</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left py-4 px-6 font-medium text-gray-500">#</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-500">Email Address</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-500">Subscribed On</th>
                  <th className="text-right py-4 px-6 font-medium text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredSubscribers.map((subscriber, index) => (
                  <tr key={subscriber._id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6 text-gray-500">{index + 1}</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <FiMail className="w-5 h-5 text-primary" />
                        </div>
                        <span className="font-medium text-secondary">{subscriber.email}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <p className="text-gray-500">
                        {new Date(subscriber.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </p>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-end">
                        <button
                          onClick={() => setDeleteConfirm(subscriber._id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          title="Remove subscriber"
                        >
                          <FiTrash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Remove Subscriber"
        size="sm"
      >
        <p className="text-gray-600 mb-6">
          Are you sure you want to remove this subscriber? This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <button
            onClick={() => setDeleteConfirm(null)}
            className="flex-1 py-3 border border-gray-200 rounded-xl font-medium hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => handleDelete(deleteConfirm)}
            className="flex-1 py-3 bg-red-500 text-white font-semibold rounded-xl hover:bg-red-600 transition-colors"
          >
            Remove
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default Newsletter;
