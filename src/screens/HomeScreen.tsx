import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  TextInput,
} from 'react-native';

interface Product {
  _id: string;
  name: string;
  price: number;
  unit: string;
  image: string;
  imageBase64?: string | null;
  description: string;
  inStock: boolean;
}
interface HomeScreenProps {
  products: Product[];
  cart: Record<string, number>;
  onAddToCart: (id: string) => void;
  onRemoveFromCart: (id: string) => void;
  onNavigateToCart: () => void;
}

const BROWN = '#78350f';
const FG = '#2E6F40';
const FG_LIGHT = '#f0f7f2';
const CREAM = '#fffbf0';

export default function HomeScreen({
  products,
  cart,
  onAddToCart,
  onRemoveFromCart,
  onNavigateToCart,
}: HomeScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const getCartCount = () => Object.values(cart).reduce((s, c) => s + c, 0);

  const filteredProducts = products.filter((p) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
  });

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
          shadowOpacity: 0.3,
          shadowRadius: 12,
          shadowOffset: { width: 0, height: 4 },
          elevation: 8,
        }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 16,
          }}>
          <View>
            <Text style={{ fontSize: 24, fontWeight: '700', color: '#fff' }}>Khalsa Dairy</Text>
            <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)', marginTop: 2 }}>
              Fresh & Pure Daily 🌿
            </Text>
          </View>
          <TouchableOpacity
            onPress={onNavigateToCart}
            style={{
              height: 48,
              width: 48,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 16,
              backgroundColor: '#fff',
              shadowColor: '#000',
              shadowOpacity: 0.1,
              shadowRadius: 6,
              elevation: 4,
            }}
            activeOpacity={0.8}>
            <Text style={{ fontSize: 22 }}>🛒</Text>
            {getCartCount() > 0 && (
              <View
                style={{
                  position: 'absolute',
                  top: -4,
                  right: -4,
                  height: 20,
                  width: 20,
                  borderRadius: 10,
                  backgroundColor: '#dc2626',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderWidth: 2,
                  borderColor: FG,
                }}>
                <Text style={{ fontSize: 9, fontWeight: '700', color: '#fff' }}>
                  {getCartCount()}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: '#fff',
            borderRadius: 18,
            paddingHorizontal: 16,
            paddingVertical: 12,
          }}>
          <Text style={{ fontSize: 16, marginRight: 8 }}>🔍</Text>
          <TextInput
            style={{ flex: 1, fontSize: 15, color: '#1c1917' }}
            placeholder="Search dairy products..."
            placeholderTextColor="#a8a29e"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')} activeOpacity={0.7}>
              <View
                style={{
                  height: 24,
                  width: 24,
                  borderRadius: 12,
                  backgroundColor: '#f5f5f4',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Text style={{ fontSize: 11, color: '#78716c' }}>✕</Text>
              </View>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Products */}
      <ScrollView
        style={{ flex: 1, paddingHorizontal: 16, paddingTop: 20 }}
        showsVerticalScrollIndicator={false}>
        {/* Section header */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 14,
          }}>
          <Text style={{ fontSize: 18, fontWeight: '700', color: '#1c1917' }}>
            {searchQuery ? 'Search Results' : 'Fresh Products'}
          </Text>
          <View
            style={{
              backgroundColor: FG_LIGHT,
              borderRadius: 20,
              paddingHorizontal: 12,
              paddingVertical: 4,
            }}>
            <Text style={{ fontSize: 12, fontWeight: '600', color: FG }}>
              {searchQuery
                ? `${filteredProducts.length} found`
                : `${products.filter((p) => p.inStock).length} in stock`}
            </Text>
          </View>
        </View>

        {filteredProducts.length === 0 ? (
          <View style={{ marginTop: 80, alignItems: 'center', paddingHorizontal: 32 }}>
            <Text style={{ fontSize: 56 }}>🔍</Text>
            <Text
              style={{
                fontSize: 20,
                fontWeight: '700',
                color: '#1c1917',
                marginTop: 16,
                marginBottom: 8,
              }}>
              No products found
            </Text>
            <Text style={{ fontSize: 14, color: '#78716c', textAlign: 'center', marginBottom: 24 }}>
              Try searching with different keywords
            </Text>
            <TouchableOpacity
              onPress={() => setSearchQuery('')}
              style={{
                backgroundColor: FG,
                borderRadius: 16,
                paddingHorizontal: 24,
                paddingVertical: 12,
                shadowColor: FG,
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: 4,
              }}
              activeOpacity={0.8}>
              <Text style={{ fontWeight: '700', color: '#fff' }}>Clear Search</Text>
            </TouchableOpacity>
          </View>
        ) : (
          filteredProducts.map((product) => (
            <View
              key={product._id}
              style={{
                marginBottom: 16,
                borderRadius: 24,
                backgroundColor: '#fff',
                opacity: product.inStock ? 1 : 0.55,
                shadowColor: '#000',
                shadowOpacity: 0.06,
                shadowRadius: 10,
                shadowOffset: { width: 0, height: 2 },
                elevation: 3,
                borderWidth: 1,
                borderColor: '#f0ede8',
                overflow: 'hidden',
              }}>
              {!product.inStock && (
                <View style={{ backgroundColor: '#f5f5f4', paddingVertical: 8 }}>
                  <Text
                    style={{
                      textAlign: 'center',
                      fontSize: 11,
                      fontWeight: '600',
                      color: '#78716c',
                      letterSpacing: 0.8,
                    }}>
                    CURRENTLY UNAVAILABLE
                  </Text>
                </View>
              )}

              <View style={{ padding: 16 }}>
                <View style={{ flexDirection: 'row' }}>
                  {/* Image */}
                  <View
                    style={{
                      height: 80,
                      width: 80,
                      borderRadius: 18,
                      marginRight: 16,
                      overflow: 'hidden',
                      backgroundColor: product.inStock ? FG_LIGHT : '#f5f5f4',
                    }}>
                    {product.imageBase64 ? (
                      <Image
                        source={{ uri: product.imageBase64 }}
                        style={{ width: 80, height: 80 }}
                        resizeMode="cover"
                      />
                    ) : (
                      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                        <Text style={{ fontSize: 36 }}>{product.image}</Text>
                      </View>
                    )}
                  </View>

                  {/* Info */}
                  <View style={{ flex: 1 }}>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'flex-start',
                        justifyContent: 'space-between',
                      }}>
                      <View style={{ flex: 1, paddingRight: 8 }}>
                        <Text style={{ fontSize: 16, fontWeight: '700', color: '#1c1917' }}>
                          {product.name}
                        </Text>
                        <Text
                          style={{ fontSize: 12, color: '#78716c', marginTop: 2 }}
                          numberOfLines={2}>
                          {product.description}
                        </Text>
                      </View>
                      {!product.inStock && (
                        <View
                          style={{
                            backgroundColor: '#fee2e2',
                            borderRadius: 10,
                            paddingHorizontal: 8,
                            paddingVertical: 4,
                          }}>
                          <Text style={{ fontSize: 11, fontWeight: '600', color: '#dc2626' }}>
                            Out
                          </Text>
                        </View>
                      )}
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: 8 }}>
                      <Text style={{ fontSize: 20, fontWeight: '700', color: FG }}>
                        ₹{product.price}
                      </Text>
                      <Text style={{ fontSize: 12, color: '#a8a29e', marginLeft: 4 }}>
                        {product.unit}
                      </Text>
                    </View>
                  </View>
                </View>

                {/* Cart Controls */}
                {product.inStock && (
                  <View style={{ marginTop: 12 }}>
                    {!cart[product._id] ? (
                      <TouchableOpacity
                        onPress={() => onAddToCart(product._id)}
                        style={{
                          alignItems: 'center',
                          borderRadius: 16,
                          paddingVertical: 12,
                          backgroundColor: FG,
                          shadowColor: FG,
                          shadowOpacity: 0.25,
                          shadowRadius: 6,
                          elevation: 3,
                        }}
                        activeOpacity={0.85}>
                        <Text style={{ fontWeight: '700', color: '#fff' }}>Add to Cart</Text>
                      </TouchableOpacity>
                    ) : (
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          borderRadius: 16,
                          backgroundColor: FG_LIGHT,
                          paddingHorizontal: 12,
                          paddingVertical: 8,
                          borderWidth: 1,
                          borderColor: '#c3dfc9',
                        }}>
                        <TouchableOpacity
                          onPress={() => onRemoveFromCart(product._id)}
                          style={{
                            height: 40,
                            width: 40,
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: 14,
                            backgroundColor: '#fff',
                            borderWidth: 1,
                            borderColor: '#c3dfc9',
                          }}
                          activeOpacity={0.7}>
                          <Text style={{ fontSize: 20, fontWeight: '700', color: FG }}>−</Text>
                        </TouchableOpacity>
                        <View style={{ alignItems: 'center' }}>
                          <Text style={{ fontSize: 16, fontWeight: '700', color: FG }}>
                            {cart[product._id]}
                          </Text>
                          <Text style={{ fontSize: 10, color: FG, opacity: 0.7 }}>in cart</Text>
                        </View>
                        <TouchableOpacity
                          onPress={() => onAddToCart(product._id)}
                          style={{
                            height: 40,
                            width: 40,
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: 14,
                            backgroundColor: FG,
                          }}
                          activeOpacity={0.7}>
                          <Text style={{ fontSize: 20, fontWeight: '700', color: '#fff' }}>+</Text>
                        </TouchableOpacity>
                      </View>
                    )}
                  </View>
                )}
              </View>
            </View>
          ))
        )}
        <View style={{ height: 32 }} />
      </ScrollView>

      {/* Floating Cart */}
      {getCartCount() > 0 && (
        <TouchableOpacity
          onPress={onNavigateToCart}
          style={{
            position: 'absolute',
            bottom: 24,
            right: 20,
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: FG,
            borderRadius: 20,
            paddingHorizontal: 20,
            paddingVertical: 14,
            shadowColor: FG,
            shadowOpacity: 0.4,
            shadowRadius: 14,
            shadowOffset: { width: 0, height: 5 },
            elevation: 10,
          }}
          activeOpacity={0.9}>
          <Text style={{ marginRight: 12, fontWeight: '700', color: '#fff' }}>View Cart</Text>
          <View
            style={{
              height: 28,
              width: 28,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 10,
              backgroundColor: FG_LIGHT,
            }}>
            <Text style={{ fontSize: 12, fontWeight: '700', color: FG }}>{getCartCount()}</Text>
          </View>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}
