import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Animated,
  Dimensions,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSidebar } from '../lib/sidebar-context';
import { useAuth } from '../lib/store';
import { useLanguage } from '../lib/i18n/language-context';
import {
  HomeIcon,
  SproutIcon,
  PackageIcon,
  FileTextIcon,
  UserIcon,
  LogOutIcon,
  ChevronRightIcon,
  QrCodeIcon,
  MapPinIcon,
  XIcon,
  ShieldCheckIcon,
  MessageCircleIcon,
  SettingsIcon,
  BellIcon,
  BookOpenIcon,
} from 'lucide-react-native';

const DRAWER_WIDTH = 300;

const NAV_SECTIONS = [
  {
    title: 'Navigation',
    items: [
      { label: 'Home',           icon: HomeIcon,      route: '/(tabs)/'           },
      { label: 'My Farms',       icon: SproutIcon,    route: '/(tabs)/farms'      },
      { label: 'My Allocations', icon: PackageIcon,   route: '/(tabs)/allocations' },
      { label: 'Crop Reports',   icon: FileTextIcon,  route: '/(tabs)/reports'    },
    ],
  },
  {
    title: 'Account',
    items: [
      { label: 'My Profile', icon: UserIcon, route: '/(tabs)/profile' },
    ],
  },
];

