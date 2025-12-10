import axios from 'axios';
const API = axios.create({ baseURL: 'http://localhost:5028/api' });

export const getPosts = () => API.get('/posts');
export const getPostById = (id) => API.get(`/posts/${id}`);
export const publishPost = (data) => API.post('/posts', data);
export const ratePost = (id, rating) => API.post(`/posts/${id}/rate`, { rating });
export const searchPosts = (query) => API.get(`/posts/search?query=${query}`);
export const top50 = (genre) => API.get(`/posts/top50?genre=${genre}`);