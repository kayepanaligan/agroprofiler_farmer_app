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
  TouchableOpacity,
  Modal,
  Animated,
} from 'react-native';
import { useColorScheme } from 'nativewind';
import { SproutIcon, PhoneIcon, ShieldCheckIcon, ArrowLeftIcon, LeafIcon, CheckSquareIcon, XIcon } from 'lucide-react-native';
import { useAuth } from '../../lib/store';
import { useLanguage } from '../../lib/i18n/language-context';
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
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();

  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [showConsentModal, setShowConsentModal] = useState(false);
  const [modalConsentChecked, setModalConsentChecked] = useState(false);
  const modalOpacity = useRef(new Animated.Value(0)).current;
  const modalScale = useRef(new Animated.Value(0.9)).current;

  const inputRefs = useRef<(TextInput | null)[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const openConsentModal = () => {
    setModalConsentChecked(false); // Reset checkbox when opening
    setShowConsentModal(true);
    Animated.parallel([
      Animated.timing(modalOpacity, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.spring(modalScale, {
        toValue: 1,
        useNativeDriver: true,
        tension: 50,
        friction: 7,
      }),
    ]).start();
  };

  const closeConsentModal = () => {
    Animated.parallel([
      Animated.timing(modalOpacity, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(modalScale, {
        toValue: 0.9,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setShowConsentModal(false);
      setModalConsentChecked(false); // Reset after closing
    });
  };

  const handleAcceptConsent = () => {
    if (modalConsentChecked) {
      setConsentAccepted(true);
      closeConsentModal();
    }
  };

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
    // Check if consent is accepted
    if (!consentAccepted) {
      Alert.alert(
        t.loginConsentRequired,
        t.loginConsentMustAgree,
        [{ text: 'OK' }]
      );
      return;
    }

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
                <View className="gap-3">
                  <Label className="text-sm font-semibold text-center">Verification Code</Label>
                  <View className="flex-row justify-center gap-1.5">
                    {otp.map((digit, index) => (
                      <View
                        key={index}
                        style={{
                          width: 42,
                          height: 42,
                          borderRadius: 10,
                          borderWidth: 2,
                          borderColor: digit ? '#16a34a' : (isDark ? '#374151' : '#e5e7eb'),
                          backgroundColor: digit
                            ? (isDark ? '#14532d' : '#f0fdf4')
                            : (isDark ? '#1f2937' : '#ffffff'),
                          justifyContent: 'center',
                          alignItems: 'center',
                          shadowColor: digit ? '#16a34a' : '#000',
                          shadowOffset: { width: 0, height: 2 },
                          shadowOpacity: digit ? 0.15 : 0.05,
                          shadowRadius: 4,
                          elevation: digit ? 3 : 1,
                        }}
                      >
                        <TextInput
                          ref={(ref) => { inputRefs.current[index] = ref; }}
                          value={digit}
                          onChangeText={(text) => handleOtpChange(text, index)}
                          onKeyPress={(e) => handleOtpKeyPress(e, index)}
                          keyboardType="number-pad"
                          maxLength={1}
                          selectTextOnFocus
                          style={{
                            width: '100%',
                            height: '100%',
                            color: isDark ? '#ffffff' : '#111827',
                            fontSize: 22,
                            fontWeight: '800',
                            textAlign: 'center',
                            textAlignVertical: 'center',
                            padding: 0,
                          }}
                        />
                      </View>
                    ))}
                  </View>
                </View>

                {/* Informed Consent Button */}
                <View className="items-center py-2">
                  <TouchableOpacity
                    onPress={openConsentModal}
                    activeOpacity={0.7}
                    className="flex-row items-center gap-2"
                  >
                    <ShieldCheckIcon
                      size={18}
                      color={consentAccepted ? '#16a34a' : (isDark ? '#9ca3af' : '#6b7280')}
                    />
                    <Text
                      className="text-sm font-semibold"
                      style={{
                        color: consentAccepted ? '#16a34a' : (isDark ? '#9ca3af' : '#6b7280'),
                        textDecorationLine: 'underline',
                      }}
                    >
                      {consentAccepted ? '✓ Consent Accepted' : 'Read Informed Consent'}
                    </Text>
                  </TouchableOpacity>
                </View>

                <Button
                  onPress={handleVerifyOTP}
                  disabled={loading || !consentAccepted}
                  className="h-14 rounded-2xl"
                  style={{
                    opacity: consentAccepted ? 1 : 0.5,
                  }}
                >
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

      {/* Informed Consent Modal */}
      <Modal
        transparent
        visible={showConsentModal}
        animationType="fade"
        onRequestClose={closeConsentModal}
      >
        <View className="flex-1 bg-black/50 justify-center items-center px-4">
          <Animated.View
            style={{
              opacity: modalOpacity,
              transform: [{ scale: modalScale }],
              width: '100%',
              maxWidth: 500,
              maxHeight: '80%',
              backgroundColor: isDark ? '#1f2937' : '#ffffff',
              borderRadius: 24,
              overflow: 'hidden',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 8 },
              shadowOpacity: 0.3,
              shadowRadius: 24,
              elevation: 8,
            }}
          >
            {/* Modal Header */}
            <View
              className="px-6 py-5 flex-row items-center justify-between"
              style={{
                backgroundColor: '#16a34a',
              }}
            >
              <View className="flex-row items-center gap-3 flex-1">
                <View
                  className="w-12 h-12 rounded-xl items-center justify-center"
                  style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}
                >
                  <ShieldCheckIcon size={24} color="#ffffff" />
                </View>
                <View className="flex-1">
                  <Text className="text-xl font-bold text-white">
                    {t.loginConsentTitle}
                  </Text>
                  <Text className="text-xs text-white/80 mt-0.5">
                    {t.loginConsentDescription}
                  </Text>
                </View>
              </View>
              <TouchableOpacity
                onPress={closeConsentModal}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                className="w-9 h-9 rounded-lg items-center justify-center"
                style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}
              >
                <XIcon size={20} color="#ffffff" />
              </TouchableOpacity>
            </View>

            {/* Modal Content */}
            <ScrollView className="px-6 py-5" showsVerticalScrollIndicator={false}>
              <View className="gap-4">
                {/* Consent Points */}
                <View
                  className="p-4 rounded-xl"
                  style={{
                    backgroundColor: isDark ? '#111827' : '#f9fafb',
                  }}
                >
                  <View className="gap-3">
                    <View className="flex-row items-start gap-3">
                      <Text className="text-sm font-bold text-primary mt-0.5">1.</Text>
                      <Text className="text-sm text-foreground flex-1">{t.loginConsentPoint1}</Text>
                    </View>
                    <View className="flex-row items-start gap-3">
                      <Text className="text-sm font-bold text-primary mt-0.5">2.</Text>
                      <Text className="text-sm text-foreground flex-1">{t.loginConsentPoint2}</Text>
                    </View>
                    <View className="flex-row items-start gap-3">
                      <Text className="text-sm font-bold text-primary mt-0.5">3.</Text>
                      <Text className="text-sm text-foreground flex-1">{t.loginConsentPoint3}</Text>
                    </View>
                    <View className="flex-row items-start gap-3">
                      <Text className="text-sm font-bold text-primary mt-0.5">4.</Text>
                      <Text className="text-sm text-foreground flex-1">{t.loginConsentPoint4}</Text>
                    </View>
                    <View className="flex-row items-start gap-3">
                      <Text className="text-sm font-bold text-primary mt-0.5">5.</Text>
                      <Text className="text-sm text-foreground flex-1">{t.loginConsentPoint5}</Text>
                    </View>
                  </View>
                </View>

                {/* Consent Checkbox */}
                <TouchableOpacity
                  onPress={() => setModalConsentChecked(!modalConsentChecked)}
                  activeOpacity={0.7}
                  className="flex-row items-center gap-3 p-4 rounded-xl"
                  style={{
                    backgroundColor: modalConsentChecked ? '#f0fdf4' : (isDark ? '#374151' : '#f3f4f6'),
                    borderWidth: 2,
                    borderColor: modalConsentChecked ? '#16a34a' : (isDark ? '#6b7280' : '#9ca3af'),
                  }}
                >
                  <View
                    className="w-7 h-7 items-center justify-center"
                    style={{
                      backgroundColor: modalConsentChecked ? '#16a34a' : (isDark ? '#4b5563' : '#d1d5db'),
                      borderRadius: 8,
                      borderWidth: 2,
                      borderColor: modalConsentChecked ? '#16a34a' : (isDark ? '#6b7280' : '#9ca3af'),
                    }}
                  >
                    {modalConsentChecked && <CheckSquareIcon size={18} color="#ffffff" />}
                  </View>
                  <Text
                    className="text-base font-bold flex-1"
                    style={{
                      color: modalConsentChecked ? '#16a34a' : (isDark ? '#9ca3af' : '#6b7280'),
                    }}
                  >
                    {t.loginConsentAgree}
                  </Text>
                </TouchableOpacity>

                {/* Continue Button */}
                <TouchableOpacity
                  onPress={handleAcceptConsent}
                  activeOpacity={0.8}
                  className="flex-row items-center justify-center gap-3 p-4 rounded-xl"
                  style={{
                    backgroundColor: modalConsentChecked ? '#16a34a' : (isDark ? '#4b5563' : '#d1d5db'),
                    opacity: modalConsentChecked ? 1 : 0.5,
                    shadowColor: modalConsentChecked ? '#16a34a' : 'transparent',
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.3,
                    shadowRadius: 8,
                    elevation: modalConsentChecked ? 4 : 0,
                  }}
                  disabled={!modalConsentChecked}
                >
                  <Text className="text-lg font-bold text-white">
                    Continue
                  </Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </Animated.View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}
