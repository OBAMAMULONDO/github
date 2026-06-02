import api from './client';

export const authApi = {
  login: (data) => api.post('/auth/login', data).then((r) => r.data),
  register: (data) => api.post('/auth/register', data).then((r) => r.data),
  me: () => api.get('/auth/me').then((r) => r.data),
  logout: () => api.post('/auth/logout').then((r) => r.data),
  forgot: (data) => api.post('/auth/forgot-password', data).then((r) => r.data),
  reset: (data) => api.post('/auth/reset-password', data).then((r) => r.data),
  changePassword: (data) => api.post('/auth/change-password', data).then((r) => r.data),
};

export const userApi = {
  list: (params) => api.get('/users', { params }).then((r) => r.data),
  get: (id) => api.get(`/users/${id}`).then((r) => r.data),
  create: (data) => api.post('/users', data, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data),
  update: (id, data) => api.put(`/users/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data),
  remove: (id) => api.delete(`/users/${id}`).then((r) => r.data),
  bulkRemove: (ids) => api.delete('/users/bulk', { data: { ids } }).then((r) => r.data),
};

export const dashboardApi = {
  stats: () => api.get('/dashboard/stats').then((r) => r.data),
  activities: () => api.get('/dashboard/activities').then((r) => r.data),
};

export const activityApi = {
  list: (params) => api.get('/activities', { params }).then((r) => r.data),
};
