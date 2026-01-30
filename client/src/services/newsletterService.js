import api from './api';

const newsletterService = {
  // Subscribe to newsletter (public)
  subscribe: async (email) => {
    // server endpoint is POST /subscribe
    const response = await api.post('/subscribe', { email });
    return response.data;
  },

  // Get all subscribers (admin)
  getAll: async () => {
    const response = await api.get('/subscribers');
    return response.data;
  },

  // Delete subscriber (admin)
  delete: async (id) => {
    const response = await api.delete(`/subscribers/${id}`);
    return response.data;
  },
};

export default newsletterService;
