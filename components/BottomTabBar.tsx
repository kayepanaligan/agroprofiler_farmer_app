import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { HomeIcon, SproutIcon, PackageIcon, UserIcon } from 'lucide-react-native';
import { useLanguage } from '../lib/i18n/language-context';

const ACTIVE_COLOR   = '#16A34A';
const INACTIVE_COLOR = '#6B7280';

export function BottomTabBar({ state, navigation }: any) {
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const bottomPad = Math.max(insets.bottom, 6);

  const TABS = [
    { name: 'index',       label: t.home,        Icon: HomeIcon    },
    { name: 'farms',       label: t.farms,       Icon: SproutIcon  },
    { name: 'allocations', label: t.allocations, Icon: PackageIcon },
    { name: 'profile',     label: t.profile,     Icon: UserIcon    },
  ] as const;

  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
        paddingTop: 6,
        paddingBottom: bottomPad,
        minHeight: 56 + bottomPad,
      }}
    >
      {TABS.map((tab) => {
        const routeIdx = state.routes.findIndex((r: any) => r.name === tab.name);
        if (routeIdx === -1) return null;

        const isActive = state.index === routeIdx;
        const color    = isActive ? ACTIVE_COLOR : INACTIVE_COLOR;
        const IconComp = tab.Icon;

        return (
          <TouchableOpacity
            key={tab.name}
            onPress={() => {
              const event = navigation.emit({
                type: 'tabPress',
                target: state.routes[routeIdx].key,
                canPreventDefault: true,
              });
              if (!isActive && !event.defaultPrevented) {
                navigation.navigate(state.routes[routeIdx].name);
              }
            }}
            activeOpacity={0.7}
            style={{
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: 44,
              paddingTop: 4,
              paddingBottom: 2,
              gap: 4,
            }}
          >
            {/* Active top-bar indicator */}
            <View style={{
              position: 'absolute',
              top: 0,
              width: isActive ? 32 : 0,
              height: 2.5,
              borderRadius: 2,
              backgroundColor: ACTIVE_COLOR,
            }} />

            {/* Icon inside pill when active */}
            <View style={{
              width: 44,
              height: 30,
              borderRadius: 15,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: isActive ? '#f0fdf4' : 'transparent',
            }}>
              <IconComp
                size={22}
                color={color}
                strokeWidth={isActive ? 2.5 : 1.8}
              />
            </View>

            <Text style={{
              fontSize: 10,
              fontWeight: isActive ? '700' : '500',
              color,
              lineHeight: 13,
              letterSpacing: 0.1,
            }}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
