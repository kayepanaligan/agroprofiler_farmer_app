import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
  Alert,
} from 'react-native';
import { useColorScheme } from 'nativewind';
import { SproutIcon, PhoneIcon, ShieldCheckIcon, ArrowLeftIcon, LeafIcon } from 'lucide-react-native';
import { useAuth } from '../../lib/store';
import { sendOTP } from '../../lib/api';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const OTP_LENGTH = 6;
const RESEND_SECONDS = 60;

export default function LoginScreen() {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { login } = useAuth();
  const insets = useSafeAreaInsets();

  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);

  const inputRefs = useRef<(TextInput | null)[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const startResendTimer = () => {
    setResendTimer(RESEND_SECONDS);
    timerRef.current = setInterval(() => {
      setResendTimer((prev) => {
        if (prev <= 1) { clearInterval(timerRef.current!); return 0; }
        return prev - 1;
      });
    }, 1000);
  };

  const handleRequestOTP = async () => {
    const cleaned = mobileNumber.replace(/\s/g, '') || '+639000000000';
    if (!mobileNumber.trim()) setMobileNumber('+639000000000');
    setLoading(true);
    const result = await sendOTP(cleaned);
    setLoading(false);
    if (result.success) {
      setStep('otp');
      startResendTimer();
    } else {
      Alert.alert('Failed', result.message || 'Could not send OTP. Please try again.');
    }
  };

  const handleResendOTP = async () => {
    if (resendTimer > 0) return;
    setLoading(true);
    const result = await sendOTP(mobileNumber.replace(/\s/g, ''));
    setLoading(false);
    if (result.success) {
      startResendTimer();
      setOtp(Array(OTP_LENGTH).fill(''));
      inputRefs.current[0]?.focus();
    } else {
      Alert.alert('Failed', result.message || 'Could not resend OTP.');
    }
  };

  const handleOtpChange = (text: string, index: number) => {
    const digit = text.replace(/[^0-9]/g, '').slice(-1);
    const newOtp = [...otp];
    newOtp[index] = digit;
    setOtp(newOtp);
    if (digit && index < OTP_LENGTH - 1) inputRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyPress = (e: NativeSyntheticEvent<TextInputKeyPressEventData>, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0)
      inputRefs.current[index - 1]?.focus();
  };

  const handleVerifyOTP = async () => {
    const filledOtp = otp.map((d) => d || '0');
    setOtp(filledOtp);
    const code = filledOtp.join('');
    setLoading(true);
    try {
      const success = await login(mobileNumber, code);
      if (success) {
        router.replace('/(tabs)/' as any);
      } else {
        Alert.alert('Login Failed', 'Invalid OTP. Please try again.');
        setOtp(Array(OTP_LENGTH).fill(''));
        inputRefs.current[0]?.focus();
      }
    } catch {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, backgroundColor: '#16a34a' }}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">

        {/* Green Hero with curved bottom */}
        <View
          className="bg-primary items-center px-8"
          style={{
            paddingTop: insets.top + 28,
            paddingBottom: 56,
            borderBottomLeftRadius: 40,
            borderBottomRightRadius: 40,
          }}
        >
          {/* Decorative circles */}
          <View
            className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full"
            style={{ top: -20, right: -20 }}
          />
          <View
            className="absolute w-24 h-24 bg-white/5 rounded-full"
            style={{ top: 20, left: -12 }}
          />

          {/* Logo */}
          <View
            className="w-24 h-24 rounded-3xl bg-white/20 items-center justify-center mb-5"
            style={{ borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.3)' }}
          >
            <SproutIcon size={48} color="#ffffff" />
          </View>
          <Text className="text-4xl font-bold text-white mb-2 tracking-tight">AgroProfiler</Text>
          <Text className="text-white/75 text-sm text-center">
            Farmer Self-Service Portal
          </Text>

          {/* Step indicator */}
          <View className="flex-row gap-2 mt-6">
            <View
              className="h-1.5 rounded-full"
              style={{
                width: step === 'phone' ? 28 : 12,
                backgroundColor: step === 'phone' ? '#ffffff' : 'rgba(255,255,255,0.4)',
              }}
            />
            <View
              className="h-1.5 rounded-full"
              style={{
                width: step === 'otp' ? 28 : 12,
                backgroundColor: step === 'otp' ? '#ffffff' : 'rgba(255,255,255,0.4)',
              }}
            />
          </View>
        </View>

        {/* Form area */}
        <View className="flex-1 px-5 pt-6 pb-8">

          {step === 'phone' ? (
            <Card className="shadow-md">
              <CardHeader className="pb-3">
                <View className="flex-row items-center gap-2.5 mb-1">
                  <View className="w-9 h-9 rounded-xl bg-primary/10 items-center justify-center">
                    <PhoneIcon size={18} color="#16a34a" />
                  </View>
                  <CardTitle className="text-xl">Login with Mobile</CardTitle>
                </View>
                <CardDescription className="text-sm leading-5">
                  Enter your registered number to receive a one-time verification code.
                </CardDescription>
              </CardHeader>
              <CardContent className="gap-5 pt-1">
                <View className="gap-2">
                  <Label nativeID="phone-label" className="text-sm font-semibold">
                    Mobile Number
                  </Label>
                  <Input
                    value={mobileNumber}
                    onChangeText={setMobileNumber}
                    placeholder="+639171234567"
                    keyboardType="phone-pad"
                    aria-labelledby="phone-label"
                    className="h-14 text-base"
                  />
                </View>

                <Button onPress={handleRequestOTP} disabled={loading} className="h-14 rounded-2xl">
                  {loading ? (
                    <ActivityIndicator color="#ffffff" size="small" />
                  ) : (
                    <Text className="text-base font-semibold">Request OTP</Text>
                  )}
                </Button>

                <View className="items-center flex-row justify-center gap-1.5 mt-1">
                  <LeafIcon size={12} color="#9ca3af" />
                  <Text variant="muted" className="text-xs">
                    Number must be registered in the system
                  </Text>
                </View>
              </CardContent>
            </Card>
          ) : (
            <Card className="shadow-md">
              <CardHeader className="pb-3">
                <View className="flex-row items-center gap-2.5 mb-1">
                  <View className="w-9 h-9 rounded-xl bg-primary/10 items-center justify-center">
                    <ShieldCheckIcon size={18} color="#16a34a" />
                  </View>
                  <CardTitle className="text-xl">Verify OTP</CardTitle>
                </View>
                <CardDescription className="leading-5">
                  6-digit code sent to{' '}
                  <Text className="font-bold text-foreground text-sm">{mobileNumber}</Text>
                </CardDescription>
              </CardHeader>
              <CardContent className="gap-5 pt-1">

                {/* OTP Boxes */}
                <View>
                  <Label className="text-sm font-semibold mb-3">Verification Code</Label>
                  <View className="flex-row justify-between gap-2">
                    {otp.map((digit, index) => (
                      <TextInput
                        key={index}
                        ref={(ref) => { inputRefs.current[index] = ref; }}
                        value={digit}
                        onChangeText={(text) => handleOtpChange(text, index)}
                        onKeyPress={(e) => handleOtpKeyPress(e, index)}
                        keyboardType="number-pad"
                        maxLength={1}
                        selectTextOnFocus
                        style={{
                          flex: 1,
                          height: 60,
                          borderRadius: 14,
                          borderWidth: 2,
                          borderColor: digit ? '#16a34a' : isDark ? '#374151' : '#e5e7eb',
                          backgroundColor: digit
                            ? (isDark ? '#14532d' : '#f0fdf4')
                            : (isDark ? '#1f2937' : '#f9fafb'),
                          color: isDark ? '#ffffff' : '#111827',
                          fontSize: 26,
                          fontWeight: '800',
                          textAlign: 'center',
                        }}
                      />
                    ))}
                  </View>
                </View>

                <Button onPress={handleVerifyOTP} disabled={loading} className="h-14 rounded-2xl">
                  {loading ? (
                    <ActivityIndicator color="#ffffff" size="small" />
                  ) : (
                    <Text className="text-base font-semibold">Verify & Login</Text>
                  )}
                </Button>

                <View className="flex-row justify-between items-center pt-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onPress={() => { setStep('phone'); setOtp(Array(OTP_LENGTH).fill('')); }}
                    className="gap-1"
                  >
                    <ArrowLeftIcon size={14} color={isDark ? '#9ca3af' : '#6b7280'} />
                    <Text className="text-muted-foreground text-sm">Change Number</Text>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onPress={handleResendOTP}
                    disabled={resendTimer > 0 || loading}
                  >
                    <Text
                      className={
                        resendTimer > 0
                          ? 'text-muted-foreground text-sm'
                          : 'text-primary text-sm font-semibold'
                      }
                    >
                      {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
                    </Text>
                  </Button>
                </View>
              </CardContent>
            </Card>
          )}

          <Text variant="muted" className="text-center text-xs mt-8">
            AgroProfiler v1.0 — Department of Agriculture
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
