import api from './api';

const clientService = {
  // Get all clients (public)
  getAll: async () => {
    // increase timeout for potentially slow responses (e.g., large images or slow DB queries)
    const response = await api.get('/clients', { timeout: 20000 });
    return response.data;
  },

  // Get single client
  getById: async (id) => {
    const response = await api.get(`/clients/${id}`);
    return response.data;
  },

  // Create client (admin)
  create: async (formData) => {
    const response = await api.post('/clients', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Update client (admin)
  update: async (id, formData) => {
    const response = await api.put(`/clients/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Delete client (admin)
  delete: async (id) => {
    const response = await api.delete(`/clients/${id}`);
    return response.data;
  },
};

export default clientService;
