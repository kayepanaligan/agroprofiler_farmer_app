import React from 'react';
import { View, ScrollView, StyleSheet, Modal, Animated } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLanguage } from '../../lib/i18n/language-context';
import { useFontSize, FontSize } from '../../lib/theme/font-size-context';
import { useSidebar } from '../../lib/sidebar-context';
import { useRouter } from 'expo-router';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import { Separator } from '@/components/ui/separator';
import {
  GlobeIcon,
  TypeIcon,
  CheckCircleIcon,
  MenuIcon,
  ArrowLeftIcon,
  PaletteIcon,
} from 'lucide-react-native';
import { TouchableOpacity, Alert } from 'react-native';
import { useState, useEffect, useRef } from 'react';

// ─────────────────────────────────────────────────────────────────
// Success Modal Component
// ─────────────────────────────────────────────────────────────────
function SuccessModal({ 
  visible, 
  title, 
  message, 
  icon: Icon,
  iconColor = '#16a34a',
  bgColor = '#f0fdf4',
  onClose 
}: { 
  visible: boolean; 
  title: string; 
  message: string;
  icon?: any;
  iconColor?: string;
  bgColor?: string;
  onClose: () => void;
}) {
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      // Reset animations
      progressAnim.setValue(0);
      
      // Animate in
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
          tension: 50,
          friction: 7,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        // Animate progress bar
        Animated.timing(progressAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: false,
        }),
      ]).start();

      // Auto close after 2 seconds
      const timer = setTimeout(() => {
        handleClose();
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [visible]);

  const handleClose = () => {
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 0.8,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onClose();
    });
  };

  // Interpolate progress value
  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={handleClose}
    >
      <View style={styles.modalOverlay}>
        <Animated.View
          style={[
            styles.modalContent,
            {
              transform: [{ scale: scaleAnim }],
              opacity: opacityAnim,
              backgroundColor: bgColor,
            },
          ]}
        >
          {/* Animated Check Icon with pulse effect */}
          <View style={[styles.iconCircle, { backgroundColor: iconColor }]}>
            {Icon ? (
              <Icon size={32} color="#ffffff" />
            ) : (
              <CheckCircleIcon size={32} color="#ffffff" />
            )}
          </View>

          {/* Title */}
          <Text style={styles.modalTitle}>{title}</Text>
          
          {/* Message */}
          <Text style={styles.modalMessage}>{message}</Text>

          {/* Animated Progress Bar */}
          <View style={styles.progressBarContainer}>
            <Animated.View 
              style={[
                styles.progressBar, 
                { 
                  backgroundColor: iconColor,
                  width: progressWidth,
                }
              ]} 
            />
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

// ─────────────────────────────────────────────────────────────────
// Font Size Selector Component
// ─────────────────────────────────────────────────────────────────
function FontSizeSelector({ onSuccess }: { onSuccess: (title: string, message: string) => void }) {
  const { t } = useLanguage();
  const { fontSize, setFontSize } = useFontSize();
  
  const fontSizes: { size: FontSize; label: string; preview: number }[] = [
    { size: 'small', label: t.fontSizeSmall, preview: 12 },
    { size: 'medium', label: t.fontSizeMedium, preview: 14 },
    { size: 'large', label: t.fontSizeLarge, preview: 16 },
    { size: 'xlarge', label: t.fontSizeXLarge, preview: 18 },
  ];

  const handleFontSizeChange = async (size: FontSize) => {
    await setFontSize(size);
    onSuccess('✓', t.fontSizeChanged);
  };

  return (
    <Card style={{ borderRadius: 20 }}>
      <CardHeader className="pb-2">
        <View className="flex-row items-center gap-2">
          <TypeIcon size={15} color="#16a34a" />
          <CardTitle className="text-sm font-bold text-primary">{t.fontSize}</CardTitle>
        </View>
      </CardHeader>
      <CardContent className="pt-0 gap-2">
        {fontSizes.map((item) => (
          <TouchableOpacity
            key={item.size}
            onPress={() => handleFontSizeChange(item.size)}
            activeOpacity={0.7}
            style={[
              styles.fontSizeOption,
              fontSize === item.size && styles.fontSizeOptionActive,
            ]}
          >
            <View style={styles.fontSizeOptionLeft}>
              <Text
                style={[
                  styles.fontSizePreview,
                  { fontSize: item.preview },
                  fontSize === item.size && styles.fontSizePreviewActive,
                ]}
              >
                Aa
              </Text>
              <Text
                style={[
                  styles.fontSizeLabel,
                  fontSize === item.size && styles.fontSizeLabelActive,
                ]}
              >
                {item.label}
              </Text>
            </View>
            {fontSize === item.size && (
              <CheckCircleIcon size={18} color="#16a34a" />
            )}
          </TouchableOpacity>
        ))}
      </CardContent>
    </Card>
  );
}

