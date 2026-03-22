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
} from 'react-native';

interface RegisterWithPhoneScreenProps {
  verifiedPhone: string;
  onRegister: (name: string, phone: string, address: string, password: string) => void;
  onGoBack: () => void;
}

const BROWN = '#78350f';
const FG = '#2E6F40';
const FG_LIGHT = '#f0f7f2';
const CREAM = '#fffbf0';

export default function RegisterWithPhoneScreen({
  verifiedPhone,
  onRegister,
  onGoBack,
}: RegisterWithPhoneScreenProps) {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRegister = () => {
    if (!name || !address || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    if (name.length < 3) {
      Alert.alert('Error', 'Name must be at least 3 characters');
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
    onRegister(name, verifiedPhone, address, password);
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
              onPress={onGoBack}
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
            <Text style={{ fontSize: 30, fontWeight: '700', color: '#fff' }}>Complete Setup</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}>
              <View
                style={{
                  backgroundColor: 'rgba(255,255,255,0.18)',
                  borderRadius: 10,
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                  marginRight: 8,
                }}>
                <Text style={{ fontSize: 12, fontWeight: '700', color: '#fff' }}>✓ Verified</Text>
              </View>
              <Text style={{ fontSize: 14, color: 'rgba(255,255,255,0.65)' }}>
                +91 {verifiedPhone}
              </Text>
            </View>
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
              Phone (Verified)
            </Text>
            <View
              style={{
                ...inputWrap({ backgroundColor: FG_LIGHT, borderColor: '#c3dfc9' }),
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <View
                style={{
                  height: 24,
                  width: 24,
                  borderRadius: 12,
                  backgroundColor: FG,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 10,
                }}>
                <Text style={{ fontSize: 11, fontWeight: '700', color: '#fff' }}>✓</Text>
              </View>
              <Text style={{ fontSize: 15, fontWeight: '600', color: FG }}>
                +91 {verifiedPhone}
              </Text>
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
              Create Password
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
              disabled={loading}
              style={{
                alignItems: 'center',
                borderRadius: 18,
                paddingVertical: 16,
                marginBottom: 16,
                backgroundColor: loading ? '#9dc9a8' : FG,
                shadowColor: FG,
                shadowOpacity: 0.3,
                shadowRadius: 10,
                elevation: 5,
              }}
              activeOpacity={0.85}>
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={{ fontSize: 16, fontWeight: '700', color: '#fff' }}>
                  Create Account
                </Text>
              )}
            </TouchableOpacity>

            <View style={{ alignItems: 'center', paddingTop: 8, paddingBottom: 32 }}>
              <Text style={{ fontSize: 12, color: '#a8a29e', textAlign: 'center' }}>
                By creating an account, you agree to our{'\n'}
                <Text style={{ color: FG }}>Terms & Conditions</Text>
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
