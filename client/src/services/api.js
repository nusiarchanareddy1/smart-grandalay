import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});

API.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem('librasmart_user') || 'null');
  if (user?.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data)
};

export const booksAPI = {
  getAll: () => API.get('/books'),
  getById: (id) => API.get(`/books/${id}`),
  search: (params) => API.get('/books/search', { params }),
  fetchISBN: (isbn) => API.get(`/books/isbn/${isbn}`),
  create: (data) => API.post('/books', data),
  update: (id, data) => API.put(`/books/${id}`, data),
  delete: (id) => API.delete(`/books/${id}`)
};

export const borrowAPI = {
  borrow: (bookId) => API.post('/borrow', { bookId }),
  returnBook: (recordId) => API.put('/return', { recordId }),
  getStudentBooks: () => API.get('/student/books')
};

export const dashboardAPI = {
  admin: () => API.get('/dashboard/admin'),
  student: () => API.get('/dashboard/student')
};

export const notificationAPI = {
  getAll: () => API.get('/notifications'),
  markRead: () => API.put('/notifications/read'),
  checkDue: () => API.get('/notifications/check-due')
};

export default API;
