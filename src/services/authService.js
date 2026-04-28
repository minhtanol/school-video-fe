import api from './api';

const login = async (username, password) => {
  const response = await api.post('/auth/login', { username, password });
  if (response.data.token) {
    localStorage.setItem('token', response.data.token);
    localStorage.setItem('role', response.data.role);
    localStorage.setItem('userId', response.data.userId);
    localStorage.setItem('username', response.data.username);
  }
  return response.data;
};

const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
  localStorage.removeItem('userId');
  localStorage.removeItem('username');
};

const getCurrentUser = () => ({
  token: localStorage.getItem('token'),
  role: localStorage.getItem('role'),
  userId: localStorage.getItem('userId'),
  username: localStorage.getItem('username'),
});

const isAuthenticated = () => !!localStorage.getItem('token');

const authService = { login, logout, getCurrentUser, isAuthenticated };
export default authService;