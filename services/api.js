import axios from 'axios';
import { API_BASE_URL, API_TIMEOUT, ENABLE_MOCK_DATA } from '../config/env';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});


const mockProducts = [
  {
    id: 1,
    title: "Fjallraven - Foldsack No. 1 Backpack",
    price: 109.95,
    description: "Your perfect pack for everyday use and walks in the forest.",
    category: "men's clothing",
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
    rating: { rate: 3.9, count: 120 }
  },
  {
    id: 2,
    title: "Mens Casual Premium Slim Fit T-Shirts",
    price: 22.3,
    description: "Slim-fitting style, contrast raglan long sleeve.",
    category: "men's clothing",
    image: "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg",
    rating: { rate: 4.1, count: 259 }
  }
];

const mockCategories = ['all', "men's clothing", "jewelery", "electronics", "women's clothing"];

export const fetchProducts = async () => {
  try {
    const response = await api.get('/products');
    return response.data;
  } catch (error) {
    if (ENABLE_MOCK_DATA) {
      console.warn('Using mock products data');
      return mockProducts;
    }
    throw new Error('Failed to fetch products');
  }
};

export const fetchProductById = async (id) => {
  try {
    const response = await api.get(`/products/${id}`);
    return response.data;
  } catch (error) {
    if (ENABLE_MOCK_DATA) {
      console.warn('Using mock product data');
      const product = mockProducts.find(p => p.id === parseInt(id));
      if (product) return product;
    }
    throw new Error('Failed to fetch product details');
  }
};

export const fetchCategories = async () => {
  try {
    const response = await api.get('/products/categories');
    return response.data;
  } catch (error) {
    if (ENABLE_MOCK_DATA) {
      console.warn('Using mock categories data');
      return mockCategories;
    }
    throw new Error('Failed to fetch categories');
  }
};
