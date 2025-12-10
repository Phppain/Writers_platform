import axios from 'axios';
const API = axios.create({ baseURL: 'http://localhost:5028/api' });

export const addComment = (postId, data) => API.post(`/posts/${postId}/comments`, data);
export const getComments = (postId) => API.get(`/posts/${postId}/comments`);