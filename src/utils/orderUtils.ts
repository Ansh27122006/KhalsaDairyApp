import { Order as BackendOrder, Product as ApiProduct } from '../services/api';

// Frontend product type
export interface Product {
  _id: string;
  name: string;
  price: number;
  unit: string;
  image: string;
  imageBase64?: string | null;
  description: string;
  inStock: boolean;
}

// Frontend order types
export interface OrderItemDisplay {
  _id: string;
  name: string;
  quantity: number;
  price: number;
  unit: string;
}

export interface OrderDisplay {
  _id: string;
  orderNumber: string;
  date: string;
  status: 'PENDING' | 'DELIVERED' | 'CANCELLED' | 'CONFIRMED';
  items: OrderItemDisplay[];
  total: number;
}

// Transform backend order to frontend order format
export const transformOrder = (
  backendOrder: BackendOrder,
  products: (Product | ApiProduct)[]
): OrderDisplay => {
  // Parse the items JSON string
  const itemsArray = backendOrder.items;

  // Map items with product details
  const displayItems: OrderItemDisplay[] = itemsArray.map((item: any) => {
    const product = products.find((p) => p._id === item.productId);
    return {
      _id: item.productId,
      name: product?.name || 'Unknown Product',
      quantity: item.quantity,
      price: product?.price || 0,
      unit: product?.unit || '',
    };
  });

  // Format date
  const date = new Date(backendOrder.createdAt);
  const formattedDate = date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  // Get status from backend (handle both string and enum)
  const normalizeStatus = (status: string): 'PENDING' | 'DELIVERED' | 'CANCELLED' | 'CONFIRMED' => {
    const upperStatus = status?.toUpperCase();
    if (upperStatus === 'DELIVERED') return 'DELIVERED';
    if (upperStatus === 'CANCELLED') return 'CANCELLED';
    if (upperStatus === 'CONFIRMED') return 'CONFIRMED';

    return 'PENDING';
  };

  return {
    _id: backendOrder._id,
    orderNumber: `ORD${backendOrder._id.toString().slice(-6).toUpperCase()}`,
    date: formattedDate,
    status: normalizeStatus(backendOrder.status),
    items: displayItems,
    total: backendOrder.total,
  };
};

// Transform multiple orders
export const transformOrders = (
  backendOrders: BackendOrder[],
  products: (Product | ApiProduct)[]
): OrderDisplay[] => {
  return backendOrders.map((order) => transformOrder(order, products));
};

// Transform API product to frontend product
export const transformProduct = (apiProduct: ApiProduct, icon: string): Product => {
  return {
    _id: apiProduct._id,
    name: apiProduct.name,
    price: apiProduct.price,
    unit: apiProduct.unit,
    image: icon,
    imageBase64: apiProduct.imageBase64 ?? null,
    description: apiProduct.description || `Fresh ${apiProduct.name}`,
    inStock: apiProduct.available,
  };
};
