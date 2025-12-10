import axios from 'axios';
const API = axios.create({ baseURL: 'http://localhost:5028/api' });

export const register = (data) => API.post('/users/register', data);
export const login = (data) => API.post('/users/login', data);
export const updateUser = (id, data) => API.put(`/users/${id}`, data);
export const deleteUser = (id) => API.delete(`/users/${id}`);