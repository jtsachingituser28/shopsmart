import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

export const getProducts    = (params) => API.get('/products', { params });
export const getProductById = (id)     => API.get(`/products/${id}`);
export const getCategories  = ()       => API.get('/categories');
export const getReviews     = (id)     => API.get(`/products/${id}/reviews`);
export const searchProducts = (q)      => API.get('/products/search', { params: { q } });