export function Sidebar() {
  const { isOpen, close } = useSidebar();
  const { farmer, logout } = useAuth();
  const { t } = useLanguage();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const translateX = useRef(new Animated.Value(-DRAWER_WIDTH)).current;
  const backdropOpacity = useRef(new Animated.Value(0)).current;

  const NAV_SECTIONS = [
    {
      title: t.navigation || 'Navigation',
      items: [
        { label: t.home,           icon: HomeIcon,      route: '/(tabs)/'           },
        { label: t.myFarms,       icon: SproutIcon,    route: '/(tabs)/farms'      },
        { label: t.myAllocationsTitle, icon: PackageIcon,   route: '/(tabs)/allocations' },
        { label: t.myReportsTitle,   icon: FileTextIcon,  route: '/(tabs)/reports'    },
      ],
    },
    {
      title: t.chatbot || 'Assistant',
      items: [
        { label: t.chatbotTitle, icon: MessageCircleIcon, route: '/(tabs)/chatbot' },
      ],
    },
    {
      title: t.account || 'Account',
      items: [
        { label: t.myProfileTitle, icon: UserIcon, route: '/(tabs)/profile' },
        { label: t.notificationsTitle, icon: BellIcon, route: '/(tabs)/notifications' },
        { label: t.settingsTitle, icon: SettingsIcon, route: '/(tabs)/settings' },
        { label: t.aboutTitle, icon: BookOpenIcon, route: '/(tabs)/about' },
      ],
    },
  ];

  useEffect(() => {
    Animated.parallel([
      Animated.timing(translateX, {
        toValue: isOpen ? 0 : -DRAWER_WIDTH,
        duration: 260,
        useNativeDriver: true,
      }),
      Animated.timing(backdropOpacity, {
        toValue: isOpen ? 1 : 0,
        duration: 260,
        useNativeDriver: true,
      }),
    ]).start();
  }, [isOpen]);

  const navigate = (route: string) => {
    close();
    setTimeout(() => router.push(route as any), 60);
  };

  if (!farmer) return null;

  const initials = `${farmer.firstName.charAt(0)}${farmer.lastName.charAt(0)}`;

  return (
    <>
      {/* ── Backdrop ── */}
      <Animated.View
        pointerEvents={isOpen ? 'auto' : 'none'}
        style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.48)',
          opacity: backdropOpacity,
          zIndex: 200,
        }}
      >
        <TouchableWithoutFeedback onPress={close}>
          <View style={{ flex: 1 }} />
        </TouchableWithoutFeedback>
      </Animated.View>

      {/* ── Drawer Panel ── */}
      <Animated.View
        style={{
          position: 'absolute',
          top: 0, left: 0, bottom: 0,
          width: DRAWER_WIDTH,
          backgroundColor: '#ffffff',
          transform: [{ translateX }],
          zIndex: 201,
          shadowColor: '#000',
          shadowOffset: { width: 6, height: 0 },
          shadowOpacity: 0.18,
          shadowRadius: 16,
          elevation: 20,
        }}
      >
        <ScrollView showsVerticalScrollIndicator={false} bounces={false}>

          {/* ── Farmer Hero Header ── */}
          <TouchableOpacity
            onPress={() => navigate('/(tabs)/profile')}
            activeOpacity={0.88}
            style={{
              backgroundColor: '#16a34a',
              paddingTop: insets.top + 20,
              paddingBottom: 28,
              paddingHorizontal: 20,
            }}
          >
            {/* Decorative blob */}
            <View style={{
              position: 'absolute', top: 0, right: 0,
              width: 120, height: 120, borderRadius: 60,
              backgroundColor: 'rgba(255,255,255,0.07)',
            }} />

            {/* Close button */}
            <TouchableOpacity
              onPress={close}
              style={{
                position: 'absolute', top: insets.top + 12, right: 14,
                width: 32, height: 32, borderRadius: 16,
                backgroundColor: 'rgba(255,255,255,0.2)',
                alignItems: 'center', justifyContent: 'center',
              }}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <XIcon size={16} color="#fff" />
            </TouchableOpacity>

            {/* Avatar */}
            <View style={{
              width: 68, height: 68, borderRadius: 34,
              backgroundColor: 'rgba(255,255,255,0.22)',
              alignItems: 'center', justifyContent: 'center',
              borderWidth: 2.5, borderColor: 'rgba(255,255,255,0.4)',
              marginBottom: 14,
            }}>
              <Text style={{ color: '#fff', fontSize: 26, fontWeight: '800' }}>{initials}</Text>
            </View>

            <Text style={{ color: '#fff', fontSize: 18, fontWeight: '700', lineHeight: 22 }}>
              {farmer.firstName} {farmer.lastName}
            </Text>

            {/* LFID row */}
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 5 }}>
              <QrCodeIcon size={12} color="rgba(255,255,255,0.7)" />
              <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, fontWeight: '500' }}>
                {farmer.lfid}
              </Text>
            </View>

            {/* Location row */}
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 3 }}>
              <MapPinIcon size={11} color="rgba(255,255,255,0.55)" />
              <Text style={{ color: 'rgba(255,255,255,0.55)', fontSize: 11 }}>
                {farmer.barangay}, {farmer.municipality}
              </Text>
            </View>

            {/* RSBSA */}
            {farmer.rsbsaNumber && (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 3 }}>
                <ShieldCheckIcon size={11} color="rgba(255,255,255,0.5)" />
                <Text style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>
                  RSBSA: {farmer.rsbsaNumber}
                </Text>
              </View>
            )}

            <Text style={{ color: 'rgba(255,255,255,0.4)', fontSize: 10, marginTop: 10 }}>
              Tap to view full profile →
            </Text>
          </TouchableOpacity>

          {/* ── Navigation Sections ── */}
          {NAV_SECTIONS.map((section, si) => (
            <View key={si}>
              {/* Section label */}
              <View style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 6 }}>
                <Text style={{
                  fontSize: 10, fontWeight: '700', letterSpacing: 0.8,
                  color: '#9ca3af', textTransform: 'uppercase',
                }}>
                  {section.title}
                </Text>
              </View>

              {/* Items */}
              {section.items.map((item) => {
                const IconComp = item.icon;
                return (
                  <TouchableOpacity
                    key={item.route}
                    onPress={() => navigate(item.route)}
                    activeOpacity={0.7}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      paddingVertical: 12,
                      paddingHorizontal: 20,
                      gap: 14,
                    }}
                  >
                    <View style={{
                      width: 40, height: 40, borderRadius: 12,
                      backgroundColor: '#f0fdf4',
                      alignItems: 'center', justifyContent: 'center',
                    }}>
                      <IconComp size={19} color="#16a34a" />
                    </View>
                    <Text style={{
                      fontSize: 15, fontWeight: '500', color: '#111827', flex: 1,
                    }}>
                      {item.label}
                    </Text>
                    <ChevronRightIcon size={15} color="#d1d5db" />
                  </TouchableOpacity>
                );
              })}

              {/* Section divider (between sections) */}
              {si < NAV_SECTIONS.length - 1 && (
                <View style={{ height: 1, backgroundColor: '#f3f4f6', marginHorizontal: 20, marginTop: 8 }} />
              )}
            </View>
          ))}

          {/* ── Logout ── */}
          <View style={{ height: 1, backgroundColor: '#f3f4f6', marginHorizontal: 20, marginVertical: 8 }} />
          <TouchableOpacity
            onPress={() => { close(); logout(); }}
            activeOpacity={0.7}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingVertical: 12,
              paddingHorizontal: 20,
              gap: 14,
              marginBottom: Math.max(insets.bottom, 24),
            }}
          >
            <View style={{
              width: 40, height: 40, borderRadius: 12,
              backgroundColor: '#fef2f2',
              alignItems: 'center', justifyContent: 'center',
            }}>
              <LogOutIcon size={19} color="#dc2626" />
            </View>
            <Text style={{ fontSize: 15, fontWeight: '600', color: '#dc2626', flex: 1 }}>
              Logout
            </Text>
          </TouchableOpacity>

        </ScrollView>
      </Animated.View>
    </>
  );
}
