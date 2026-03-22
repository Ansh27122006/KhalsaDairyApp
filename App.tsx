import React, { useState, useEffect } from 'react';
import { Alert, ActivityIndicator, View, Text, Image } from 'react-native';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import PhoneVerificationScreen from './src/screens/PhoneVerificationScreen';
import RegisterWithPhoneScreen from './src/screens/RegisterWithPhoneScreen';
import HomeScreen from './src/screens/HomeScreen';
import CartScreen from './src/screens/CartScreen';
import PaymentScreen from './src/screens/PaymentScreen';
import OrdersScreen from './src/screens/OrdersScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import BottomTabNavigator from './src/components/BottomTabNavigator';
import * as api from './src/services/api';
import * as authApi from './src/services/authApi';
import { transformOrders, transformProduct, Product } from './src/utils/orderUtils';
import AsyncStorage from '@react-native-async-storage/async-storage';

import './global.css';

interface CartItem extends Product {
  quantity: number;
}

interface OrderItem {
  _id: string;
  name: string;
  quantity: number;
  price: number;
  unit: string;
}

interface Order {
  _id: string;
  orderNumber: string;
  date: string;
  status: 'PENDING' | 'CONFIRMED' | 'DELIVERED' | 'CANCELLED';
  items: OrderItem[];
  total: number;
}

interface User {
  userId: string;
  name: string;
  phone: string;
  address: string;
  role: 'user' | 'admin';
  token: string;
}

