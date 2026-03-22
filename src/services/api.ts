import { getFullUrl, API_ENDPOINTS } from '../config/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Types matching your backend
export interface Product {
  _id: string;
  name: string;
  description: string;
  imageBase64?: string | null;
  price: number;
  unit: string;
  available: boolean;
}

export interface OrderItem {
  productId: string;
  quantity: number;
}

export interface OrderRequest {
  customerName: string;
  phone: string;
  address: string;
  items: OrderItem[];
  total: number;
}

export interface Order {
  _id: string;
  customerName: string;
  phone: string;
  address: string;
  items: Array<{ productId: string; quantity: number }>;
  total: number;
  status: string; // Status from backend: PENDING, DELIVERED, CANCELLED, PROCESSING
  createdAt: string;
}
const getAuthHeader = async (): Promise<Record<string, string>> => {
  const token = await AsyncStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Fetch all products
export const fetchProducts = async (): Promise<Product[]> => {
  try {
    const authHeader = await getAuthHeader();
    const response = await fetch(getFullUrl(API_ENDPOINTS.PRODUCTS), {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...authHeader,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};

// Place an order
export const placeOrder = async (orderData: OrderRequest): Promise<Order> => {
  try {
    const authHeader = await getAuthHeader();
    const response = await fetch(getFullUrl(API_ENDPOINTS.ORDERS), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...authHeader,
      },
      body: JSON.stringify(orderData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error placing order:', error);
    throw error;
  }
};

// Fetch all orders
export const fetchOrders = async (): Promise<Order[]> => {
  try {
    const authHeader = await getAuthHeader();
    const response = await fetch(getFullUrl(API_ENDPOINTS.ORDERS), {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...authHeader,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching orders:', error);
    throw error;
  }
};
