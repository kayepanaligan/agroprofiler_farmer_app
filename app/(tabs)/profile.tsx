import React, { useState } from 'react';
import { View, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useAuth } from '../../lib/store';
import { useLanguage } from '../../lib/i18n/language-context';
import { useFontSize, FontSize } from '../../lib/theme/font-size-context';
import { useSidebar } from '../../lib/sidebar-context';
import { QRCodeCard } from '../../components/QRCodeCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  LogOutIcon,
  UserIcon,
  MapPinIcon,
  ShieldCheckIcon,
  QrCodeIcon,
  SproutIcon,
  MenuIcon,
  FileCheckIcon,
  AlertTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  XCircleIcon,
  CalendarIcon,
  UserCheckIcon,
  PenLineIcon,
  GlobeIcon,
  ChevronRightIcon,
  TypeIcon,
} from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { InformedConsent } from '../../lib/types';
import { Language } from '../../lib/i18n/translations';

const InfoRow = ({ label, value }: { label: string; value: string }) => (
  <View className="flex-row justify-between items-start py-3">
    <Text variant="muted" className="text-sm flex-shrink-0 mr-4">{label}</Text>
    <Text className="text-sm font-medium text-right flex-1">{value}</Text>
  </View>
);

// ─────────────────────────────────────────────────────────────────
// Font Size Selector Component
// ─────────────────────────────────────────────────────────────────
function FontSizeSelector() {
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
    Alert.alert('✓', t.fontSizeChanged);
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
function LanguageSelector() {
  const { language, t, setLanguage } = useLanguage();
  
  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'en', label: t.english, flag: '🇺🇸' },
    { code: 'tl', label: t.tagalog, flag: '🇵🇭' },
    { code: 'bis', label: t.bisaya, flag: '🇵🇭' },
  ];

  const handleLanguageChange = async (lang: Language) => {
    await setLanguage(lang);
    Alert.alert('✓', t.languageChanged);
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
// Consent Status Config
// ─────────────────────────────────────────────────────────────────
function consentConfig(status?: string, t?: any) {
  if (!t) {
    // Fallback to English if t is not provided
    t = {
      consentGranted: 'Consent Granted',
      consentWithdrawn: 'Consent Withdrawn',
      consentPending: 'Consent Pending',
    };
  }
  
  if (status === 'granted')   return { color: '#16a34a', bg: '#f0fdf4', border: '#bbf7d0', Icon: CheckCircleIcon, label: t.consentGranted };
  if (status === 'withdrawn') return { color: '#dc2626', bg: '#fef2f2', border: '#fecaca', Icon: XCircleIcon,    label: t.consentWithdrawn };
  return                             { color: '#d97706', bg: '#fffbeb', border: '#fef08a', Icon: ClockIcon,       label: t.consentPending };
}

const METHOD_LABELS: Record<string, string> = {
  checkbox:  'Digital Checkbox Confirmation',
  signature: 'Handwritten / Digital Signature',
  document:  'Uploaded Signed Document',
};

// ─────────────────────────────────────────────────────────────────
// ConsentCard Component
// ─────────────────────────────────────────────────────────────────
function ConsentCard({ consent }: { consent?: InformedConsent }) {
  const { t } = useLanguage();
  const conf = consentConfig(consent?.status, t);
  const { Icon } = conf;

  return (
    <Card style={{ borderRadius: 20 }}>
      <CardHeader className="pb-2">
        <View className="flex-row items-center gap-2">
          <FileCheckIcon size={15} color="#16a34a" />
          <CardTitle className="text-sm font-bold text-primary">{t.informedConsent}</CardTitle>
        </View>
      </CardHeader>
      <CardContent className="pt-0 gap-3">

        {/* Status Banner */}
        <View style={[styles.consentStatusBanner, { backgroundColor: conf.bg, borderColor: conf.border }]}>
          <Icon size={16} color={conf.color} />
          <Text style={[styles.consentStatusText, { color: conf.color }]}>{conf.label}</Text>
        </View>

        {/* Warning if not granted */}
        {consent?.status !== 'granted' && (
          <View style={styles.consentWarning}>
            <AlertTriangleIcon size={14} color="#d97706" />
            <Text style={styles.consentWarningText}>
              {t.consentWarning}
            </Text>
          </View>
        )}

        {/* Consent Statement */}
        <View style={styles.consentStatement}>
          <Text style={styles.consentStatementTitle}>{t.consentStatement}</Text>
          <Text style={styles.consentStatementText}>
            {t.consentStatementText}
          </Text>
        </View>

        {/* Consent Details */}
        {consent && (
          <View style={styles.consentDetails}>
            {consent.grantedAt && (
              <View style={styles.consentDetailRow}>
                <CalendarIcon size={13} color="#6b7280" />
                <Text style={styles.consentDetailLabel}>{t.dateConsented}</Text>
                <Text style={styles.consentDetailValue}>
                  {new Date(consent.grantedAt).toLocaleDateString('en-PH', {
                    year: 'numeric', month: 'long', day: 'numeric',
                  })}
                </Text>
              </View>
            )}
            {consent.facilitatedBy && (
              <View style={styles.consentDetailRow}>
                <UserCheckIcon size={13} color="#6b7280" />
                <Text style={styles.consentDetailLabel}>{t.facilitatedBy}</Text>
                <Text style={styles.consentDetailValue}>{consent.facilitatedBy}</Text>
              </View>
            )}
            {consent.method && (
              <View style={styles.consentDetailRow}>
                <PenLineIcon size={13} color="#6b7280" />
                <Text style={styles.consentDetailLabel}>{t.method}</Text>
                <Text style={styles.consentDetailValue}>
                  {METHOD_LABELS[consent.method] ?? consent.method}
                </Text>
              </View>
            )}
            {consent.notes && (
              <View style={[styles.consentDetailRow, { alignItems: 'flex-start' }]}>
                <FileCheckIcon size={13} color="#6b7280" />
                <Text style={styles.consentDetailLabel}>{t.notes}</Text>
                <Text style={[styles.consentDetailValue, { flex: 1 }]}>{consent.notes}</Text>
              </View>
            )}
          </View>
        )}

        {/* Consent Status Chip */}
        <View style={styles.consentStatusChipRow}>
          <View style={[styles.consentStatusChip, { backgroundColor: conf.bg, borderColor: conf.border }]}>
            <Icon size={11} color={conf.color} />
            <Text style={[styles.consentStatusChipText, { color: conf.color }]}>
              {t.status}: {consent?.status ? (consent.status.charAt(0).toUpperCase() + consent.status.slice(1)) : t.notRecorded}
            </Text>
          </View>
          <Text style={styles.consentViewNote}>{t.readOnly}</Text>
        </View>

      </CardContent>
    </Card>
  );
}

// ─────────────────────────────────────────────────────────────────
// Consent Styles
// ─────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  consentStatusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
  },
  consentStatusText: { fontSize: 13, fontWeight: '700' },
  consentWarning: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 7,
    backgroundColor: '#fffbeb',
    borderRadius: 8,
    padding: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#d97706',
  },
  consentWarningText: { color: '#78350f', fontSize: 12, flex: 1 },
  consentStatement: {
    backgroundColor: '#f9fafb',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    gap: 6,
  },
  consentStatementTitle: {
    color: '#374151',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.7,
    marginBottom: 2,
  },
  consentStatementText: { color: '#6b7280', fontSize: 12, lineHeight: 18 },
  consentDetails: {
    backgroundColor: '#f9fafb',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    overflow: 'hidden',
  },
  consentDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  consentDetailLabel: { color: '#9ca3af', fontSize: 11, width: 100 },
  consentDetailValue: { color: '#111827', fontSize: 12, fontWeight: '600' },
  consentStatusChipRow: { gap: 4 },
  consentStatusChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
  },
  consentStatusChipText: { fontSize: 11, fontWeight: '700' },
  consentViewNote: { color: '#9ca3af', fontSize: 10 },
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
});

