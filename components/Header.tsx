import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MenuIcon, SproutIcon } from 'lucide-react-native';
import { useSidebar } from '../lib/sidebar-context';
import { Text } from '@/components/ui/text';

interface HeaderProps {
  title?: string;
}

export function Header({ title = 'AgroProfiler' }: HeaderProps) {
  const { open } = useSidebar();
  const insets = useSafeAreaInsets();

  return (
    <View
      className="bg-primary flex-row items-center px-4 gap-3"
      style={{ paddingTop: insets.top + 12, paddingBottom: 14 }}
    >
      {/* Hamburger */}
      <TouchableOpacity
        onPress={open}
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
        <MenuIcon size={20} color="#ffffff" />
      </TouchableOpacity>

      {/* Title with logo */}
      <View className="flex-row items-center gap-2 flex-1">
        <View className="w-7 h-7 rounded-lg bg-white/20 items-center justify-center">
          <SproutIcon size={15} color="#ffffff" />
        </View>
        <Text className="text-white text-lg font-bold">{title}</Text>
      </View>
    </View>
  );
}
