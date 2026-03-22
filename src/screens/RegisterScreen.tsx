// RegisterScreen.tsx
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
} from 'react-native';
import { verifyPhoneNumber } from '../config/api';

interface RegisterScreenProps {
  onRegister: (name: string, phone: string, address: string, password: string) => void;
  onNavigateToLogin: () => void;
  onNavigateToPhoneVerify: () => void;
}

const BROWN = '#78350f';
const FG = '#2E6F40';
const FG_LIGHT = '#f0f7f2';
const CREAM = '#fffbf0';

export default function RegisterScreen({
  onRegister,
  onNavigateToLogin,
  onNavigateToPhoneVerify,
}: RegisterScreenProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const validatePhone = (t: string) => setPhone(t.replace(/[^0-9]/g, '').slice(0, 10));

  const handleRegister = async () => {
    if (!name || !phone || !address || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    if (name.length < 3) {
      Alert.alert('Error', 'Name must be at least 3 characters');
      return;
    }
    if (phone.length !== 10) {
      Alert.alert('Error', 'Please enter a valid 10-digit phone number');
      return;
    }
    if (address.length < 10) {
      Alert.alert('Error', 'Please enter a complete address');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }
    try {
      const res = await verifyPhoneNumber('+91' + phone);
      if (!res.phone_validation.is_valid) {
        Alert.alert('Phone Invalid', 'The phone number is not active or valid.');
        return;
      }
      onRegister(name, phone, address, password);
    } catch (e) {
      console.error(e);
      Alert.alert('Error', 'Unable to verify phone number. Please try again.');
    }
  };

  const inputWrap = (extra?: object) => ({
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1.5,
    borderColor: '#e7e5e4',
    marginBottom: 16,
    ...extra,
  });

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
          <View style={{ paddingHorizontal: 20, paddingTop: 32, paddingBottom: 32 }}>
            <TouchableOpacity
              onPress={onNavigateToLogin}
              style={{
                height: 40,
                width: 40,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 14,
                backgroundColor: 'rgba(255,255,255,0.18)',
                marginBottom: 24,
              }}
              activeOpacity={0.7}>
              <Text style={{ fontSize: 18, fontWeight: '700', color: '#fff' }}>←</Text>
            </TouchableOpacity>
            <Text style={{ fontSize: 30, fontWeight: '700', color: '#fff' }}>Create Account</Text>
            <Text style={{ fontSize: 14, color: 'rgba(255,255,255,0.65)', marginTop: 4 }}>
              Join us for fresh dairy delivered daily 🥛
            </Text>
          </View>

          <View
            style={{
              flex: 1,
              backgroundColor: CREAM,
              borderTopLeftRadius: 32,
              borderTopRightRadius: 32,
              paddingHorizontal: 24,
              paddingTop: 32,
            }}>
            <Text style={{ fontSize: 13, fontWeight: '600', color: '#44403c', marginBottom: 8 }}>
              Full Name
            </Text>
            <View style={inputWrap()}>
              <TextInput
                style={{ fontSize: 15, color: '#1c1917' }}
                placeholder="Enter your full name"
                placeholderTextColor="#a8a29e"
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
              />
            </View>

            <Text style={{ fontSize: 13, fontWeight: '600', color: '#44403c', marginBottom: 8 }}>
              Phone Number
            </Text>
            <View style={{ ...inputWrap(), flexDirection: 'row', alignItems: 'center' }}>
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

            <Text style={{ fontSize: 13, fontWeight: '600', color: '#44403c', marginBottom: 8 }}>
              Delivery Address
            </Text>
            <View style={inputWrap({ paddingVertical: 12 })}>
              <TextInput
                style={{ fontSize: 15, color: '#1c1917', minHeight: 72, textAlignVertical: 'top' }}
                placeholder="Enter your complete address"
                placeholderTextColor="#a8a29e"
                value={address}
                onChangeText={setAddress}
                multiline
                numberOfLines={3}
              />
            </View>

            <Text style={{ fontSize: 13, fontWeight: '600', color: '#44403c', marginBottom: 8 }}>
              Password
            </Text>
            <View
              style={{
                ...inputWrap({ marginBottom: 4 }),
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <TextInput
                style={{ flex: 1, fontSize: 15, color: '#1c1917' }}
                placeholder="Create a strong password"
                placeholderTextColor="#a8a29e"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword((v) => !v)} activeOpacity={0.7}>
                <Text style={{ fontSize: 18 }}>{showPassword ? '👁️' : '👁️‍🗨️'}</Text>
              </TouchableOpacity>
            </View>
            <Text style={{ fontSize: 12, color: '#a8a29e', marginBottom: 16 }}>
              Minimum 6 characters
            </Text>

            <Text style={{ fontSize: 13, fontWeight: '600', color: '#44403c', marginBottom: 8 }}>
              Confirm Password
            </Text>
            <View
              style={{
                ...inputWrap({
                  borderColor:
                    confirmPassword && confirmPassword === password ? '#c3dfc9' : '#e7e5e4',
                }),
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <TextInput
                style={{ flex: 1, fontSize: 15, color: '#1c1917' }}
                placeholder="Re-enter your password"
                placeholderTextColor="#a8a29e"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showConfirmPassword}
              />
              <TouchableOpacity
                onPress={() => setShowConfirmPassword((v) => !v)}
                activeOpacity={0.7}>
                <Text style={{ fontSize: 18 }}>{showConfirmPassword ? '👁️' : '👁️‍🗨️'}</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              onPress={handleRegister}
              style={{
                alignItems: 'center',
                borderRadius: 18,
                paddingVertical: 16,
                marginBottom: 16,
                backgroundColor: FG,
                shadowColor: FG,
                shadowOpacity: 0.3,
                shadowRadius: 10,
                elevation: 5,
              }}
              activeOpacity={0.85}>
              <Text style={{ fontSize: 16, fontWeight: '700', color: '#fff' }}>Create Account</Text>
            </TouchableOpacity>

            <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 20 }}>
              <View style={{ flex: 1, height: 1, backgroundColor: '#e7e5e4' }} />
              <Text style={{ marginHorizontal: 16, fontSize: 13, color: '#a8a29e' }}>OR</Text>
              <View style={{ flex: 1, height: 1, backgroundColor: '#e7e5e4' }} />
            </View>

            <TouchableOpacity
              onPress={onNavigateToPhoneVerify}
              style={{
                alignItems: 'center',
                borderRadius: 18,
                paddingVertical: 16,
                marginBottom: 20,
                backgroundColor: '#fff',
                borderWidth: 2,
                borderColor: FG,
              }}
              activeOpacity={0.8}>
              <Text style={{ fontSize: 15, fontWeight: '700', color: BROWN }}>
                Register with Phone Verification
              </Text>
            </TouchableOpacity>

            <View style={{ flexDirection: 'row', justifyContent: 'center', marginBottom: 8 }}>
              <Text style={{ color: '#78716c' }}>Already have an account? </Text>
              <TouchableOpacity onPress={onNavigateToLogin} activeOpacity={0.7}>
                <Text style={{ fontWeight: '700', color: BROWN }}>Login</Text>
              </TouchableOpacity>
            </View>

            <View style={{ alignItems: 'center', paddingTop: 16, paddingBottom: 32 }}>
              <Text style={{ fontSize: 12, color: '#a8a29e', textAlign: 'center' }}>
                By creating an account, you agree to our{'\n'}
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
