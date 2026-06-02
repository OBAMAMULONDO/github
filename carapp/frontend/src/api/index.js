import api from './client';

export const auth = {
  login: (d) => api.post('/auth/login', d).then((r) => r.data),
  register: (d) => api.post('/auth/register', d).then((r) => r.data),
  me: () => api.get('/auth/me').then((r) => r.data),
};
export const vehicles = {
  list: (params) => api.get('/vehicles', { params }).then((r) => r.data),
  get: (id) => api.get(`/vehicles/${id}`).then((r) => r.data),
  availability: (id, params) => api.get(`/vehicles/${id}/availability`, { params }).then((r) => r.data),
  create: (fd) => api.post('/vehicles', fd, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data),
  update: (id, fd) => api.put(`/vehicles/${id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data),
  remove: (id) => api.delete(`/vehicles/${id}`).then((r) => r.data),
};
export const bookings = {
  create: (d) => api.post('/bookings', d).then((r) => r.data),
  mine: () => api.get('/bookings/me').then((r) => r.data),
  list: (params) => api.get('/bookings', { params }).then((r) => r.data),
  get: (id) => api.get(`/bookings/${id}`).then((r) => r.data),
  setStatus: (id, status) => api.patch(`/bookings/${id}/status`, { status }).then((r) => r.data),
  cancel: (id, reason) => api.post(`/bookings/${id}/cancel`, { reason }).then((r) => r.data),
};
export const categories = {
  list: () => api.get('/categories').then((r) => r.data),
  create: (d) => api.post('/categories', d).then((r) => r.data),
  update: (id, d) => api.put(`/categories/${id}`, d).then((r) => r.data),
  remove: (id) => api.delete(`/categories/${id}`).then((r) => r.data),
};
export const users = {
  list: (params) => api.get('/users', { params }).then((r) => r.data),
  get: (id) => api.get(`/users/${id}`).then((r) => r.data),
  update: (id, fd) => api.put(`/users/${id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data),
  uploadDocument: (fd) => api.post('/users/me/documents', fd, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data),
};
export const dashboard = {
  stats: () => api.get('/dashboard/stats').then((r) => r.data),
  recent: () => api.get('/dashboard/recent').then((r) => r.data),
};
export const reports = {
  bookingsCsv: `${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/reports/bookings.csv`,
  vehiclesCsv: `${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/reports/vehicles.csv`,
  invoicePdf: (id) => `${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/reports/invoice/${id}.pdf`,
};
