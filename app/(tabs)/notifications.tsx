import React, { useState } from 'react';
import { View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLanguage } from '../../lib/i18n/language-context';
import { useRouter } from 'expo-router';
import { Card, CardContent } from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import {
  ArrowLeftIcon,
  BellIcon,
  CheckCircleIcon,
  SproutIcon,
  PackageIcon,
  FileTextIcon,
  AlertTriangleIcon,
  InfoIcon,
} from 'lucide-react-native';

// Mock notification data
interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'allocation' | 'report';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  icon: any;
}

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    type: 'success',
    title: 'Registration Complete',
    message: 'Your farmer profile has been successfully registered in AgroProfiler.',
    timestamp: new Date(Date.now() - 5 * 60000), // 5 minutes ago
    read: false,
    icon: CheckCircleIcon,
  },
  {
    id: '2',
    type: 'allocation',
    title: 'New Allocation Assigned',
    message: 'You have received a new rice seed allocation for your farm parcel.',
    timestamp: new Date(Date.now() - 2 * 3600000), // 2 hours ago
    read: false,
    icon: PackageIcon,
  },
  {
    id: '3',
    type: 'info',
    title: 'Farm Profile Updated',
    message: 'Your farm information has been updated successfully.',
    timestamp: new Date(Date.now() - 24 * 3600000), // 1 day ago
    read: true,
    icon: SproutIcon,
  },
  {
    id: '4',
    type: 'warning',
    title: 'Report Submission Due',
    message: 'Please submit your crop report before the deadline.',
    timestamp: new Date(Date.now() - 3 * 24 * 3600000), // 3 days ago
    read: true,
    icon: AlertTriangleIcon,
  },
  {
    id: '5',
    type: 'report',
    title: 'Report Approved',
    message: 'Your crop report for Q4 2024 has been reviewed and approved.',
    timestamp: new Date(Date.now() - 5 * 24 * 3600000), // 5 days ago
    read: true,
    icon: FileTextIcon,
  },
];

function getTimeAgo(date: Date, t: any): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return t.justNow;
  if (diffMins < 60) return `${diffMins} ${t.minutesAgo}`;
  if (diffHours < 24) return `${diffHours} ${t.hoursAgo}`;
  return `${diffDays} ${t.daysAgo}`;
}

function getNotificationColor(type: string): string {
  switch (type) {
    case 'success':
      return '#16a34a';
    case 'warning':
      return '#d97706';
    case 'allocation':
      return '#2563eb';
    case 'report':
      return '#7c3aed';
    default:
      return '#6b7280';
  }
}

function getNotificationBg(type: string): string {
  switch (type) {
    case 'success':
      return '#f0fdf4';
    case 'warning':
      return '#fffbeb';
    case 'allocation':
      return '#eff6ff';
    case 'report':
      return '#f5f3ff';
    default:
      return '#f9fafb';
  }
}

export default function NotificationsScreen() {
  const { t } = useLanguage();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <View className="flex-1 bg-background">
      {/* Header */}
      <View
        className="bg-primary px-4"
        style={{
          paddingTop: insets.top + 12,
          paddingBottom: 16,
        }}
      >
        <View className="flex-row items-center gap-3 mb-2">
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
            <Text className="text-white text-lg font-bold">{t.notificationsTitle}</Text>
            {unreadCount > 0 && (
              <Text className="text-white/70 text-xs">
                {unreadCount} unread
              </Text>
            )}
          </View>
          {unreadCount > 0 && (
            <TouchableOpacity
              onPress={markAllAsRead}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              style={{
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 8,
                backgroundColor: 'rgba(255,255,255,0.18)',
              }}
            >
              <Text className="text-white text-xs font-semibold">{t.markAllAsRead}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Notifications List */}
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {notifications.length === 0 ? (
          <View className="items-center justify-center py-20 px-8">
            <View
              className="w-20 h-20 rounded-full items-center justify-center mb-4"
              style={{ backgroundColor: '#f3f4f6' }}
            >
              <BellIcon size={32} color="#9ca3af" />
            </View>
            <Text className="text-lg font-bold text-foreground mb-2">
              {t.notificationsEmpty}
            </Text>
            <Text className="text-sm text-muted-foreground text-center">
              {t.notificationsEmptySubtitle}
            </Text>
          </View>
        ) : (
          <View className="px-4 py-4 gap-2">
            {notifications.map((notification) => (
              <TouchableOpacity
                key={notification.id}
                onPress={() => markAsRead(notification.id)}
                activeOpacity={0.7}
                style={[
                  styles.notificationCard,
                  !notification.read && styles.notificationCardUnread,
                ]}
              >
                <View className="flex-row items-start gap-3 px-4 py-3" style={{ borderRadius: 20, backgroundColor: '#ffffff', borderWidth: 1, borderColor: notification.read ? '#e5e7eb' : '#16a34a' }}>
                  {/* Icon */}
                  <View
                    className="w-9 h-9 rounded-xl items-center justify-center flex-shrink-0"
                    style={{
                      backgroundColor: getNotificationBg(notification.type),
                      marginTop: 1,
                    }}
                  >
                    <notification.icon
                      size={18}
                      color={getNotificationColor(notification.type)}
                    />
                  </View>

                  {/* Content */}
                  <View style={{ flex: 1, paddingRight: 4 }}>
                    <View className="flex-row items-start justify-between gap-2 mb-0.5">
                      <Text
                        className="text-sm font-semibold flex-1"
                        numberOfLines={1}
                        style={{
                          color: notification.read ? '#6b7280' : '#1f2937',
                        }}
                      >
                        {notification.title}
                      </Text>
                      {!notification.read && (
                        <View
                          className="w-2 h-2 rounded-full flex-shrink-0"
                          style={{ backgroundColor: '#16a34a', marginTop: 6 }}
                        />
                      )}
                    </View>
                    <Text className="text-xs text-muted-foreground mb-1.5" numberOfLines={2} style={{ lineHeight: 18 }}>
                      {notification.message}
                    </Text>
                    <Text className="text-xs" style={{ color: '#9ca3af' }}>
                      {getTimeAgo(notification.timestamp, t)}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
        <View className="h-8" />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  notificationCard: {
    opacity: 0.8,
  },
  notificationCardUnread: {
    opacity: 1,
  },
});
