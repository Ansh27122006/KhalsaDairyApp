import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { verifyPhoneNumber } from '../config/api';

interface PhoneVerificationScreenProps {
  onVerificationComplete: (phone: string) => void;
  onGoBack: () => void;
}

const BROWN = '#78350f';
const FG = '#2E6F40';
const FG_LIGHT = '#f0f7f2';
const CREAM = '#fffbf0';

export default function PhoneVerificationScreen({
  onVerificationComplete,
  onGoBack,
}: PhoneVerificationScreenProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);

  const validatePhone = (t: string) => setPhoneNumber(t.replace(/[^0-9]/g, '').slice(0, 10));

  const handleVerify = async () => {
    if (phoneNumber.length !== 10) {
      Alert.alert('Error', 'Please enter a valid 10-digit phone number');
      return;
    }
    try {
      setLoading(true);
      const response = await verifyPhoneNumber('+91' + phoneNumber);
      if (response.valid === true) {
        Alert.alert(
          'Phone Verified! ✓',
          `Valid ${response.line_type || 'mobile'} number\nCarrier: ${response.carrier || 'Unknown'}\nLocation: ${response.registered_location || 'India'}`,
          [{ text: 'Continue', onPress: () => onVerificationComplete(phoneNumber) }]
        );
      } else {
        Alert.alert('Verification Failed', 'Phone number is not valid or not active');
      }
    } catch (error: any) {
      Alert.alert('Error', 'Failed to verify phone number. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const isReady = phoneNumber.length === 10 && !loading;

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
            <View
              style={{
                height: 64,
                width: 64,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 20,
                backgroundColor: 'rgba(255,255,255,0.18)',
                marginBottom: 16,
              }}>
              <Text style={{ fontSize: 32 }}>📱</Text>
            </View>
            <Text style={{ fontSize: 30, fontWeight: '700', color: '#fff' }}>Verify Phone</Text>
            <Text style={{ fontSize: 14, color: 'rgba(255,255,255,0.65)', marginTop: 4 }}>
              We'll verify if your number is valid and active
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
              Phone Number
            </Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: '#fff',
                borderRadius: 16,
                paddingHorizontal: 16,
                paddingVertical: 14,
                marginBottom: 24,
                borderWidth: 1.5,
                borderColor: phoneNumber.length === 10 ? '#c3dfc9' : '#e7e5e4',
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
                value={phoneNumber}
                onChangeText={validatePhone}
                keyboardType="phone-pad"
                maxLength={10}
                editable={!loading}
              />
              {phoneNumber.length === 10 && (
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

            <TouchableOpacity
              onPress={handleVerify}
              disabled={!isReady}
              style={{
                alignItems: 'center',
                borderRadius: 18,
                paddingVertical: 16,
                marginBottom: 24,
                backgroundColor: isReady ? FG : '#9dc9a8',
                shadowColor: FG,
                shadowOpacity: isReady ? 0.3 : 0.1,
                shadowRadius: 10,
                elevation: isReady ? 5 : 1,
              }}
              activeOpacity={0.85}>
              {loading ? (
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <ActivityIndicator color="#fff" size="small" />
                  <Text style={{ fontSize: 16, fontWeight: '700', color: '#fff' }}>
                    Verifying...
                  </Text>
                </View>
              ) : (
                <Text style={{ fontSize: 16, fontWeight: '700', color: '#fff' }}>
                  Verify Phone Number
                </Text>
              )}
            </TouchableOpacity>

            <View
              style={{
                borderRadius: 18,
                backgroundColor: '#fef9f5',
                padding: 16,
                borderWidth: 1,
                borderColor: '#e8cbb5',
                marginBottom: 14,
              }}>
              <Text style={{ fontSize: 13, fontWeight: '600', color: BROWN, marginBottom: 8 }}>
                How it works:
              </Text>
              <Text style={{ fontSize: 12, color: '#92400e', lineHeight: 22 }}>
                • We verify your phone number is valid{'\n'}• Check if it's a mobile number{'\n'}•
                Confirm it's active and reachable{'\n'}• No SMS or OTP needed!
              </Text>
            </View>

            <View
              style={{
                borderRadius: 18,
                backgroundColor: FG_LIGHT,
                padding: 16,
                borderWidth: 1,
                borderColor: '#c3dfc9',
              }}>
              {['Instant verification', 'No waiting for SMS', 'Secure and reliable'].map((item) => (
                <View
                  key={item}
                  style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                  <View
                    style={{
                      height: 22,
                      width: 22,
                      borderRadius: 11,
                      backgroundColor: FG,
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: 10,
                    }}>
                    <Text style={{ fontSize: 11, fontWeight: '700', color: '#fff' }}>✓</Text>
                  </View>
                  <Text style={{ fontSize: 13, fontWeight: '500', color: FG }}>{item}</Text>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
