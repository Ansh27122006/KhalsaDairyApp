// API Configuration
// IMPORTANT: Replace this with your actual IP address
// To find your IP: Open CMD and type 'ipconfig', look for IPv4 Address
export const API_BASE_URL = 'https://khalsadairybackend.onrender.com/api';

// API Endpoints
export const API_ENDPOINTS = {
  PRODUCTS: '/products',
  ORDERS: '/orders',
  VERIFY_PHONE: '/phone/verify',
};

// Helper function to build full URL
export const getFullUrl = (endpoint: string): string => {
  return `${API_BASE_URL}${endpoint}`;
};

export const verifyPhoneNumber = async (phone: string) => {
  const url = `${API_BASE_URL}${API_ENDPOINTS.VERIFY_PHONE}?phone=${phone}`;
  const response = await fetch(url);
  const json = await response.json();
  return json;
};
