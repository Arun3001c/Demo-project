import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiStar, FiUsers } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { clientService } from '../../services';
import { Modal, FormInput, FormTextarea, ImageUpload, LoadingSpinner } from '../../components/common';

const API_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';

const Clients = () => {
  const navigate = useNavigate();
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    testimonial: '',
    rating: 5,
    image: null,
  });
  const [imagePreview, setImagePreview] = useState('');

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      const data = await clientService.getAll();
      console.log('GET /clients response:', data);
      let clientsList = [];
      if (Array.isArray(data)) {
        clientsList = data;
      } else if (Array.isArray(data?.data)) {
        clientsList = data.data;
      } else if (Array.isArray(data?.payload)) {
        clientsList = data.payload;
      } else {
        console.warn('Unexpected /clients response shape, defaulting to empty array');
      }
      setClients(clientsList);
    } catch (error) {
      console.error('Failed to fetch clients:', error);
      if (error.code === 'ECONNABORTED') {
        toast.error('Request timed out. Please try again.');
      } else {
        toast.error(error.response?.data?.message || error.message || 'Failed to fetch clients');
      }
    } finally {
      setLoading(false);
    }
  };

  const getImageUrl = (image) => {
    if (!image) return 'https://via.placeholder.com/100?text=No+Image';
    if (image.startsWith('http')) return image;
    return `${API_URL}${image}`;
  };

  const handleOpenModal = (client = null) => {
    if (client) {
      setEditingClient(client);
      setFormData({
        name: client.name,
        company: client.company,
        testimonial: client.testimonial,
        rating: client.rating || 5,
        image: null,
      });
      setImagePreview(getImageUrl(client.image));
    } else {
      setEditingClient(null);
      setFormData({
        name: '',
        company: '',
        testimonial: '',
        rating: 5,
        image: null,
      });
      setImagePreview('');
    }
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingClient(null);
    setFormData({ name: '', company: '', testimonial: '', rating: 5, image: null });
    setImagePreview('');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, image: file }));
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.company || !formData.testimonial) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      setFormLoading(true);
      // ensure rating is within 1-5
      const rating = Math.min(5, Math.max(1, Number(formData.rating || 5)));
      const data = new FormData();
      data.append('name', formData.name);
      data.append('company', formData.company);
      data.append('testimonial', formData.testimonial);
      data.append('rating', rating);
      if (formData.image) {
        data.append('image', formData.image);
      }

      if (editingClient) {
        const updated = await clientService.update(editingClient._id, data);
        // update local list without refetching
        setClients((prev) => prev.map((c) => (c._id === updated._id ? updated : c)));
        toast.success('Client updated successfully');
      } else {
        const created = await clientService.create(data);
        // prepend new client to UI list
        setClients((prev) => [created, ...prev]);
        toast.success('Client added successfully');
      }

      handleCloseModal();
    } catch (error) {
      if (error.response?.status === 401) {
        toast.error('Please login to perform this action');
        navigate('/admin/login');
        return;
      }
      toast.error(error.response?.data?.message || 'Failed to save client');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await clientService.delete(id);
      toast.success('Client deleted successfully');
      setClients((prev) => prev.filter((c) => c._id !== id));
      setDeleteConfirm(null);
    } catch (error) {
      if (error.response?.status === 401) {
        toast.error('Please login to perform this action');
        navigate('/admin/login');
        return;
      }
      toast.error('Failed to delete client');
    }
  };

  const filteredClients = clients.filter(
    (client) =>
      client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <LoadingSpinner text="Loading clients..." />;
  }

  return (
    <div>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-secondary">Clients</h1>
          <p className="text-gray-500">Manage client testimonials</p>
        </div>
        <button onClick={() => handleOpenModal()} className="btn-primary">
          <FiPlus className="w-5 h-5" />
          Add Client
        </button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search clients..."
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      {/* Clients Grid */}
      {filteredClients.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl">
          <FiUsers className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500">No clients found</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClients.map((client) => (
            <div key={client._id} className="bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all">
              <div className="flex items-start gap-4 mb-4">
                <img
                  src={getImageUrl(client.image)}
                  alt={client.name}
                  className="w-16 h-16 rounded-full object-cover ring-2 ring-primary/20"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/100?text=No+Image';
                  }}
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-secondary">{client.name}</h3>
                  <p className="text-gray-500 text-sm">{client.company}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <FiStar
                        key={i}
                        className={`w-4 h-4 ${
                          i < (client.rating || 5) ? 'text-primary fill-primary' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 text-sm line-clamp-3 mb-4">"{client.testimonial}"</p>
              <div className="flex items-center justify-end gap-2 pt-4 border-t border-gray-100">
                <button
                  onClick={() => handleOpenModal(client)}
                  className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <FiEdit2 className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setDeleteConfirm(client._id)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <FiTrash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        title={editingClient ? 'Edit Client' : 'Add New Client'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          <FormInput
            label="Client Name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Enter client name"
            required
          />

          <FormInput
            label="Company"
            name="company"
            value={formData.company}
            onChange={handleInputChange}
            placeholder="Enter company name"
            required
          />

          <FormTextarea
            label="Testimonial"
            name="testimonial"
            value={formData.testimonial}
            onChange={handleInputChange}
            placeholder="Write the client's testimonial..."
            rows={4}
            required
          />

          <div>
            <label className="block text-sm font-medium text-secondary mb-2">
              Rating
            </label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, rating: star }))}
                  className="p-1"
                >
                  <FiStar
                    className={`w-8 h-8 transition-colors ${
                      star <= formData.rating
                        ? 'text-primary fill-primary'
                        : 'text-gray-300 hover:text-primary'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <ImageUpload
            label="Client Photo"
            name="image"
            onChange={handleImageChange}
            preview={imagePreview}
          />

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={handleCloseModal}
              className="flex-1 py-3 border border-gray-200 rounded-xl font-medium hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={formLoading}
              className="flex-1 py-3 bg-primary text-secondary font-semibold rounded-xl hover:bg-yellow-400 transition-colors disabled:opacity-50"
            >
              {formLoading ? 'Saving...' : editingClient ? 'Update Client' : 'Add Client'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Client"
        size="sm"
      >
        <p className="text-gray-600 mb-6">
          Are you sure you want to delete this client? This action cannot be undone.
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

export default Clients;
