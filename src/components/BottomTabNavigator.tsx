import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

type TabName = 'home' | 'orders' | 'profile';
interface Tab {
  name: TabName;
  icon: string;
  label: string;
}
interface BottomTabNavigatorProps {
  activeTab: TabName;
  onTabChange: (tab: TabName) => void;
  cartCount?: number;
}

const FG = '#2E6F40';
const FG_LIGHT = '#f0f7f2';

export default function BottomTabNavigator({
  activeTab,
  onTabChange,
  cartCount = 0,
}: BottomTabNavigatorProps) {
  const tabs: Tab[] = [
    { name: 'home', icon: '🏠', label: 'Home' },
    { name: 'orders', icon: '📦', label: 'Orders' },
    { name: 'profile', icon: '👤', label: 'Profile' },
  ];

  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#e7e5e4',
        paddingBottom: 18,
        paddingTop: 6,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -3 },
        shadowOpacity: 0.07,
        shadowRadius: 10,
        elevation: 12,
      }}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.name;
        return (
          <TouchableOpacity
            key={tab.name}
            onPress={() => onTabChange(tab.name)}
            style={{ flex: 1, alignItems: 'center', paddingTop: 8 }}
            activeOpacity={0.7}>
            {/* Active indicator pill */}
            <View
              style={{
                height: 4,
                width: 28,
                borderRadius: 2,
                marginBottom: 8,
                backgroundColor: isActive ? FG : 'transparent',
              }}
            />

            <View style={{ position: 'relative' }}>
              <View
                style={{
                  height: 44,
                  width: 44,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 14,
                  backgroundColor: isActive ? FG_LIGHT : 'transparent',
                }}>
                <Text style={{ fontSize: 22 }}>{tab.icon}</Text>
              </View>
              {tab.name === 'home' && cartCount > 0 && (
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
                    borderColor: '#fff',
                  }}>
                  <Text style={{ fontSize: 9, fontWeight: '700', color: '#fff' }}>
                    {cartCount > 9 ? '9+' : cartCount}
                  </Text>
                </View>
              )}
            </View>

            <Text
              style={{
                marginTop: 4,
                fontSize: 11,
                fontWeight: '600',
                color: isActive ? FG : '#a8a29e',
              }}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
