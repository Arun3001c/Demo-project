import api from './api';

const contactService = {
  // Submit contact form (public)
  submit: async (contactData) => {
    // server endpoint is POST /contact
    const response = await api.post('/contact', contactData);
    return response.data;
  },

  // Get all contacts (admin)
  getAll: async () => {
    const response = await api.get('/contacts');
    return response.data;
  },

  // Get single contact
  getById: async (id) => {
    const response = await api.get(`/contacts/${id}`);
    return response.data;
  },

  // Mark as read (admin)
  markAsRead: async (id) => {
    const response = await api.put(`/contacts/${id}/read`);
    return response.data;
  },

  // Delete contact (admin)
  delete: async (id) => {
    const response = await api.delete(`/contacts/${id}`);
    return response.data;
  },
};

export default contactService;
