import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  Image,
} from 'react-native';

interface LoginScreenProps {
  onLogin: (phone: string, password: string) => void;
  onNavigateToRegister: () => void;
  loading?: boolean;
}

const BROWN = '#78350f';
const FG = '#2E6F40';
const FG_LIGHT = '#f0f7f2';
const CREAM = '#fffbf0';

export default function LoginScreen({ onLogin, onNavigateToRegister, loading }: LoginScreenProps) {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const validatePhone = (text: string) => setPhone(text.replace(/[^0-9]/g, '').slice(0, 10));

  const handleLogin = () => {
    if (!phone || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    if (phone.length !== 10) {
      Alert.alert('Error', 'Please enter a valid 10-digit phone number');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }
    onLogin(phone, password);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: FG }}>
      <StatusBar barStyle="light-content" backgroundColor={FG} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          {/* Hero */}
          <View
            style={{
              alignItems: 'center',
              paddingHorizontal: 24,
              paddingTop: 52,
              paddingBottom: 40,
            }}>
            <Image
              source={require('../../assets/icon.png')}
              style={{ width: 130, height: 80 }}
              resizeMode="contain"
            />
            <Text style={{ fontSize: 28, fontWeight: '700', color: '#fff' }}>Khalsa Dairy</Text>
            <Text style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', marginTop: 4 }}>
              Fresh & Pure Daily Delivered
            </Text>
          </View>

          {/* Form Card */}
          <View
            style={{
              flex: 1,
              backgroundColor: CREAM,
              borderTopLeftRadius: 32,
              borderTopRightRadius: 32,
              paddingHorizontal: 24,
              paddingTop: 32,
              minHeight: 480,
            }}>
            <Text style={{ fontSize: 24, fontWeight: '700', color: '#1c1917', marginBottom: 4 }}>
              Welcome Back!
            </Text>
            <Text style={{ fontSize: 14, color: '#78716c', marginBottom: 32 }}>
              Login to continue ordering fresh dairy products
            </Text>

            {/* Phone */}
            <Text style={{ fontSize: 13, fontWeight: '600', color: '#44403c', marginBottom: 8 }}>
              Phone Number
            </Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: '#fff',
                borderRadius: 16,
                paddingHorizontal: 16,
                paddingVertical: 16,
                borderWidth: 1.5,
                borderColor: '#e7e5e4',
                marginBottom: 16,
              }}>
              <View
                style={{
                  backgroundColor: FG_LIGHT,
                  borderRadius: 8,
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                  marginRight: 12,
                }}>
                <Text style={{ fontSize: 13, fontWeight: '700', color: FG }}>+91</Text>
              </View>
              <TextInput
                style={{ flex: 1, fontSize: 15, color: '#1c1917' }}
                placeholder="10-digit mobile number"
                placeholderTextColor="#a8a29e"
                value={phone}
                onChangeText={validatePhone}
                keyboardType="phone-pad"
                maxLength={10}
              />
              {phone.length === 10 && (
                <View
                  style={{
                    height: 22,
                    width: 22,
                    borderRadius: 11,
                    backgroundColor: FG,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <Text style={{ fontSize: 11, fontWeight: '700', color: '#fff' }}>✓</Text>
                </View>
              )}
            </View>

            {/* Password */}
            <Text style={{ fontSize: 13, fontWeight: '600', color: '#44403c', marginBottom: 8 }}>
              Password
            </Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: '#fff',
                borderRadius: 16,
                paddingHorizontal: 16,
                paddingVertical: 16,
                borderWidth: 1.5,
                borderColor: '#e7e5e4',
                marginBottom: 12,
              }}>
              <TextInput
                style={{ flex: 1, fontSize: 15, color: '#1c1917' }}
                placeholder="Enter your password"
                placeholderTextColor="#a8a29e"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)} activeOpacity={0.7}>
                <Text style={{ fontSize: 18 }}>{showPassword ? '👁️' : '👁️‍🗨️'}</Text>
              </TouchableOpacity>
            </View>

            {/* Forgot Password */}
            <TouchableOpacity
              style={{ alignSelf: 'flex-end', marginBottom: 28 }}
              activeOpacity={0.7}>
              <Text style={{ fontSize: 13, fontWeight: '600', color: FG }}>Forgot Password?</Text>
            </TouchableOpacity>

            {/* Login Button */}
            <TouchableOpacity
              onPress={handleLogin}
              disabled={loading}
              style={{
                alignItems: 'center',
                borderRadius: 18,
                paddingVertical: 16,
                marginBottom: 16,
                backgroundColor: loading ? '#6aaa7c' : FG,
                shadowColor: FG,
                shadowOpacity: 0.3,
                shadowRadius: 10,
                shadowOffset: { width: 0, height: 4 },
                elevation: 5,
              }}
              activeOpacity={0.85}>
              {loading ? (
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <ActivityIndicator size="small" color="#fff" />
                  <Text style={{ fontSize: 16, fontWeight: '700', color: '#fff' }}>
                    Signing in...
                  </Text>
                </View>
              ) : (
                <Text style={{ fontSize: 16, fontWeight: '700', color: '#fff' }}>Login</Text>
              )}
            </TouchableOpacity>

            {/* Divider */}
            <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 24 }}>
              <View style={{ flex: 1, height: 1, backgroundColor: '#e7e5e4' }} />
              <Text style={{ marginHorizontal: 16, fontSize: 13, color: '#a8a29e' }}>OR</Text>
              <View style={{ flex: 1, height: 1, backgroundColor: '#e7e5e4' }} />
            </View>

            {/* Register */}
            <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
              <Text style={{ color: '#78716c' }}>Don't have an account? </Text>
              <TouchableOpacity onPress={onNavigateToRegister} activeOpacity={0.7}>
                <Text style={{ fontWeight: '700', color: BROWN }}>Register Now</Text>
              </TouchableOpacity>
            </View>

            <View style={{ alignItems: 'center', paddingTop: 24, paddingBottom: 32 }}>
              <Text style={{ fontSize: 12, color: '#a8a29e', textAlign: 'center' }}>
                By continuing, you agree to our{' '}
                <Text style={{ color: FG }}>Terms & Conditions</Text> and{' '}
                <Text style={{ color: FG }}>Privacy Policy</Text>
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
