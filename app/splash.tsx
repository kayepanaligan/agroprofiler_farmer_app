import React, { useEffect, useRef, useState } from 'react';
import { View, Animated, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLanguage } from '../lib/i18n/language-context';
import { SproutIcon, LeafIcon } from 'lucide-react-native';
import { Text } from '@/components/ui/text';

const { width, height } = Dimensions.get('window');

export default function SplashScreen({ onFinish }: { onFinish: () => void }) {
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  
  // Animation values
  const logoScale = useRef(new Animated.Value(0.5)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;
  const loaderOpacity = useRef(new Animated.Value(0)).current;
  const leafOpacity = useRef(new Animated.Value(0)).current;
  
  const [showLoader, setShowLoader] = useState(false);

  useEffect(() => {
    // Initial logo animation
    Animated.parallel([
      Animated.spring(logoScale, {
        toValue: 1,
        useNativeDriver: true,
        tension: 50,
        friction: 7,
        delay: 200,
      }),
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
        delay: 200,
      }),
    ]).start();

    // Title fade in
    Animated.timing(titleOpacity, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
      delay: 600,
    }).start();

    // Tagline fade in
    Animated.timing(taglineOpacity, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
      delay: 900,
    }).start();

    // Leaves fade in
    Animated.timing(leafOpacity, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
      delay: 1100,
    }).start();

    // Show loader
    setTimeout(() => {
      setShowLoader(true);
      Animated.timing(loaderOpacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }).start();
    }, 1400);

    // Finish after 4 seconds
    const timer = setTimeout(() => {
      onFinish();
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View
      className="flex-1 items-center justify-center"
      style={{
        backgroundColor: '#16a34a',
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
      }}
    >
      {/* Decorative background circles */}
      <View
        style={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 300,
          height: 300,
          borderRadius: 150,
          backgroundColor: 'rgba(255, 255, 255, 0.05)',
        }}
      />
      <View
        style={{
          position: 'absolute',
          bottom: -50,
          left: -80,
          width: 250,
          height: 250,
          borderRadius: 125,
          backgroundColor: 'rgba(255, 255, 255, 0.03)',
        }}
      />
      <View
        style={{
          position: 'absolute',
          top: height * 0.3,
          left: -60,
          width: 150,
          height: 150,
          borderRadius: 75,
          backgroundColor: 'rgba(255, 255, 255, 0.04)',
        }}
      />

      {/* Floating leaves */}
      <Animated.View
        style={{
          position: 'absolute',
          top: height * 0.15,
          left: width * 0.15,
          opacity: leafOpacity,
        }}
      >
        <LeafIcon size={24} color="rgba(255, 255, 255, 0.2)" />
      </Animated.View>
      <Animated.View
        style={{
          position: 'absolute',
          top: height * 0.25,
          right: width * 0.12,
          opacity: leafOpacity,
        }}
      >
        <LeafIcon size={20} color="rgba(255, 255, 255, 0.15)" />
      </Animated.View>
      <Animated.View
        style={{
          position: 'absolute',
          bottom: height * 0.2,
          left: width * 0.2,
          opacity: leafOpacity,
        }}
      >
        <LeafIcon size={28} color="rgba(255, 255, 255, 0.18)" />
      </Animated.View>
      <Animated.View
        style={{
          position: 'absolute',
          bottom: height * 0.28,
          right: width * 0.18,
          opacity: leafOpacity,
        }}
      >
        <LeafIcon size={22} color="rgba(255, 255, 255, 0.16)" />
      </Animated.View>

      {/* Main content */}
      <View className="items-center" style={{ zIndex: 10 }}>
        {/* Logo */}
        <Animated.View
          style={{
            transform: [{ scale: logoScale }],
            opacity: logoOpacity,
          }}
        >
          <View
            className="w-28 h-28 rounded-3xl items-center justify-center mb-6"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              borderWidth: 2,
              borderColor: 'rgba(255, 255, 255, 0.3)',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 8 },
              shadowOpacity: 0.2,
              shadowRadius: 16,
              elevation: 8,
            }}
          >
            <SproutIcon size={56} color="#ffffff" />
          </View>
        </Animated.View>

        {/* Title */}
        <Animated.View style={{ opacity: titleOpacity }}>
          <Text
            className="text-5xl font-bold text-white mb-3 tracking-tight"
            style={{
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.2,
              shadowRadius: 4,
              elevation: 3,
            }}
          >
            AgroProfiler
          </Text>
        </Animated.View>

        {/* Tagline */}
        <Animated.View style={{ opacity: taglineOpacity }}>
          <Text className="text-white/80 text-base text-center mb-12">
            {t.splashTagline}
          </Text>
        </Animated.View>

        {/* Loading indicator */}
        {showLoader && (
          <Animated.View style={{ opacity: loaderOpacity }} className="items-center">
            <View className="flex-row gap-2 mb-3">
              <View
                className="w-2.5 h-2.5 rounded-full bg-white/60"
                style={{
                  shadowColor: '#fff',
                  shadowOffset: { width: 0, height: 0 },
                  shadowOpacity: 0.5,
                  shadowRadius: 4,
                }}
              />
              <View
                className="w-2.5 h-2.5 rounded-full bg-white/80"
                style={{
                  shadowColor: '#fff',
                  shadowOffset: { width: 0, height: 0 },
                  shadowOpacity: 0.5,
                  shadowRadius: 4,
                }}
              />
              <View
                className="w-2.5 h-2.5 rounded-full bg-white"
                style={{
                  shadowColor: '#fff',
                  shadowOffset: { width: 0, height: 0 },
                  shadowOpacity: 0.5,
                  shadowRadius: 4,
                }}
              />
            </View>
            <Text className="text-white/70 text-sm">{t.splashLoading}</Text>
          </Animated.View>
        )}
      </View>

      {/* Version */}
      <View className="absolute bottom-8 items-center">
        <Text className="text-white/50 text-xs">{t.splashVersion} — Department of Agriculture</Text>
      </View>
    </View>
  );
}
