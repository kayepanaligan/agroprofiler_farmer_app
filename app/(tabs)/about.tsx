import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColorScheme } from 'nativewind';
import { useRouter } from 'expo-router';
import { useLanguage } from '../../lib/i18n/language-context';
import {
  SproutIcon,
  EyeIcon,
  TargetIcon,
  FlagIcon,
  InfoIcon,
  ArrowLeftIcon,
} from 'lucide-react-native';

export default function AboutScreen() {
  const insets = useSafeAreaInsets();
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { t } = useLanguage();
  const router = useRouter();

  return (
    <View className="flex-1" style={{ backgroundColor: isDark ? '#0f172a' : '#f8fafc' }}>
      {/* Custom Header with Back Button */}
      <View
        className="bg-primary flex-row items-center px-4 gap-3"
        style={{ paddingTop: insets.top + 12, paddingBottom: 14 }}
      >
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
        <Text className="text-white text-lg font-bold flex-1">{t.aboutTitle}</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
        {/* Hero Section */}
        <View
          className="px-6 pt-8 pb-10"
          style={{
            backgroundColor: '#16a34a',
            borderBottomLeftRadius: 32,
            borderBottomRightRadius: 32,
          }}
        >
          <View className="items-center">
            <View
              className="w-20 h-20 rounded-2xl items-center justify-center mb-4"
              style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}
            >
              <SproutIcon size={40} color="#ffffff" />
            </View>
            <Text className="text-2xl font-bold text-white mb-2">{t.aboutTitle}</Text>
            <Text className="text-base text-white/80 text-center">{t.aboutSubtitle}</Text>
          </View>
        </View>

        {/* About Description */}
        <View className="px-6 py-6">
          <View className="flex-row items-center gap-3 mb-4">
            <View
              className="w-10 h-10 rounded-xl items-center justify-center"
              style={{ backgroundColor: '#f0fdf4' }}
            >
              <InfoIcon size={20} color="#16a34a" />
            </View>
            <Text className="text-xl font-bold text-foreground">About</Text>
          </View>
          <View
            className="p-5 rounded-2xl"
            style={{
              backgroundColor: isDark ? '#1e293b' : '#ffffff',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.05,
              shadowRadius: 8,
              elevation: 2,
            }}
          >
            <Text className="text-base text-foreground leading-6">
              {t.aboutDescription}
            </Text>
          </View>
        </View>

        {/* Vision */}
        <View className="px-6 py-4">
          <View className="flex-row items-center gap-3 mb-4">
            <View
              className="w-10 h-10 rounded-xl items-center justify-center"
              style={{ backgroundColor: '#fef3c7' }}
            >
              <EyeIcon size={20} color="#f59e0b" />
            </View>
            <Text className="text-xl font-bold text-foreground">{t.visionTitle}</Text>
          </View>
          <View
            className="p-5 rounded-2xl border-l-4"
            style={{
              backgroundColor: isDark ? '#1e293b' : '#ffffff',
              borderLeftColor: '#f59e0b',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.05,
              shadowRadius: 8,
              elevation: 2,
            }}
          >
            <Text className="text-base text-foreground leading-6 italic">
              {t.visionText}
            </Text>
          </View>
        </View>

        {/* Mission */}
        <View className="px-6 py-4">
          <View className="flex-row items-center gap-3 mb-4">
            <View
              className="w-10 h-10 rounded-xl items-center justify-center"
              style={{ backgroundColor: '#dbeafe' }}
            >
              <FlagIcon size={20} color="#3b82f6" />
            </View>
            <Text className="text-xl font-bold text-foreground">{t.missionTitle}</Text>
          </View>
          <View
            className="p-5 rounded-2xl border-l-4"
            style={{
              backgroundColor: isDark ? '#1e293b' : '#ffffff',
              borderLeftColor: '#3b82f6',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.05,
              shadowRadius: 8,
              elevation: 2,
            }}
          >
            <Text className="text-base text-foreground leading-6 italic">
              {t.missionText}
            </Text>
          </View>
        </View>

        {/* Goals */}
        <View className="px-6 py-4">
          <View className="flex-row items-center gap-3 mb-4">
            <View
              className="w-10 h-10 rounded-xl items-center justify-center"
              style={{ backgroundColor: '#dcfce7' }}
            >
              <TargetIcon size={20} color="#16a34a" />
            </View>
            <Text className="text-xl font-bold text-foreground">{t.goalsTitle}</Text>
          </View>
          <View
            className="p-5 rounded-2xl"
            style={{
              backgroundColor: isDark ? '#1e293b' : '#ffffff',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.05,
              shadowRadius: 8,
              elevation: 2,
            }}
          >
            <View className="gap-4">
              <View className="flex-row items-start gap-3">
                <View
                  className="w-7 h-7 rounded-lg items-center justify-center"
                  style={{ backgroundColor: '#16a34a' }}
                >
                  <Text className="text-sm font-bold text-white">1</Text>
                </View>
                <Text className="text-base text-foreground flex-1 leading-5">{t.goal1}</Text>
              </View>
              <View className="flex-row items-start gap-3">
                <View
                  className="w-7 h-7 rounded-lg items-center justify-center"
                  style={{ backgroundColor: '#16a34a' }}
                >
                  <Text className="text-sm font-bold text-white">2</Text>
                </View>
                <Text className="text-base text-foreground flex-1 leading-5">{t.goal2}</Text>
              </View>
              <View className="flex-row items-start gap-3">
                <View
                  className="w-7 h-7 rounded-lg items-center justify-center"
                  style={{ backgroundColor: '#16a34a' }}
                >
                  <Text className="text-sm font-bold text-white">3</Text>
                </View>
                <Text className="text-base text-foreground flex-1 leading-5">{t.goal3}</Text>
              </View>
              <View className="flex-row items-start gap-3">
                <View
                  className="w-7 h-7 rounded-lg items-center justify-center"
                  style={{ backgroundColor: '#16a34a' }}
                >
                  <Text className="text-sm font-bold text-white">4</Text>
                </View>
                <Text className="text-base text-foreground flex-1 leading-5">{t.goal4}</Text>
              </View>
              <View className="flex-row items-start gap-3">
                <View
                  className="w-7 h-7 rounded-lg items-center justify-center"
                  style={{ backgroundColor: '#16a34a' }}
                >
                  <Text className="text-sm font-bold text-white">5</Text>
                </View>
                <Text className="text-base text-foreground flex-1 leading-5">{t.goal5}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Footer */}
        <View className="px-6 py-8 items-center">
          <View className="w-16 h-1 bg-muted rounded-full mb-4" />
          <Text className="text-sm text-muted-foreground text-center mb-2">
            {t.developedBy}
          </Text>
          <Text className="text-xs text-muted-foreground">
            {t.version}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
