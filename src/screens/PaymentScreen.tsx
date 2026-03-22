import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';

interface CartItem {
  _id: string;
  name: string;
  price: number;
  unit: string;
  quantity: number;
}
interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
  description: string;
  enabled: boolean;
}
interface PaymentScreenProps {
  cartItems: CartItem[];
  totalAmount: number;
  onPaymentComplete: (method: string, txId?: string) => void;
  onGoBack: () => void;
}

const BROWN = '#78350f';
const FG = '#2E6F40';
const FG_LIGHT = '#f0f7f2';
const CREAM = '#fffbf0';

export default function PaymentScreen({
  cartItems,
  totalAmount,
  onPaymentComplete,
  onGoBack,
}: PaymentScreenProps) {
  const [selectedMethod, setSelectedMethod] = useState<string>('cod');

  const paymentMethods: PaymentMethod[] = [
    {
      id: 'cod',
      name: 'Cash on Delivery',
      icon: '💵',
      description: 'Pay when you receive your order',
      enabled: true,
    },
    {
      id: 'upi',
      name: 'UPI Payment',
      icon: '📱',
      description: 'Google Pay, PhonePe, Paytm, etc.',
      enabled: false,
    },
    {
      id: 'card',
      name: 'Debit / Credit Card',
      icon: '💳',
      description: 'Pay securely with your card',
      enabled: false,
    },
    {
      id: 'netbanking',
      name: 'Net Banking',
      icon: '🏦',
      description: 'Pay through your bank account',
      enabled: false,
    },
    {
      id: 'wallet',
      name: 'Mobile Wallet',
      icon: '👛',
      description: 'Paytm, PhonePe Wallet, etc.',
      enabled: false,
    },
  ];

  const handlePayment = () => {
    if (selectedMethod === 'cod') {
      Alert.alert(
        'Confirm Order',
        `Place order for ₹${totalAmount}?\n\nPayment: Cash on Delivery\n\nYou will pay when you receive your order.`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Confirm Order',
            onPress: () => onPaymentComplete('Cash on Delivery', 'COD-' + Date.now()),
          },
        ]
      );
    } else {
      Alert.alert('Coming Soon', 'This payment method will be available soon!');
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
            <Text style={{ fontSize: 24, fontWeight: '700', color: '#fff' }}>Payment</Text>
            <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)', marginTop: 2 }}>
              Choose your payment method
            </Text>
          </View>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1, paddingHorizontal: 16, paddingTop: 20 }}
        showsVerticalScrollIndicator={false}>
        {/* Summary */}
        <View
          style={{
            marginBottom: 20,
            borderRadius: 24,
            backgroundColor: '#fff',
            padding: 20,
            shadowColor: '#000',
            shadowOpacity: 0.05,
            shadowRadius: 10,
            elevation: 2,
            borderWidth: 1,
            borderColor: '#f0ede8',
          }}>
          <Text
            style={{
              fontSize: 11,
              fontWeight: '700',
              color: '#a8a29e',
              letterSpacing: 0.8,
              marginBottom: 16,
            }}>
            ORDER SUMMARY
          </Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
            <Text style={{ color: '#78716c' }}>Items ({cartItems.length})</Text>
            <Text style={{ fontWeight: '600', color: '#1c1917' }}>₹{totalAmount}</Text>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
            <Text style={{ color: '#78716c' }}>Delivery Charges</Text>
            <View
              style={{
                backgroundColor: FG_LIGHT,
                borderRadius: 8,
                paddingHorizontal: 10,
                paddingVertical: 3,
              }}>
              <Text style={{ fontSize: 12, fontWeight: '700', color: FG }}>FREE</Text>
            </View>
          </View>
          <View style={{ height: 1, backgroundColor: '#f0ede8', marginVertical: 12 }} />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: '#1c1917' }}>Total Amount</Text>
            <Text style={{ fontSize: 22, fontWeight: '700', color: FG }}>₹{totalAmount}</Text>
          </View>
        </View>

        <Text style={{ fontSize: 16, fontWeight: '700', color: '#1c1917', marginBottom: 12 }}>
          Choose Payment Method
        </Text>

        {paymentMethods.map((method) => {
          const isSelected = selectedMethod === method.id;
          return (
            <TouchableOpacity
              key={method.id}
              onPress={() => method.enabled && setSelectedMethod(method.id)}
              disabled={!method.enabled}
              style={{
                marginBottom: 12,
                borderRadius: 22,
                backgroundColor: '#fff',
                opacity: method.enabled ? 1 : 0.5,
                borderWidth: isSelected ? 2 : 1,
                borderColor: isSelected ? FG : '#f0ede8',
                shadowColor: isSelected ? FG : '#000',
                shadowOpacity: isSelected ? 0.12 : 0.04,
                shadowRadius: isSelected ? 10 : 6,
                elevation: isSelected ? 4 : 2,
              }}
              activeOpacity={0.7}>
              <View style={{ flexDirection: 'row', alignItems: 'center', padding: 16 }}>
                <View
                  style={{
                    height: 22,
                    width: 22,
                    borderRadius: 11,
                    marginRight: 16,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderWidth: 2,
                    borderColor: isSelected ? FG : '#d6d3d1',
                  }}>
                  {isSelected && (
                    <View style={{ height: 11, width: 11, borderRadius: 6, backgroundColor: FG }} />
                  )}
                </View>
                <View
                  style={{
                    height: 48,
                    width: 48,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 16,
                    marginRight: 16,
                    backgroundColor: isSelected ? FG_LIGHT : '#fafaf8',
                  }}>
                  <Text style={{ fontSize: 24 }}>{method.icon}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={{ fontWeight: '700', color: '#1c1917', fontSize: 15 }}>
                      {method.name}
                    </Text>
                    {!method.enabled && (
                      <View
                        style={{
                          marginLeft: 8,
                          backgroundColor: '#f5f5f4',
                          borderRadius: 8,
                          paddingHorizontal: 8,
                          paddingVertical: 2,
                        }}>
                        <Text style={{ fontSize: 11, fontWeight: '600', color: '#78716c' }}>
                          Soon
                        </Text>
                      </View>
                    )}
                  </View>
                  <Text style={{ fontSize: 12, color: '#a8a29e', marginTop: 2 }}>
                    {method.description}
                  </Text>
                </View>
                {isSelected && method.enabled && (
                  <View
                    style={{
                      height: 26,
                      width: 26,
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: 13,
                      backgroundColor: FG,
                    }}>
                    <Text style={{ fontSize: 12, fontWeight: '700', color: '#fff' }}>✓</Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          );
        })}

        {/* Info boxes */}
        <View
          style={{
            marginTop: 8,
            marginBottom: 14,
            borderRadius: 18,
            backgroundColor: FG_LIGHT,
            padding: 16,
            borderWidth: 1,
            borderColor: '#c3dfc9',
          }}>
          <Text style={{ fontSize: 13, fontWeight: '600', color: FG, marginBottom: 4 }}>
            💡 Why Cash on Delivery?
          </Text>
          <Text style={{ fontSize: 12, color: '#4a7c59', lineHeight: 20 }}>
            No online payment needed · Pay only when your order arrives · Zero transaction charges
          </Text>
        </View>
        <View
          style={{
            marginBottom: 32,
            borderRadius: 18,
            backgroundColor: '#fef9f5',
            padding: 16,
            borderWidth: 1,
            borderColor: '#e8cbb5',
          }}>
          <Text style={{ fontSize: 13, fontWeight: '600', color: BROWN, marginBottom: 4 }}>
            🔒 Safe & Secure
          </Text>
          <Text style={{ fontSize: 12, color: '#92400e' }}>
            Your order is confirmed immediately. More payment options coming soon!
          </Text>
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Place Order */}
      <View
        style={{
          backgroundColor: '#fff',
          paddingHorizontal: 16,
          paddingVertical: 16,
          borderTopWidth: 1,
          borderTopColor: '#f0ede8',
          shadowColor: '#000',
          shadowOpacity: 0.06,
          shadowRadius: 8,
          elevation: 6,
        }}>
        <TouchableOpacity
          onPress={handlePayment}
          style={{
            alignItems: 'center',
            borderRadius: 20,
            paddingVertical: 16,
            backgroundColor: FG,
            shadowColor: FG,
            shadowOpacity: 0.3,
            shadowRadius: 10,
            elevation: 5,
          }}
          activeOpacity={0.85}>
          <Text style={{ fontSize: 16, fontWeight: '700', color: '#fff' }}>
            Place Order · ₹{totalAmount}
          </Text>
          <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', marginTop: 2 }}>
            Cash on Delivery
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
