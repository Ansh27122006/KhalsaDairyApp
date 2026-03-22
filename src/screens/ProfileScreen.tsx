import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
  Alert,
  TextInput,
  Modal,
} from 'react-native';

interface User {
  userId: string;
  name: string;
  phone: string;
  address: string;
  role: 'user' | 'admin';
  token: string;
}
interface ProfileScreenProps {
  user: User;
  onLogout: () => void;
  onGoBack: () => void;
  onUpdateProfile: (name: string, address: string) => void;
}

const BROWN = '#78350f';
const FG = '#2E6F40';
const FG_LIGHT = '#f0f7f2';
const CREAM = '#fffbf0';

export default function ProfileScreen({
  user,
  onLogout,
  onGoBack,
  onUpdateProfile,
}: ProfileScreenProps) {
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [editName, setEditName] = useState(user.name);
  const [editAddress, setEditAddress] = useState(user.address);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [orderUpdates, setOrderUpdates] = useState(true);
  const [promotions, setPromotions] = useState(false);

  const getInitials = (name: string) => {
    const p = name.trim().split(' ');
    return p.length >= 2 ? (p[0][0] + p[1][0]).toUpperCase() : name.slice(0, 2).toUpperCase();
  };

  const handleLogout = () =>
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', onPress: onLogout, style: 'destructive' },
    ]);

  const handleSaveProfile = () => {
    if (editName.trim().length < 3) {
      Alert.alert('Error', 'Name must be at least 3 characters');
      return;
    }
    onUpdateProfile(editName.trim(), editAddress.trim());
    setShowEditModal(false);
    Alert.alert('Success', 'Profile updated successfully!');
  };

  const handleSaveAddress = () => {
    if (editAddress.trim().length < 10) {
      Alert.alert('Error', 'Please enter a complete address');
      return;
    }
    onUpdateProfile(user.name, editAddress.trim());
    setShowAddressModal(false);
    Alert.alert('Success', 'Address updated successfully!');
  };

  const menuItems = [
    {
      icon: '📝',
      title: 'Edit Profile',
      subtitle: 'Update your name and details',
      iconBg: '#eff6ff',
      action: () => {
        setEditName(user.name);
        setShowEditModal(true);
      },
    },
    {
      icon: '📍',
      title: 'Manage Address',
      subtitle: 'Update your delivery address',
      iconBg: '#fff7ed',
      action: () => {
        setEditAddress(user.address);
        setShowAddressModal(true);
      },
    },
    {
      icon: '🔔',
      title: 'Notifications',
      subtitle: 'Manage notification preferences',
      iconBg: FG_LIGHT,
      action: () => setShowNotificationModal(true),
    },
    {
      icon: '❓',
      title: 'Help & Support',
      subtitle: 'Get help or contact support',
      iconBg: '#f5f3ff',
      action: () =>
        Alert.alert(
          'Help & Support',
          'Contact us:\n\n📞 Phone: +91-XXXXXXXXXX\n📧 Email: support@khalsadairy.com\n⏰ Available: 9 AM - 6 PM',
          [{ text: 'OK' }]
        ),
    },
    {
      icon: '📄',
      title: 'Terms & Conditions',
      subtitle: 'Read our terms and policies',
      iconBg: '#f5f5f4',
      action: () =>
        Alert.alert(
          'Terms & Conditions',
          'By using Khalsa Dairy, you agree to:\n\n• Our delivery terms\n• Return and refund policy\n• Privacy policy',
          [{ text: 'OK' }]
        ),
    },
    {
      icon: 'ℹ️',
      title: 'About Us',
      subtitle: 'Learn more about Khalsa Dairy',
      iconBg: FG_LIGHT,
      action: () =>
        Alert.alert(
          'About Khalsa Dairy',
          'Fresh & Pure Daily Delivered\n\n🥛 100% Pure & Fresh Dairy Products\n🚚 Daily Home Delivery\n✓ Quality Guaranteed\n\nVersion 1.0.0\n\n© 2024 Khalsa Dairy.',
          [{ text: 'OK' }]
        ),
    },
  ];

  const Toggle = ({ value, onToggle }: { value: boolean; onToggle: () => void }) => (
    <TouchableOpacity
      onPress={onToggle}
      style={{
        height: 32,
        width: 56,
        borderRadius: 16,
        backgroundColor: value ? FG : '#d6d3d1',
        justifyContent: 'center',
        paddingHorizontal: 3,
      }}
      activeOpacity={0.8}>
      <View
        style={{
          height: 26,
          width: 26,
          borderRadius: 13,
          backgroundColor: '#fff',
          transform: [{ translateX: value ? 24 : 0 }],
          shadowColor: '#000',
          shadowOpacity: 0.15,
          shadowRadius: 3,
          elevation: 3,
        }}
      />
    </TouchableOpacity>
  );

  const Sheet = ({ visible, onClose, title, children }: any) => (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.45)' }}>
        <View
          style={{
            backgroundColor: '#fff',
            borderTopLeftRadius: 32,
            borderTopRightRadius: 32,
            paddingHorizontal: 24,
            paddingBottom: 40,
            paddingTop: 16,
          }}>
          <View
            style={{
              height: 4,
              width: 48,
              borderRadius: 2,
              backgroundColor: '#e7e5e4',
              alignSelf: 'center',
              marginBottom: 20,
            }}
          />
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 24,
            }}>
            <Text style={{ fontSize: 20, fontWeight: '700', color: '#1c1917' }}>{title}</Text>
            <TouchableOpacity
              onPress={onClose}
              style={{
                height: 32,
                width: 32,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 16,
                backgroundColor: '#f5f5f4',
              }}>
              <Text style={{ color: '#78716c' }}>✕</Text>
            </TouchableOpacity>
          </View>
          {children}
        </View>
      </View>
    </Modal>
  );

  const inputStyle = {
    borderRadius: 16,
    backgroundColor: '#fafaf8',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1.5,
    borderColor: '#e7e5e4',
    marginBottom: 20,
  };
  const btnRow = { flexDirection: 'row' as const, gap: 12 };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: CREAM }}>
      <StatusBar barStyle="light-content" backgroundColor={FG} />

      {/* Header */}
      <View
        style={{
          backgroundColor: FG,
          paddingHorizontal: 20,
          paddingTop: 16,
          paddingBottom: 24,
          borderBottomLeftRadius: 28,
          borderBottomRightRadius: 28,
          shadowColor: FG,
          shadowOpacity: 0.25,
          shadowRadius: 12,
          elevation: 8,
        }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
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
          <Text style={{ fontSize: 24, fontWeight: '700', color: '#fff' }}>Profile</Text>
        </View>

        {/* User Card */}
        <View
          style={{
            backgroundColor: '#fff',
            borderRadius: 24,
            padding: 16,
            shadowColor: '#000',
            shadowOpacity: 0.08,
            shadowRadius: 8,
            elevation: 4,
          }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View
              style={{
                height: 64,
                width: 64,
                borderRadius: 20,
                marginRight: 16,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: FG,
              }}>
              <Text style={{ fontSize: 22, fontWeight: '700', color: '#fff' }}>
                {getInitials(user.name)}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 20, fontWeight: '700', color: '#1c1917' }}>{user.name}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                <View
                  style={{
                    backgroundColor: FG_LIGHT,
                    borderRadius: 8,
                    paddingHorizontal: 8,
                    paddingVertical: 3,
                    marginRight: 8,
                  }}>
                  <Text style={{ fontSize: 12, fontWeight: '700', color: FG }}>+91</Text>
                </View>
                <Text style={{ fontSize: 14, color: '#78716c' }}>{user.phone}</Text>
              </View>
            </View>
            {user.role === 'admin' && (
              <View
                style={{
                  backgroundColor: FG_LIGHT,
                  borderRadius: 10,
                  paddingHorizontal: 8,
                  paddingVertical: 4,
                }}>
                <Text style={{ fontSize: 12, fontWeight: '700', color: FG }}>Admin</Text>
              </View>
            )}
          </View>
          <View
            style={{
              marginTop: 14,
              backgroundColor: '#fafaf8',
              borderRadius: 16,
              padding: 12,
              borderWidth: 1,
              borderColor: '#f0ede8',
            }}>
            <Text
              style={{
                fontSize: 11,
                fontWeight: '700',
                color: '#a8a29e',
                letterSpacing: 0.6,
                marginBottom: 4,
              }}>
              DELIVERY ADDRESS
            </Text>
            <Text style={{ fontSize: 13, color: '#44403c' }}>{user.address}</Text>
          </View>
        </View>
      </View>

      {/* Menu */}
      <ScrollView
        style={{ flex: 1, paddingHorizontal: 16, paddingTop: 20 }}
        showsVerticalScrollIndicator={false}>
        {menuItems.map((item, i) => (
          <TouchableOpacity
            key={i}
            onPress={item.action}
            style={{
              marginBottom: 10,
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: '#fff',
              borderRadius: 22,
              padding: 16,
              shadowColor: '#000',
              shadowOpacity: 0.04,
              shadowRadius: 8,
              elevation: 2,
              borderWidth: 1,
              borderColor: '#f0ede8',
            }}
            activeOpacity={0.7}>
            <View
              style={{
                height: 48,
                width: 48,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 16,
                backgroundColor: item.iconBg,
                marginRight: 16,
              }}>
              <Text style={{ fontSize: 22 }}>{item.icon}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 15, fontWeight: '600', color: '#1c1917' }}>
                {item.title}
              </Text>
              <Text style={{ fontSize: 12, color: '#a8a29e', marginTop: 2 }}>{item.subtitle}</Text>
            </View>
            <View
              style={{
                height: 32,
                width: 32,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 10,
                backgroundColor: '#f5f5f4',
              }}>
              <Text style={{ fontSize: 16, color: '#a8a29e' }}>›</Text>
            </View>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          onPress={handleLogout}
          style={{
            marginBottom: 16,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#fef2f2',
            borderRadius: 22,
            padding: 16,
            borderWidth: 1.5,
            borderColor: '#fecaca',
          }}
          activeOpacity={0.8}>
          <View
            style={{
              height: 40,
              width: 40,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 14,
              backgroundColor: '#fee2e2',
              marginRight: 12,
            }}>
            <Text style={{ fontSize: 20 }}>🚪</Text>
          </View>
          <Text style={{ fontSize: 15, fontWeight: '700', color: '#dc2626' }}>Logout</Text>
        </TouchableOpacity>

        <View style={{ alignItems: 'center', paddingBottom: 24 }}>
          <Text style={{ fontSize: 12, color: '#a8a29e' }}>Khalsa Dairy v1.0.0</Text>
          <Text style={{ fontSize: 11, color: '#d6d3d1', marginTop: 4 }}>
            Made with ❤️ for fresh dairy lovers
          </Text>
        </View>
      </ScrollView>

      {/* Modals */}
      <Sheet visible={showEditModal} onClose={() => setShowEditModal(false)} title="Edit Profile">
        <Text style={{ fontSize: 13, fontWeight: '600', color: '#44403c', marginBottom: 8 }}>
          Full Name
        </Text>
        <View style={inputStyle}>
          <TextInput
            style={{ fontSize: 15, color: '#1c1917' }}
            value={editName}
            onChangeText={setEditName}
            placeholder="Enter your name"
            placeholderTextColor="#a8a29e"
          />
        </View>
        <View style={btnRow}>
          <TouchableOpacity
            onPress={() => setShowEditModal(false)}
            style={{
              flex: 1,
              alignItems: 'center',
              borderRadius: 16,
              paddingVertical: 14,
              borderWidth: 1.5,
              borderColor: '#e7e5e4',
            }}>
            <Text style={{ fontWeight: '600', color: '#78716c' }}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleSaveProfile}
            style={{
              flex: 1,
              alignItems: 'center',
              borderRadius: 16,
              paddingVertical: 14,
              backgroundColor: FG,
            }}>
            <Text style={{ fontWeight: '600', color: '#fff' }}>Save Changes</Text>
          </TouchableOpacity>
        </View>
      </Sheet>

      <Sheet
        visible={showAddressModal}
        onClose={() => setShowAddressModal(false)}
        title="Manage Address">
        <Text style={{ fontSize: 13, fontWeight: '600', color: '#44403c', marginBottom: 8 }}>
          Delivery Address
        </Text>
        <View style={{ ...inputStyle, paddingVertical: 12 }}>
          <TextInput
            style={{ fontSize: 15, color: '#1c1917', minHeight: 72, textAlignVertical: 'top' }}
            value={editAddress}
            onChangeText={setEditAddress}
            placeholder="Enter complete address"
            placeholderTextColor="#a8a29e"
            multiline
            numberOfLines={4}
          />
        </View>
        <View style={btnRow}>
          <TouchableOpacity
            onPress={() => setShowAddressModal(false)}
            style={{
              flex: 1,
              alignItems: 'center',
              borderRadius: 16,
              paddingVertical: 14,
              borderWidth: 1.5,
              borderColor: '#e7e5e4',
            }}>
            <Text style={{ fontWeight: '600', color: '#78716c' }}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleSaveAddress}
            style={{
              flex: 1,
              alignItems: 'center',
              borderRadius: 16,
              paddingVertical: 14,
              backgroundColor: FG,
            }}>
            <Text style={{ fontWeight: '600', color: '#fff' }}>Save Address</Text>
          </TouchableOpacity>
        </View>
      </Sheet>

      <Sheet
        visible={showNotificationModal}
        onClose={() => setShowNotificationModal(false)}
        title="Notifications">
        {[
          {
            label: 'Push Notifications',
            sub: 'Enable all notifications',
            value: notificationsEnabled,
            toggle: () => setNotificationsEnabled((v) => !v),
          },
          {
            label: 'Order Updates',
            sub: 'Get updates on your orders',
            value: orderUpdates,
            toggle: () => setOrderUpdates((v) => !v),
          },
          {
            label: 'Promotions & Offers',
            sub: 'Special deals and discounts',
            value: promotions,
            toggle: () => setPromotions((v) => !v),
          },
        ].map((item, i) => (
          <View
            key={i}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderRadius: 16,
              backgroundColor: '#fafaf8',
              padding: 16,
              marginBottom: 10,
              borderWidth: 1,
              borderColor: '#f0ede8',
            }}>
            <View style={{ flex: 1, paddingRight: 16 }}>
              <Text style={{ fontWeight: '600', color: '#1c1917' }}>{item.label}</Text>
              <Text style={{ fontSize: 12, color: '#a8a29e', marginTop: 2 }}>{item.sub}</Text>
            </View>
            <Toggle value={item.value} onToggle={item.toggle} />
          </View>
        ))}
        <TouchableOpacity
          onPress={() => {
            setShowNotificationModal(false);
            Alert.alert('Success', 'Notification preferences saved!');
          }}
          style={{
            marginTop: 8,
            alignItems: 'center',
            borderRadius: 16,
            paddingVertical: 14,
            backgroundColor: FG,
          }}>
          <Text style={{ fontWeight: '600', color: '#fff' }}>Save Preferences</Text>
        </TouchableOpacity>
      </Sheet>
    </SafeAreaView>
  );
}