// ─────────────────────────────────────────────────────────────────
// Language Selector Component
// ─────────────────────────────────────────────────────────────────
function LanguageSelector({ onSuccess }: { onSuccess: (title: string, message: string) => void }) {
  const { language, t, setLanguage } = useLanguage();
  
  const languages: { code: 'en' | 'tl' | 'bis'; label: string; flag: string }[] = [
    { code: 'en', label: t.english, flag: '🇺🇸' },
    { code: 'tl', label: t.tagalog, flag: '🇵🇭' },
    { code: 'bis', label: t.bisaya, flag: '🇵🇭' },
  ];

  const handleLanguageChange = async (lang: 'en' | 'tl' | 'bis') => {
    await setLanguage(lang);
    onSuccess('✓', t.languageChanged);
  };

  return (
    <Card style={{ borderRadius: 20 }}>
      <CardHeader className="pb-2">
        <View className="flex-row items-center gap-2">
          <GlobeIcon size={15} color="#16a34a" />
          <CardTitle className="text-sm font-bold text-primary">{t.languageSettings}</CardTitle>
        </View>
      </CardHeader>
      <CardContent className="pt-0 gap-2">
        {languages.map((lang) => (
          <TouchableOpacity
            key={lang.code}
            onPress={() => handleLanguageChange(lang.code)}
            activeOpacity={0.7}
            style={[
              styles.languageOption,
              language === lang.code && styles.languageOptionActive,
            ]}
          >
            <View style={styles.languageOptionLeft}>
              <Text style={styles.languageFlag}>{lang.flag}</Text>
              <Text
                style={[
                  styles.languageLabel,
                  language === lang.code && styles.languageLabelActive,
                ]}
              >
                {lang.label}
              </Text>
            </View>
            {language === lang.code && (
              <CheckCircleIcon size={18} color="#16a34a" />
            )}
          </TouchableOpacity>
        ))}
      </CardContent>
    </Card>
  );
}

// ─────────────────────────────────────────────────────────────────
// Styles
// ─────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  languageOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    backgroundColor: '#ffffff',
  },
  languageOptionActive: {
    borderColor: '#16a34a',
    backgroundColor: '#f0fdf4',
  },
  languageOptionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  languageFlag: {
    fontSize: 20,
  },
  languageLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  languageLabelActive: {
    color: '#16a34a',
    fontWeight: '700',
  },
  fontSizeOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    backgroundColor: '#ffffff',
  },
  fontSizeOptionActive: {
    borderColor: '#16a34a',
    backgroundColor: '#f0fdf4',
  },
  fontSizeOptionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  fontSizePreview: {
    fontWeight: '700',
    color: '#374151',
    width: 32,
    textAlign: 'center',
  },
  fontSizePreviewActive: {
    color: '#16a34a',
  },
  fontSizeLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  fontSizeLabelActive: {
    color: '#16a34a',
    fontWeight: '700',
  },
  // Success Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  modalContent: {
    width: '100%',
    padding: 32,
    borderRadius: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1f2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  modalMessage: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },
  progressBarContainer: {
    width: '100%',
    height: 4,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    width: '100%',
    borderRadius: 2,
  },
});

// ─────────────────────────────────────────────────────────────────
// Settings Screen
// ─────────────────────────────────────────────────────────────────
export default function SettingsScreen() {
  const { t } = useLanguage();
  const { open: openSidebar } = useSidebar();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  // Success modal state
  const [successModal, setSuccessModal] = useState<{
    visible: boolean;
    title: string;
    message: string;
    icon?: any;
    iconColor?: string;
    bgColor?: string;
  }>({
    visible: false,
    title: '',
    message: '',
  });

  const showSuccess = (title: string, message: string, icon?: any, iconColor?: string, bgColor?: string) => {
    setSuccessModal({
      visible: true,
      title,
      message,
      icon,
      iconColor,
      bgColor,
    });
  };

  const hideSuccess = () => {
    setSuccessModal(prev => ({ ...prev, visible: false }));
  };

  return (
    <View className="flex-1 bg-background">
      {/* Success Modal */}
      <SuccessModal
        visible={successModal.visible}
        title={successModal.title}
        message={successModal.message}
        icon={successModal.icon}
        iconColor={successModal.iconColor}
        bgColor={successModal.bgColor}
        onClose={hideSuccess}
      />

      {/* Header */}
      <View
        className="bg-primary px-4"
        style={{
          paddingTop: insets.top + 12,
          paddingBottom: 16,
        }}
      >
        <View className="flex-row items-center gap-3 mb-3">
          <TouchableOpacity
            onPress={() => router.back()}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              backgroundColor: 'rgba(255,255,255,0.18)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowLeftIcon size={20} color="#ffffff" />
          </TouchableOpacity>
          <View className="flex-1">
            <Text className="text-white text-lg font-bold">{t.settingsTitle}</Text>
            <Text className="text-white/70 text-xs">{t.settingsSubtitle}</Text>
          </View>
        </View>
      </View>

      {/* Settings Content */}
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-4 gap-4 py-5">
          
          {/* Appearance Section */}
          <View>
            <View className="flex-row items-center gap-2 mb-3">
              <PaletteIcon size={16} color="#16a34a" />
              <Text className="text-base font-bold text-foreground">{t.appearanceSection}</Text>
            </View>
            
            {/* Language Settings */}
            <LanguageSelector onSuccess={(title, message) => showSuccess(title, message, GlobeIcon, '#16a34a', '#f0fdf4')} />
            
            <View className="h-4" />
            
            {/* Font Size Settings */}
            <FontSizeSelector onSuccess={(title, message) => showSuccess(title, message, TypeIcon, '#16a34a', '#f0fdf4')} />
          </View>

          {/* More settings can be added here in the future */}
          {/* 
          <View className="mt-4">
            <Text className="text-base font-bold mb-3 text-foreground">Notifications</Text>
            {/* Notification settings cards *\/}
          </View>
          */}

          <View className="h-8" />
        </View>
      </ScrollView>
    </View>
  );
}
