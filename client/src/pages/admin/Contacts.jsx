import { useState, useEffect } from 'react';
import { FiSearch, FiTrash2, FiMail, FiEye, FiCheck } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { contactService } from '../../services';
import { Modal, LoadingSpinner } from '../../components/common';

const Contacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedContact, setSelectedContact] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const data = await contactService.getAll();
      setContacts(Array.isArray(data) ? data : data?.data || []);
    } catch (error) {
      toast.error('Failed to fetch contacts');
    } finally {
      setLoading(false);
    }
  };

  const handleView = async (contact) => {
    setSelectedContact(contact);
    if (!contact.isRead) {
      try {
        await contactService.markAsRead(contact._id);
        setContacts((prev) =>
          prev.map((c) => (c._id === contact._id ? { ...c, isRead: true } : c))
        );
      } catch (error) {
        console.error('Failed to mark as read:', error);
      }
    }
  };

  const handleDelete = async (id) => {
    try {
      await contactService.delete(id);
      toast.success('Contact deleted successfully');
      setContacts((prev) => prev.filter((c) => c._id !== id));
      setDeleteConfirm(null);
    } catch (error) {
      toast.error('Failed to delete contact');
    }
  };

  const filteredContacts = contacts.filter(
    (contact) =>
      contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const unreadCount = contacts.filter((c) => !c.isRead).length;

  if (loading) {
    return <LoadingSpinner text="Loading contacts..." />;
  }

  return (
    <div>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-secondary">Contact Messages</h1>
          <p className="text-gray-500">
            {contacts.length} total messages • {unreadCount} unread
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search messages..."
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      {/* Contacts List */}
      {filteredContacts.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl">
          <FiMail className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500">No contact messages found</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left py-4 px-6 font-medium text-gray-500">Sender</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-500">Subject</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-500">Date</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-500">Status</th>
                  <th className="text-right py-4 px-6 font-medium text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredContacts.map((contact) => (
                  <tr
                    key={contact._id}
                    className={`hover:bg-gray-50 transition-colors ${!contact.isRead ? 'bg-primary/5' : ''}`}
                  >
                    <td className="py-4 px-6">
                      <div>
                        <p className={`font-medium ${!contact.isRead ? 'text-secondary' : 'text-gray-700'}`}>
                          {contact.name}
                        </p>
                        <p className="text-sm text-gray-500">{contact.email}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <p className="text-gray-700 truncate max-w-xs">{contact.subject}</p>
                    </td>
                    <td className="py-4 px-6">
                      <p className="text-gray-500 text-sm">
                        {new Date(contact.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </p>
                    </td>
                    <td className="py-4 px-6">
                      {contact.isRead ? (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                          <FiCheck className="w-3 h-3" /> Read
                        </span>
                      ) : (
                        <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                          New
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleView(contact)}
                          className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                          title="View"
                        >
                          <FiEye className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(contact._id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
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

      {/* View Contact Modal */}
      <Modal
        isOpen={!!selectedContact}
        onClose={() => setSelectedContact(null)}
        title="Contact Message"
        size="lg"
      >
        {selectedContact && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-500">Name</label>
                <p className="font-medium text-secondary">{selectedContact.name}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Email</label>
                <p className="font-medium text-secondary">{selectedContact.email}</p>
              </div>
            </div>
            <div>
              <label className="text-sm text-gray-500">Subject</label>
              <p className="font-medium text-secondary">{selectedContact.subject}</p>
            </div>
            <div>
              <label className="text-sm text-gray-500">Message</label>
              <p className="text-gray-700 whitespace-pre-wrap bg-gray-50 p-4 rounded-xl mt-1">
                {selectedContact.message}
              </p>
            </div>
            <div className="text-sm text-gray-500">
              Received: {new Date(selectedContact.createdAt).toLocaleString()}
            </div>
            <div className="flex gap-3 pt-4">
              <a
                href={`mailto:${selectedContact.email}?subject=Re: ${selectedContact.subject}`}
                className="flex-1 py-3 bg-primary text-secondary font-semibold rounded-xl hover:bg-yellow-400 transition-colors text-center"
              >
                Reply via Email
              </a>
              <button
                onClick={() => setSelectedContact(null)}
                className="flex-1 py-3 border border-gray-200 rounded-xl font-medium hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Contact"
        size="sm"
      >
        <p className="text-gray-600 mb-6">
          Are you sure you want to delete this message? This action cannot be undone.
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
            Delete
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default Contacts;
