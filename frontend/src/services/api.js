const API_URL = import.meta.env.VITE_API_URL || 'https://aimans-perfumes-backend.vercel.app/api';
const LOCAL_API_URL = import.meta.env.VITE_LOCAL_API_URL || 'http://localhost:5000/api';

// Use local API if we are in development and it's available, otherwise use production
const getBaseUrl = () => {
  if (import.meta.env.DEV) {
    return LOCAL_API_URL;
  }
  return API_URL;
};

export const fetchProducts = async () => {
  try {
    const response = await fetch(`${getBaseUrl()}/products`);
    if (!response.ok) throw new Error('Network response was not ok');
    return await response.json();
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
};

export const fetchProductById = async (id) => {
  try {
    const response = await fetch(`${getBaseUrl()}/products/${id}`);
    if (!response.ok) throw new Error('Network response was not ok');
    return await response.json();
  } catch (error) {
    console.error(`Error fetching product ${id}:`, error);
    return null;
  }
};