export default function ProfileScreen() {
  const { farmer, logout } = useAuth();
  const { t } = useLanguage();
  const { open: openSidebar } = useSidebar();
  const insets = useSafeAreaInsets();

  if (!farmer) return null;

  const initials = `${farmer.firstName.charAt(0)}${farmer.lastName.charAt(0)}`;

  return (
    <View className="flex-1 bg-background">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>

        {/* Green hero with avatar */}
        <View
          className="bg-primary items-center px-5"
          style={{
            paddingTop: insets.top + 20,
            paddingBottom: 56,
            borderBottomLeftRadius: 36,
            borderBottomRightRadius: 36,
          }}
        >
          {/* Decorative blobs */}
          <View style={{ position: 'absolute', top: 0, right: 0, width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(255,255,255,0.07)' }} />
          <View style={{ position: 'absolute', bottom: 0, left: -20, width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.05)' }} />

          {/* Top row: hamburger */}
          <View className="flex-row items-center gap-3 mb-6 self-start">
            <TouchableOpacity
              onPress={openSidebar}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              style={{
                width: 36, height: 36, borderRadius: 10,
                backgroundColor: 'rgba(255,255,255,0.18)',
                alignItems: 'center', justifyContent: 'center',
              }}
            >
              <MenuIcon size={20} color="#ffffff" />
            </TouchableOpacity>
            <Text className="text-white/80 text-sm font-semibold">{t.myProfileTitle}</Text>
          </View>

          {/* Avatar */}
          <Avatar
            className="w-24 h-24"
            alt={`${farmer.firstName} ${farmer.lastName}`}
            style={{ borderWidth: 3, borderColor: 'rgba(255,255,255,0.4)' }}
          >
            <AvatarFallback className="bg-white/25">
              <Text className="text-white text-3xl font-extrabold">{initials}</Text>
            </AvatarFallback>
          </Avatar>

          <Text className="text-white text-2xl font-bold mt-4">
            {farmer.firstName} {farmer.lastName}
          </Text>

          {/* LFID chip */}
          <View
            className="mt-2 flex-row items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}
          >
            <QrCodeIcon size={12} color="#fff" />
            <Text className="text-white text-xs font-semibold">{farmer.lfid}</Text>
          </View>

          {farmer.rsbsaNumber && (
            <View className="mt-2 flex-row items-center gap-1.5">
              <ShieldCheckIcon size={13} color="rgba(255,255,255,0.75)" />
              <Text className="text-white/75 text-xs">RSBSA: {farmer.rsbsaNumber}</Text>
            </View>
          )}
        </View>

        <View className="px-4 gap-4 pt-5 pb-8">

          {/* Language Settings */}
          <LanguageSelector />

          {/* Font Size Settings */}
          <FontSizeSelector />

          {/* Identity QR Card */}
          <Card style={{ borderRadius: 20 }}>
            <CardHeader className="pb-2">
              <View className="flex-row items-center gap-2">
                <QrCodeIcon size={15} color="#16a34a" />
                <CardTitle className="text-sm font-bold text-primary">{t.identityQRCode}</CardTitle>
              </View>
            </CardHeader>
            <CardContent className="pt-0">
              <QRCodeCard
                value={farmer.lfid}
                label={farmer.lfid}
                sublabel={`${farmer.firstName} ${farmer.lastName}`}
                size={160}
                showActions={true}
              />
            </CardContent>
          </Card>

          {/* Personal Information */}
          <Card style={{ borderRadius: 20 }}>
            <CardHeader className="pb-2">
              <View className="flex-row items-center gap-2">
                <UserIcon size={15} color="#16a34a" />
                <CardTitle className="text-sm font-bold text-primary">{t.personalInformation}</CardTitle>
              </View>
            </CardHeader>
            <CardContent className="pt-0 gap-0">
              <InfoRow label={t.firstName}    value={farmer.firstName} />
              <Separator />
              <InfoRow label={t.lastName}     value={farmer.lastName} />
              <Separator />
              <InfoRow label={t.mobileNumber} value={farmer.mobileNumber} />
              {farmer.registrationDate && (
                <>
                  <Separator />
                  <InfoRow label={t.registered} value={farmer.registrationDate} />
                </>
              )}
            </CardContent>
          </Card>

          {/* Location */}
          <Card style={{ borderRadius: 20 }}>
            <CardHeader className="pb-2">
              <View className="flex-row items-center gap-2">
                <MapPinIcon size={15} color="#16a34a" />
                <CardTitle className="text-sm font-bold text-primary">{t.location}</CardTitle>
              </View>
            </CardHeader>
            <CardContent className="pt-0 gap-0">
              <InfoRow label={t.barangay}    value={farmer.barangay} />
              <Separator />
              <InfoRow label={t.municipality} value={farmer.municipality} />
              <Separator />
              <InfoRow label={t.province}    value={farmer.province} />
            </CardContent>
          </Card>

          {/* Eligibility Attributes */}
          {Object.keys(farmer.eligibilityAttributes).length > 0 && (
            <Card style={{ borderRadius: 20 }}>
              <CardHeader className="pb-2">
                <View className="flex-row items-center gap-2">
                  <ShieldCheckIcon size={15} color="#16a34a" />
                  <CardTitle className="text-sm font-bold text-primary">{t.eligibilityAttributes}</CardTitle>
                </View>
              </CardHeader>
              <CardContent className="pt-0 gap-0">
                {Object.entries(farmer.eligibilityAttributes).map(([key, val], i, arr) => (
                  <View key={key}>
                    <InfoRow label={key} value={String(val)} />
                    {i < arr.length - 1 && <Separator />}
                  </View>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Informed Consent */}
          <ConsentCard consent={farmer.consent} />

          {/* Logout */}
          <Button
            variant="destructive"
            onPress={logout}
            className="h-14 rounded-2xl gap-2 mt-2"
          >
            <LogOutIcon size={18} color="#ffffff" />
            <Text className="text-base font-semibold">{t.logout}</Text>
          </Button>
        </View>
      </ScrollView>
    </View>
  );
}