type AuthScreen = 'login' | 'register' | 'phone-verify' | 'register-details';
type MainScreen = 'home' | 'orders' | 'profile' | 'cart' | 'payment';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authScreen, setAuthScreen] = useState<AuthScreen>('login');
  const [mainScreen, setMainScreen] = useState<MainScreen>('home');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [orders, setOrders] = useState<Order[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [appReady, setAppReady] = useState(false);

  // phone verification states
  const [verifiedPhone, setVerifiedPhone] = useState<string>('');

  // Product icon mapping
  const getProductIcon = (name: string): string => {
    const nameLower = name.toLowerCase();
    if (nameLower.includes('milk')) return '🥛';
    if (nameLower.includes('curd') || nameLower.includes('dahi')) return '🥣';
    if (nameLower.includes('paneer') || nameLower.includes('cheese')) return '🧀';
    if (nameLower.includes('butter') || nameLower.includes('cream')) return '🧈';
    if (nameLower.includes('ghee')) return '🫙';
    if (nameLower.includes('lassi') || nameLower.includes('buttermilk')) return '🥤';
    return '🥛';
  };

  useEffect(() => {
    const checkToken = async () => {
      try {
        const token = await AsyncStorage.getItem('token');
        if (token) {
          const response = await authApi.validateToken(token);
          setUser({
            userId: response.userId,
            name: response.name,
            phone: response.phone,
            address: response.address,
            role: response.role,
            token: token,
          });
          setIsAuthenticated(true);
          loadProducts();
        }
      } catch (e) {
        await AsyncStorage.removeItem('token'); // clear bad token
      } finally {
        setAppReady(true);
      }
    };
    checkToken();
  }, []);

  // Load products from API
  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const productsData = await api.fetchProducts();

      const transformedProducts: Product[] = productsData.map((p) =>
        transformProduct(p, getProductIcon(p.name))
      );

      setProducts(transformedProducts);
    } catch (err) {
      console.error('Failed to load products:', err);
      setError('Failed to load products. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  // Load orders from API
  const loadOrders = async () => {
    if (!user) return;

    try {
      const ordersData = await api.fetchOrders();
      const userOrders = ordersData.filter((o) => o.phone === user.phone);
      const transformedOrders = transformOrders(userOrders, products);
      setOrders(transformedOrders);
    } catch (err) {
      console.error('Failed to load orders:', err);
    }
  };

  useEffect(() => {
    if (isAuthenticated && mainScreen === 'orders' && products.length > 0) {
      loadOrders();
    }
  }, [isAuthenticated, mainScreen, products]);

  // Authentication Functions
  const handleLogin = async (phone: string, password: string) => {
    try {
      setAuthLoading(true);
      const response = await authApi.loginUser({ phone, password });

      await AsyncStorage.setItem('token', response.token);
      setUser({
        userId: response.userId,
        name: response.name,
        phone: response.phone,
        address: response.address,
        role: response.role,
        token: response.token,
      });
      setIsAuthenticated(true);
      setMainScreen('home');
      loadProducts();
      Alert.alert('Welcome back!', `Hello ${response.name} 👋`);
    } catch (error: any) {
      Alert.alert('Login Failed', error.message || 'Invalid phone number or password');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleRegister = async (name: string, phone: string, address: string, password: string) => {
    try {
      setAuthLoading(true);
      const response = await authApi.registerUser({ name, phone, address, password });

      setAuthScreen('login');
      Alert.alert('Registration Successful! 🎉', 'Account created. Please login.');
    } catch (error: any) {
      Alert.alert('Registration Failed', error.message || 'Please try again');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleUpdateProfile = (name: string, address: string) => {
    if (user) {
      setUser({
        ...user,
        name: name,
        address: address,
      });
      // Here you can also call an API to update the profile in the backend
      // await authApi.updateUser({ name, address, phone: user.phone });
    }
  };

  const handleReorder = (order: Order) => {
    Alert.alert('Reorder Items', `Add all items from order #${order.orderNumber} to cart?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Add to Cart',
        onPress: () => {
          // Clear existing cart
          const newCart: Record<string, number> = {};

          // Add all items from the order to cart
          order.items.forEach((item) => {
            const product = products.find((p) => p._id === item._id);
            // Only add if product exists and is in stock
            if (product && product.inStock) {
              newCart[item._id] = item.quantity;
            }
          });

          setCart(newCart);
          setMainScreen('cart');

          Alert.alert(
            'Success',
            'Items added to cart! Some items may have been skipped if they are out of stock.'
          );
        },
      },
    ]);
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('token');
    } catch (e) {
      console.error('Failed to clear token:', e);
    } finally {
      // These ALWAYS run regardless of AsyncStorage success/failure
      setIsAuthenticated(false);
      setAuthScreen('login');
      setUser(null);
      setCart({});
      setOrders([]);
    }
  };

  // Cart functions
  const getCartItems = (): CartItem[] => {
    return Object.entries(cart)
      .map(([id, quantity]) => {
        const product = products.find((p) => p._id === id);
        if (!product) return null;
        return { ...product, quantity };
      })
      .filter((item): item is CartItem => item !== null);
  };

  const addToCart = (productId: string) => {
    const product = products.find((p) => p._id === productId);
    if (!product) return;

    // Check if product is in stock
    if (!product.inStock) {
      Alert.alert('Out of Stock', 'This product is currently unavailable');
      return;
    }

    setCart((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1,
    }));
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => {
      const newCart = { ...prev };
      if (newCart[productId] > 1) {
        newCart[productId]--;
      } else {
        delete newCart[productId];
      }
      return newCart;
    });
  };

  const updateCartQuantity = (productId: string, change: number) => {
    if (change > 0) {
      addToCart(productId);
    } else {
      removeFromCart(productId);
    }
  };

  const removeItemFromCart = (productId: string) => {
    setCart((prev) => {
      const newCart = { ...prev };
      delete newCart[productId];
      return newCart;
    });
  };

  const handlePlaceOrder = async (paymentMethod: string, transactionId?: string) => {
    if (!user) return;

    const cartItems = getCartItems();

    // Check if any items are out of stock
    const outOfStockItems = cartItems.filter((item) => !item.inStock);
    if (outOfStockItems.length > 0) {
      Alert.alert(
        'Items Unavailable',
        `The following items are out of stock:\n${outOfStockItems.map((i) => i.name).join(', ')}\n\nPlease remove them before placing order.`
      );
      return;
    }

    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const orderRequest: api.OrderRequest = {
      customerName: user.name,
      phone: user.phone,
      address: user.address,
      items: cartItems.map((item) => ({
        productId: item._id,
        quantity: item.quantity,
      })),
      total: total,
    };

    try {
      await api.placeOrder(orderRequest);
      Alert.alert(
        'Success!',
        `Order placed successfully!\n\nPayment Method: ${paymentMethod}\n${transactionId ? `Transaction ID: ${transactionId}` : ''}`,
        [
          {
            text: 'View Orders',
            onPress: () => {
              setCart({});
              setMainScreen('orders');
              loadOrders();
            },
          },
        ]
      );
    } catch (err) {
      console.error('Failed to place order:', err);
      Alert.alert('Error', 'Failed to place order. Please try again.');
    }
  };

  const handleProceedToPayment = () => {
    setMainScreen('payment');
  };

  const getCartCount = () => {
    return Object.values(cart).reduce((sum, count) => sum + count, 0);
  };

  // Loading screen
  if (!appReady) {
    return (
      <View className="flex-1 items-center justify-center bg-green-600">
        <View className="mb-4 h-24 w-24 items-center justify-center rounded-full bg-white">
          <Image
            source={require('./assets/icon.png')}
            style={{ width: 80, height: 80 }}
            resizeMode="contain"
          />
        </View>
        <Text className="mb-2 text-2xl font-bold text-white">Khalsa Dairy</Text>
        <ActivityIndicator size="large" color="#ffffff" />
        <Text className="mt-4 text-white">Please wait...</Text>
      </View>
    );
  }

  // Auth Screens
  if (!isAuthenticated) {
    // Phone Verification Screen
    if (authScreen === 'phone-verify') {
      return (
        <PhoneVerificationScreen
          onVerificationComplete={(phone) => {
            setVerifiedPhone(phone);
            setAuthScreen('register-details');
          }}
          onGoBack={() => setAuthScreen('register')}
        />
      );
    }

    // Complete Registration After Phone Verification
    if (authScreen === 'register-details') {
      return (
        <RegisterWithPhoneScreen
          verifiedPhone={verifiedPhone}
          onRegister={handleRegister}
          onGoBack={() => setAuthScreen('phone-verify')}
        />
      );
    }

    // Register Screen
    if (authScreen === 'register') {
      return (
        <RegisterScreen
          onRegister={handleRegister}
          onNavigateToLogin={() => setAuthScreen('login')}
          onNavigateToPhoneVerify={() => setAuthScreen('phone-verify')}
        />
      );
    }

    // Login Screen (default)
    return (
      <LoginScreen
        onLogin={handleLogin}
        onNavigateToRegister={() => setAuthScreen('register')}
        loading={authLoading}
      />
    );
  }

  // Main Screens
  if (mainScreen === 'payment') {
    const cartItems = getCartItems();
    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
      <PaymentScreen
        cartItems={cartItems}
        totalAmount={total}
        onPaymentComplete={handlePlaceOrder}
        onGoBack={() => setMainScreen('cart')}
      />
    );
  }

  if (mainScreen === 'cart') {
    return (
      <CartScreen
        cartItems={getCartItems()}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeItemFromCart}
        onProceedToPayment={handleProceedToPayment}
        onGoBack={() => setMainScreen('home')}
      />
    );
  }

  if (mainScreen === 'orders') {
    return (
      <View className="flex-1">
        <OrdersScreen
          orders={orders}
          onGoBack={() => setMainScreen('home')}
          onReorder={handleReorder}
        />
        <BottomTabNavigator
          activeTab="orders"
          onTabChange={(tab) => setMainScreen(tab)}
          cartCount={getCartCount()}
        />
      </View>
    );
  }

  if (mainScreen === 'profile' && user) {
    return (
      <View className="flex-1">
        <ProfileScreen
          user={user}
          onLogout={handleLogout}
          onGoBack={() => setMainScreen('home')}
          onUpdateProfile={handleUpdateProfile}
        />
        <BottomTabNavigator
          activeTab="profile"
          onTabChange={(tab) => setMainScreen(tab)}
          cartCount={getCartCount()}
        />
      </View>
    );
  }

  return (
    <View className="flex-1">
      <HomeScreen
        products={products}
        cart={cart}
        onAddToCart={addToCart}
        onRemoveFromCart={removeFromCart}
        onNavigateToCart={() => setMainScreen('cart')}
      />
      <BottomTabNavigator
        activeTab="home"
        onTabChange={(tab) => setMainScreen(tab)}
        cartCount={getCartCount()}
      />
    </View>
  );
}
