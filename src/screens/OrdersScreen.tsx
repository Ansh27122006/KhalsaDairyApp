import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';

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
  status: 'PENDING' | 'DELIVERED' | 'CANCELLED' | 'CONFIRMED';
  items: OrderItem[];
  total: number;
}
interface OrdersScreenProps {
  orders: Order[];
  onGoBack: () => void;
  onReorder: (order: Order) => void;
}

const BROWN = '#78350f';
const FG = '#2E6F40';
const FG_LIGHT = '#f0f7f2';
const CREAM = '#fffbf0';

export default function OrdersScreen({ orders, onGoBack, onReorder }: OrdersScreenProps) {
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
  const toggle = (id: string) => setExpandedOrderId(expandedOrderId === id ? null : id);

  const getStatus = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'DELIVERED':
        return {
          bg: FG_LIGHT,
          text: FG,
          border: '#c3dfc9',
          icon: '✓',
          label: 'Delivered',
          dot: FG,
        };
      case 'CONFIRMED':
        return {
          bg: '#eff6ff',
          text: '#1d4ed8',
          border: '#93c5fd',
          icon: '✔',
          label: 'Confirmed',
          dot: '#3b82f6',
        };
      case 'PROCESSING':
        return {
          bg: '#f5f3ff',
          text: '#6d28d9',
          border: '#c4b5fd',
          icon: '↻',
          label: 'Processing',
          dot: '#7c3aed',
        };
      case 'PENDING':
        return {
          bg: '#fef9f5',
          text: BROWN,
          border: '#e8cbb5',
          icon: '◷',
          label: 'Pending',
          dot: '#b45309',
        };
      case 'CANCELLED':
        return {
          bg: '#fef2f2',
          text: '#dc2626',
          border: '#fca5a5',
          icon: '✕',
          label: 'Cancelled',
          dot: '#ef4444',
        };
      default:
        return {
          bg: '#f5f5f4',
          text: '#78716c',
          border: '#e7e5e4',
          icon: '○',
          label: status || 'Unknown',
          dot: '#a8a29e',
        };
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: CREAM }}>
      <StatusBar barStyle="light-content" backgroundColor={FG} />

      {/* Header */}
      <View
        style={{
          backgroundColor: FG,
          paddingHorizontal: 20,
          paddingTop: 32,
          paddingBottom: 24,
          borderBottomLeftRadius: 28,
          borderBottomRightRadius: 28,
          shadowColor: FG,
          shadowOpacity: 0.25,
          shadowRadius: 12,
          elevation: 8,
        }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity
            onPress={onGoBack}
            style={{
              height: 40,
              width: 40,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 14,
              backgroundColor: 'rgba(255,255,255,0.18)',
              marginRight: 16,
            }}
            activeOpacity={0.7}>
            <Text style={{ fontSize: 18, fontWeight: '700', color: '#fff' }}>←</Text>
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 24, fontWeight: '700', color: '#fff' }}>My Orders</Text>
            <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)', marginTop: 2 }}>
              {orders.length} {orders.length === 1 ? 'order' : 'orders'} placed
            </Text>
          </View>
          {orders.length > 0 && (
            <View
              style={{
                backgroundColor: 'rgba(255,255,255,0.15)',
                borderRadius: 14,
                paddingHorizontal: 12,
                paddingVertical: 8,
              }}>
              <Text style={{ fontWeight: '700', color: '#fff' }}>📦 {orders.length}</Text>
            </View>
          )}
        </View>
      </View>

      {orders.length === 0 ? (
        <View
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: 32,
          }}>
          <Text style={{ fontSize: 72 }}>📦</Text>
          <Text
            style={{
              fontSize: 24,
              fontWeight: '700',
              color: '#1c1917',
              marginTop: 16,
              marginBottom: 8,
            }}>
            No Orders Yet
          </Text>
          <Text style={{ fontSize: 14, color: '#78716c', textAlign: 'center', marginBottom: 32 }}>
            Start ordering fresh dairy products and they'll appear here
          </Text>
          <TouchableOpacity
            onPress={onGoBack}
            style={{
              backgroundColor: FG,
              borderRadius: 18,
              paddingHorizontal: 32,
              paddingVertical: 14,
              shadowColor: FG,
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 4,
            }}
            activeOpacity={0.8}>
            <Text style={{ fontWeight: '700', color: '#fff' }}>Start Shopping</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView
          style={{ flex: 1, paddingHorizontal: 16, paddingTop: 20 }}
          showsVerticalScrollIndicator={false}>
          {orders.map((order) => {
            const s = getStatus(order.status);
            const isExpanded = expandedOrderId === order._id;
            return (
              <View
                key={order._id}
                style={{
                  marginBottom: 14,
                  borderRadius: 24,
                  backgroundColor: '#fff',
                  overflow: 'hidden',
                  shadowColor: '#000',
                  shadowOpacity: 0.06,
                  shadowRadius: 10,
                  elevation: 3,
                  borderWidth: 1.5,
                  borderColor: s.border,
                }}>
                <TouchableOpacity
                  onPress={() => toggle(order._id)}
                  style={{ padding: 16 }}
                  activeOpacity={0.8}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'flex-start',
                      justifyContent: 'space-between',
                    }}>
                    <View style={{ flex: 1 }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <View
                          style={{
                            height: 8,
                            width: 8,
                            borderRadius: 4,
                            backgroundColor: s.dot,
                            marginRight: 8,
                          }}
                        />
                        <Text style={{ fontSize: 16, fontWeight: '700', color: '#1c1917' }}>
                          #{order.orderNumber}
                        </Text>
                      </View>
                      <Text style={{ fontSize: 12, color: '#a8a29e', marginTop: 4 }}>
                        {order.date}
                      </Text>
                    </View>
                    <View
                      style={{
                        backgroundColor: s.bg,
                        borderRadius: 12,
                        paddingHorizontal: 12,
                        paddingVertical: 6,
                        borderWidth: 1,
                        borderColor: s.border,
                      }}>
                      <Text style={{ fontSize: 12, fontWeight: '700', color: s.text }}>
                        {s.icon} {s.label}
                      </Text>
                    </View>
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginTop: 12,
                    }}>
                    <View
                      style={{
                        backgroundColor: '#f5f5f4',
                        borderRadius: 10,
                        paddingHorizontal: 12,
                        paddingVertical: 6,
                      }}>
                      <Text style={{ fontSize: 12, fontWeight: '600', color: '#44403c' }}>
                        {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                      </Text>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Text style={{ fontSize: 18, fontWeight: '700', color: FG, marginRight: 10 }}>
                        ₹{order.total}
                      </Text>
                      <View
                        style={{
                          height: 28,
                          width: 28,
                          alignItems: 'center',
                          justifyContent: 'center',
                          borderRadius: 8,
                          backgroundColor: '#f5f5f4',
                        }}>
                        <Text style={{ fontSize: 11, color: '#78716c' }}>
                          {isExpanded ? '▲' : '▼'}
                        </Text>
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>

                {isExpanded && (
                  <View
                    style={{
                      borderTopWidth: 1,
                      borderTopColor: '#f5f5f4',
                      backgroundColor: '#fafaf8',
                      padding: 16,
                    }}>
                    <Text
                      style={{
                        fontSize: 11,
                        fontWeight: '700',
                        color: '#a8a29e',
                        letterSpacing: 0.8,
                        marginBottom: 12,
                      }}>
                      ORDER ITEMS
                    </Text>
                    {order.items.map((item, idx) => (
                      <View
                        key={idx}
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          backgroundColor: '#fff',
                          borderRadius: 16,
                          padding: 12,
                          marginBottom: 8,
                          borderWidth: 1,
                          borderColor: '#f0ede8',
                        }}>
                        <View style={{ flex: 1 }}>
                          <Text style={{ fontWeight: '600', color: '#1c1917' }}>{item.name}</Text>
                          <Text style={{ fontSize: 12, color: '#a8a29e', marginTop: 2 }}>
                            {item.quantity} × ₹{item.price} {item.unit}
                          </Text>
                        </View>
                        <Text style={{ fontWeight: '700', color: '#1c1917' }}>
                          ₹{item.quantity * item.price}
                        </Text>
                      </View>
                    ))}

                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        backgroundColor: FG_LIGHT,
                        borderRadius: 16,
                        paddingHorizontal: 16,
                        paddingVertical: 12,
                        marginTop: 4,
                        borderWidth: 1,
                        borderColor: '#c3dfc9',
                      }}>
                      <Text style={{ fontWeight: '700', color: FG }}>Total Amount</Text>
                      <Text style={{ fontSize: 18, fontWeight: '700', color: FG }}>
                        ₹{order.total}
                      </Text>
                    </View>

                    {order.status?.toUpperCase() === 'DELIVERED' && (
                      <TouchableOpacity
                        onPress={() => onReorder(order)}
                        style={{
                          marginTop: 12,
                          alignItems: 'center',
                          borderRadius: 16,
                          backgroundColor: FG,
                          paddingVertical: 12,
                          shadowColor: FG,
                          shadowOpacity: 0.25,
                          shadowRadius: 6,
                          elevation: 3,
                        }}
                        activeOpacity={0.8}>
                        <Text style={{ fontWeight: '700', color: '#fff' }}>🔄 Reorder This</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                )}
              </View>
            );
          })}
          <View style={{ height: 24 }} />
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
