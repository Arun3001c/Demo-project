import api from './api';

const authService = {
  // Login admin (server sets httpOnly cookie)
  login: async (credentials) => {
    try {
      // server expects { username, password } — map from email if provided
      const payload = {
        username: credentials.username || credentials.email || credentials.user,
        password: credentials.password,
      };
      // Server sets cookie on successful login
      await api.post('/auth/login', payload);
      // Verify and get user payload
      const verify = await api.get('/auth/verify');
      if (verify.data && verify.data.ok) {
        const user = verify.data.user;
        localStorage.setItem('adminUser', JSON.stringify(user));
        return { success: true, admin: user };
      }
      return { success: false, message: verify.data?.message || 'Unable to verify after login' };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || err.message };
    }
  },

  // Register admin
  register: async (userData) => {
    // If server supports register, it should set a cookie similarly; try and verify afterwards
    try {
      await api.post('/auth/register', userData);
      const verify = await api.get('/auth/verify');
      if (verify.data && verify.data.ok) {
        const user = verify.data.user;
        localStorage.setItem('adminUser', JSON.stringify(user));
        return { success: true, admin: user };
      }
      return { success: false, message: 'Registration succeeded but verification failed' };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || err.message };
    }
  },

  // Logout admin
  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch (err) {
      // ignore
    }
    localStorage.removeItem('adminUser');
  },

  // Get current admin
  getCurrentAdmin: () => {
    const user = localStorage.getItem('adminUser');
    return user ? JSON.parse(user) : null;
  },

  // Check if authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('adminUser');
  },

  // Verify token validity and return user if valid else false
  verifyToken: async () => {
    try {
      const response = await api.get('/auth/verify');
      if (response.data && response.data.ok) return response.data.user;
      return false;
    } catch {
      return false;
    }
  },
};

export default authService;
