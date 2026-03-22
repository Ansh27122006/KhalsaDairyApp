import React from 'react';
import {
  View,
  Text,
  Image,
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
  image: string;
  imageBase64?: string | null;
  quantity: number;
}
interface CartScreenProps {
  cartItems: CartItem[];
  onUpdateQuantity: (_id: string, change: number) => void;
  onRemoveItem: (_id: string) => void;
  onProceedToPayment: () => void;
  onGoBack: () => void;
}

const BROWN = '#78350f';
const FG = '#2E6F40';
const FG_LIGHT = '#f0f7f2';
const CREAM = '#fffbf0';

export default function CartScreen({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToPayment,
  onGoBack,
}: CartScreenProps) {
  const total = () => cartItems.reduce((s, i) => s + i.price * i.quantity, 0);
  const totalItems = () => cartItems.reduce((s, i) => s + i.quantity, 0);

  const handleProceed = () => {
    if (!cartItems.length) {
      Alert.alert('Empty Cart', 'Please add items first!');
      return;
    }
    onProceedToPayment();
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
            <Text style={{ fontSize: 24, fontWeight: '700', color: '#fff' }}>My Cart</Text>
            <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)', marginTop: 2 }}>
              {totalItems()} {totalItems() === 1 ? 'item' : 'items'} selected
            </Text>
          </View>
          <View
            style={{
              backgroundColor: 'rgba(255,255,255,0.15)',
              borderRadius: 14,
              paddingHorizontal: 12,
              paddingVertical: 8,
            }}>
            <Text style={{ fontWeight: '700', color: '#fff' }}>₹{total()}</Text>
          </View>
        </View>
      </View>

      {cartItems.length === 0 ? (
        <View
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: 32,
          }}>
          <Text style={{ fontSize: 72 }}>🛒</Text>
          <Text
            style={{
              fontSize: 24,
              fontWeight: '700',
              color: '#1c1917',
              marginTop: 16,
              marginBottom: 8,
            }}>
            Your cart is empty
          </Text>
          <Text style={{ fontSize: 14, color: '#78716c', textAlign: 'center', marginBottom: 32 }}>
            Add some fresh dairy products to get started!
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
            <Text style={{ fontWeight: '700', color: '#fff' }}>Browse Products</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <ScrollView
            style={{ flex: 1, paddingHorizontal: 16, paddingTop: 20 }}
            showsVerticalScrollIndicator={false}>
            {cartItems.map((item) => (
              <View
                key={item._id}
                style={{
                  marginBottom: 12,
                  borderRadius: 24,
                  backgroundColor: '#fff',
                  shadowColor: '#000',
                  shadowOpacity: 0.06,
                  shadowRadius: 10,
                  elevation: 3,
                  borderWidth: 1,
                  borderColor: '#f0ede8',
                }}>
                <View style={{ flexDirection: 'row', padding: 16 }}>
                  <View
                    style={{
                      height: 80,
                      width: 80,
                      borderRadius: 18,
                      marginRight: 16,
                      overflow: 'hidden',
                      backgroundColor: FG_LIGHT,
                    }}>
                    {item.imageBase64 ? (
                      <Image
                        source={{ uri: item.imageBase64 }}
                        style={{ width: 80, height: 80 }}
                        resizeMode="cover"
                      />
                    ) : (
                      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                        <Text style={{ fontSize: 32 }}>{item.image}</Text>
                      </View>
                    )}
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 16, fontWeight: '700', color: '#1c1917' }}>
                      {item.name}
                    </Text>
                    <Text style={{ fontSize: 12, color: '#a8a29e', marginTop: 2 }}>
                      ₹{item.price} {item.unit}
                    </Text>

                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginTop: 12,
                      }}>
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          backgroundColor: FG_LIGHT,
                          borderRadius: 14,
                          padding: 4,
                          borderWidth: 1,
                          borderColor: '#c3dfc9',
                        }}>
                        <TouchableOpacity
                          onPress={() => {
                            if (item.quantity === 1) {
                              Alert.alert('Remove Item', 'Remove this item from cart?', [
                                { text: 'Cancel', style: 'cancel' },
                                {
                                  text: 'Remove',
                                  onPress: () => onRemoveItem(item._id),
                                  style: 'destructive',
                                },
                              ]);
                            } else {
                              onUpdateQuantity(item._id, -1);
                            }
                          }}
                          style={{
                            height: 32,
                            width: 32,
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: 10,
                            backgroundColor: '#fff',
                            borderWidth: 1,
                            borderColor: '#c3dfc9',
                          }}
                          activeOpacity={0.7}>
                          <Text style={{ fontWeight: '700', color: FG }}>−</Text>
                        </TouchableOpacity>
                        <Text
                          style={{
                            marginHorizontal: 14,
                            fontSize: 16,
                            fontWeight: '700',
                            color: FG,
                          }}>
                          {item.quantity}
                        </Text>
                        <TouchableOpacity
                          onPress={() => onUpdateQuantity(item._id, 1)}
                          style={{
                            height: 32,
                            width: 32,
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: 10,
                            backgroundColor: FG,
                          }}
                          activeOpacity={0.7}>
                          <Text style={{ fontWeight: '700', color: '#fff' }}>+</Text>
                        </TouchableOpacity>
                      </View>

                      <View style={{ alignItems: 'flex-end' }}>
                        <Text style={{ fontSize: 18, fontWeight: '700', color: FG }}>
                          ₹{item.price * item.quantity}
                        </Text>
                        {item.quantity > 1 && (
                          <Text style={{ fontSize: 11, color: '#a8a29e' }}>
                            {item.quantity} × ₹{item.price}
                          </Text>
                        )}
                      </View>
                    </View>
                  </View>
                </View>
              </View>
            ))}

            {/* Bill Summary */}
            <View
              style={{
                marginBottom: 14,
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
              <Text style={{ fontSize: 15, fontWeight: '700', color: '#1c1917', marginBottom: 16 }}>
                Order Summary
              </Text>
              <View
                style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
                <Text style={{ color: '#78716c' }}>Item Total</Text>
                <Text style={{ fontWeight: '600', color: '#1c1917' }}>₹{total()}</Text>
              </View>
              <View
                style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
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
                <Text style={{ fontSize: 16, fontWeight: '700', color: '#1c1917' }}>
                  Total Amount
                </Text>
                <Text style={{ fontSize: 20, fontWeight: '700', color: FG }}>₹{total()}</Text>
              </View>
            </View>

            {/* Delivery Info */}
            <View
              style={{
                marginBottom: 14,
                borderRadius: 18,
                backgroundColor: FG_LIGHT,
                padding: 16,
                borderWidth: 1,
                borderColor: '#c3dfc9',
              }}>
              <Text style={{ fontSize: 13, fontWeight: '600', color: FG }}>
                📦 Delivery by tomorrow morning
              </Text>
              <Text style={{ fontSize: 12, color: '#4a7c59', marginTop: 4 }}>
                Free delivery on all orders
              </Text>
            </View>

            <View style={{ height: 110 }} />
          </ScrollView>

          {/* Bottom Bar */}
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
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <View>
                <Text style={{ fontSize: 12, color: '#78716c' }}>Total Amount</Text>
                <Text style={{ fontSize: 24, fontWeight: '700', color: '#1c1917' }}>
                  ₹{total()}
                </Text>
              </View>
              <TouchableOpacity
                onPress={handleProceed}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  backgroundColor: FG,
                  borderRadius: 18,
                  paddingHorizontal: 24,
                  paddingVertical: 14,
                  shadowColor: FG,
                  shadowOpacity: 0.3,
                  shadowRadius: 8,
                  elevation: 4,
                }}
                activeOpacity={0.85}>
                <Text style={{ fontWeight: '700', color: '#fff', marginRight: 8 }}>
                  Proceed to Pay
                </Text>
                <Text style={{ color: '#fff', fontSize: 16 }}>→</Text>
              </TouchableOpacity>
            </View>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}
