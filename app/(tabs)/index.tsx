import React, { useState, useEffect } from 'react';
import { View, ScrollView, RefreshControl, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../../lib/store';
import { useSidebar } from '../../lib/sidebar-context';
import { useLanguage } from '../../lib/i18n/language-context';
import { QRCodeCard } from '../../components/QRCodeCard';
import { StatusBadge } from '../../components/StatusBadge';
import {
  SproutIcon,
  MapPinIcon,
  PackageIcon,
  LayoutGridIcon,
  ChevronRightIcon,
  FileCheckIcon,
  QrCodeIcon,
  ClipboardListIcon,
  BarChart2Icon,
  UserIcon,
  MenuIcon,
  MessageCircleIcon,
  SettingsIcon,
  BellIcon,
} from 'lucide-react-native';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { getFarmerFarms, getFarmerAllocations, getFarmerReports } from '../../lib/api';
import { Allocation, CropReport, Farm } from '../../lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

const NAV_SHORTCUTS = [
  { label: 'My Farms', icon: SproutIcon, route: '/(tabs)/farms', color: '#16a34a', bg: '#f0fdf4' },
  { label: 'Allocations', icon: PackageIcon, route: '/(tabs)/allocations', color: '#d97706', bg: '#fffbeb' },
  { label: 'Reports', icon: BarChart2Icon, route: '/(tabs)/reports', color: '#2563eb', bg: '#eff6ff' },
  { label: 'My Profile', icon: UserIcon, route: '/(tabs)/profile', color: '#7c3aed', bg: '#f5f3ff' },
] as const;

export default function DashboardScreen() {
  const { farmer, refreshProfile } = useAuth();
  const { open: openSidebar } = useSidebar();
  const { t } = useLanguage();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [farms, setFarms] = useState<Farm[]>([]);
  const [recentAllocations, setRecentAllocations] = useState<Allocation[]>([]);
  const [latestReport, setLatestReport] = useState<CropReport | null>(null);
  const [pendingCount, setPendingCount] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [unreadNotifications] = useState(2); // Mock unread count

  const loadData = async () => {
    if (!farmer) return;
    const [farmsData, allocationsData, reportsData] = await Promise.all([
      getFarmerFarms(farmer.lfid),
      getFarmerAllocations(farmer.lfid),
      getFarmerReports(farmer.lfid),
    ]);
    setFarms(farmsData);
    setPendingCount(allocationsData.filter((a) => a.status === 'pending').length);
    setRecentAllocations(allocationsData.slice(0, 3));
    setLatestReport(reportsData.length > 0 ? reportsData[0] : null);
  };

  useEffect(() => { loadData(); }, [farmer]);

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([loadData(), refreshProfile()]);
    setRefreshing(false);
  };

  if (!farmer) return null;

  const totalParcels = farms.reduce((sum, f) => sum + f.parcels.length, 0);
  const totalArea = farms.reduce((sum, f) => sum + f.totalArea, 0);
  const allParcels = farms.flatMap((f) => f.parcels.map((p) => ({ ...p, farmName: f.farmName })));

  return (
    <View className="flex-1 bg-background">
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#16a34a" />}
      >
        {/* ── Hero / Greeting Banner ── */}
        <View
          className="bg-primary"
          style={{
            paddingTop: insets.top + 16,
            paddingBottom: 52,
            paddingHorizontal: 20,
            borderBottomLeftRadius: 36,
            borderBottomRightRadius: 36,
          }}
        >
          {/* Decorative blobs */}
          <View style={{ position: 'absolute', top: 0, right: 0, width: 160, height: 160, borderRadius: 80, backgroundColor: 'rgba(255,255,255,0.07)' }} />
          <View style={{ position: 'absolute', bottom: 20, left: -30, width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(255,255,255,0.05)' }} />

          {/* Top row: hamburger + title + notifications + avatar */}
          <View className="flex-row items-center justify-between mb-5">
            {/* Left: hamburger + title */}
            <View className="flex-row items-center gap-3">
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
              <View className="flex-row items-center gap-2">
                <SproutIcon size={18} color="rgba(255,255,255,0.85)" />
                <Text className="text-white/90 text-base font-semibold">AgroProfiler</Text>
              </View>
            </View>

            {/* Right: notifications + avatar */}
            <View className="flex-row items-center gap-3">
              {/* Notification Bell */}
              <TouchableOpacity
                onPress={() => router.push('/(tabs)/notifications' as any)}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  backgroundColor: 'rgba(255,255,255,0.18)',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                }}
              >
                <BellIcon size={20} color="#ffffff" />
                {unreadNotifications > 0 && (
                  <View
                    className="absolute"
                    style={{
                      top: 6,
                      right: 6,
                      minWidth: 8,
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: '#ef4444',
                      borderWidth: 1.5,
                      borderColor: '#16a34a',
                    }}
                  />
                )}
              </TouchableOpacity>

              {/* Avatar */}
              <TouchableOpacity
                onPress={() => router.push('/(tabs)/profile' as any)}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Avatar alt={`${farmer.firstName} ${farmer.lastName}`}>
                  <AvatarFallback style={{ backgroundColor: 'rgba(255,255,255,0.95)', width: 36, height: 36 }}>
                    <Text className="text-primary text-sm font-bold">
                      {farmer.firstName.charAt(0)}{farmer.lastName.charAt(0)}
                    </Text>
                  </AvatarFallback>
                </Avatar>
              </TouchableOpacity>
            </View>
          </View>

          {/* Greeting */}
          <Text className="text-white/70 text-sm">{getGreeting()},</Text>
          <Text className="text-white text-3xl font-bold leading-tight">
            {farmer.firstName} {farmer.lastName}
          </Text>
          <Text className="text-white/70 text-sm mt-1">
            {farmer.barangay}, {farmer.municipality}
          </Text>

          {/* LFID pill */}
          <View
            className="mt-3 self-start flex-row items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{ backgroundColor: 'rgba(255,255,255,0.18)' }}
          >
            <QrCodeIcon size={13} color="#ffffff" />
            <Text className="text-white text-xs font-semibold">{farmer.lfid}</Text>
          </View>
        </View>

        <View className="px-4 gap-5 pt-5 pb-8">

          {/* ── Summary Metrics ── */}
          <View className="flex-row gap-3">
            {[
              { value: farms.length, label: 'Farms', color: '#16a34a', bg: '#f0fdf4', icon: SproutIcon },
              { value: totalParcels, label: 'Parcels', color: '#0891b2', bg: '#ecfeff', icon: MapPinIcon },
              { value: `${totalArea.toFixed(0)}ha`, label: 'Area', color: '#7c3aed', bg: '#f5f3ff', icon: LayoutGridIcon },
              { value: pendingCount, label: 'Pending', color: '#d97706', bg: '#fffbeb', icon: PackageIcon },
            ].map((m) => (
              <View
                key={m.label}
                className="flex-1 rounded-2xl py-3 px-2 items-center gap-1"
                style={{ backgroundColor: m.bg, borderWidth: 1, borderColor: m.color + '25' }}
              >
                <m.icon size={16} color={m.color} />
                <Text className="text-xl font-extrabold" style={{ color: m.color }}>{m.value}</Text>
                <Text className="text-xs text-center" style={{ color: m.color + 'cc' }}>{m.label}</Text>
              </View>
            ))}
          </View>

          {/* ── Chatbot Quick Access ── */}
          <TouchableOpacity
            onPress={() => router.push('/(tabs)/chatbot' as any)}
            className="rounded-2xl p-4 flex-row items-center gap-3"
            style={{ backgroundColor: '#f0fdf4', borderWidth: 1, borderColor: '#16a34a' }}
            activeOpacity={0.75}
          >
            <View
              className="w-12 h-12 rounded-xl items-center justify-center"
              style={{ backgroundColor: '#16a34a' }}
            >
              <MessageCircleIcon size={24} color="#ffffff" />
            </View>
            <View style={{ flex: 1 }}>
              <Text className="text-base font-bold" style={{ color: '#16a34a' }}>
                {t.chatbotTitle}
              </Text>
              <Text className="text-xs" style={{ color: '#6b7280' }}>
                {t.chatbotSubtitle}
              </Text>
            </View>
            <ChevronRightIcon size={20} color="#16a34a" />
          </TouchableOpacity>

          {/* ── Settings Quick Access ── */}
          <TouchableOpacity
            onPress={() => router.push('/(tabs)/settings' as any)}
            className="rounded-2xl p-4 flex-row items-center gap-3"
            style={{ backgroundColor: '#f5f3ff', borderWidth: 1, borderColor: '#7c3aed' }}
            activeOpacity={0.75}
          >
            <View
              className="w-12 h-12 rounded-xl items-center justify-center"
              style={{ backgroundColor: '#7c3aed' }}
            >
              <SettingsIcon size={24} color="#ffffff" />
            </View>
            <View style={{ flex: 1 }}>
              <Text className="text-base font-bold" style={{ color: '#7c3aed' }}>
                {t.settingsTitle}
              </Text>
              <Text className="text-xs" style={{ color: '#6b7280' }}>
                {t.settingsSubtitle}
              </Text>
            </View>
            <ChevronRightIcon size={20} color="#7c3aed" />
          </TouchableOpacity>

          {/* ── Quick Navigation ── */}
          <View>
            <Text className="text-base font-bold mb-3">Quick Access</Text>
            <View className="flex-row gap-3">
              {NAV_SHORTCUTS.map((s) => (
                <TouchableOpacity
                  key={s.route}
                  onPress={() => router.push(s.route as any)}
                  className="flex-1 rounded-2xl py-4 items-center gap-2"
                  style={{ backgroundColor: s.bg, borderWidth: 1, borderColor: s.color + '20' }}
                  activeOpacity={0.75}
                >
                  <View
                    className="w-10 h-10 rounded-xl items-center justify-center"
                    style={{ backgroundColor: s.color + '18' }}
                  >
                    <s.icon size={20} color={s.color} />
                  </View>
                  <Text className="text-xs font-semibold text-center" style={{ color: s.color }}>
                    {s.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* ── Farmer Identity QR ── */}
          <View>
            <View className="flex-row items-center gap-2 mb-3">
              <QrCodeIcon size={16} color="#16a34a" />
              <Text className="text-base font-bold">Farmer Identity QR</Text>
            </View>
            <Card style={{ borderRadius: 24 }}>
              <CardContent className="pt-4 pb-2">
                <QRCodeCard
                  value={farmer.lfid}
                  label={farmer.lfid}
                  sublabel={`${farmer.firstName} ${farmer.lastName} • ${farmer.barangay}`}
                  size={200}
                  showActions={true}
                />
                <View
                  className="mt-3 mb-1 rounded-xl px-4 py-3 flex-row items-center justify-center gap-2"
                  style={{ backgroundColor: '#f0fdf4' }}
                >
                  <SproutIcon size={14} color="#16a34a" />
                  <Text className="text-xs text-center font-medium" style={{ color: '#15803d' }}>
                    Show to technician for field verification or distribution
                  </Text>
                </View>
              </CardContent>
            </Card>
          </View>

          {/* ── Current Crop Status ── */}
          {allParcels.length > 0 && (
            <View>
              <Text className="text-base font-bold mb-3">Current Crop Status</Text>
              <Card style={{ borderRadius: 20 }}>
                <CardContent className="pt-4 gap-0">
                  {allParcels.map((parcel, i) => (
                    <View key={parcel.fpid}>
                      {i > 0 && <Separator className="my-2" />}
                      <View className="flex-row items-center justify-between py-0.5">
                        <View className="flex-1 mr-3">
                          <Text className="text-sm font-semibold">{parcel.commodity}</Text>
                          <Text variant="muted" className="text-xs mt-0.5">
                            {parcel.farmName} • {parcel.fpid}
                          </Text>
                          {parcel.cropStage && (
                            <Text className="text-xs mt-0.5 font-medium" style={{ color: '#16a34a' }}>
                              {parcel.cropStage}
                            </Text>
                          )}
                        </View>
                        <StatusBadge status={parcel.status} />
                      </View>
                    </View>
                  ))}
                </CardContent>
              </Card>
            </View>
          )}

          {/* ── Recent Assistance ── */}
          {recentAllocations.length > 0 && (
            <View>
              <View className="flex-row justify-between items-center mb-3">
                <Text className="text-base font-bold">Recent Assistance</Text>
                <Button
                  variant="ghost"
                  size="sm"
                  onPress={() => router.push('/(tabs)/allocations' as any)}
                  className="flex-row items-center gap-0.5 -mr-2"
                >
                  <Text className="text-primary text-sm font-medium">View All</Text>
                  <ChevronRightIcon size={15} color="#16a34a" />
                </Button>
              </View>
              <Card style={{ borderRadius: 20 }}>
                <CardContent className="pt-3 gap-0">
                  {recentAllocations.map((allocation, i) => (
                    <View key={allocation.id}>
                      {i > 0 && <Separator className="my-0" />}
                      <View className="py-3 flex-row justify-between items-center">
                        <View className="flex-row items-center gap-3 flex-1 mr-2">
                          <View
                            className="w-9 h-9 rounded-xl items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: '#f0fdf4' }}
                          >
                            <PackageIcon size={16} color="#16a34a" />
                          </View>
                          <View className="flex-1">
                            <Text className="text-sm font-semibold" numberOfLines={1}>
                              {allocation.type}
                            </Text>
                            <Text variant="muted" className="text-xs mt-0.5">
                              {new Date(allocation.date).toLocaleDateString('en-US', {
                                month: 'short', day: 'numeric', year: 'numeric',
                              })}
                            </Text>
                          </View>
                        </View>
                        <StatusBadge status={allocation.status} />
                      </View>
                    </View>
                  ))}
                </CardContent>
              </Card>
            </View>
          )}

          {/* ── Latest Crop Report ── */}
          {latestReport && (
            <View>
              <View className="flex-row justify-between items-center mb-3">
                <Text className="text-base font-bold">Latest Crop Report</Text>
                <Button
                  variant="ghost"
                  size="sm"
                  onPress={() => router.push('/(tabs)/reports' as any)}
                  className="flex-row items-center gap-0.5 -mr-2"
                >
                  <Text className="text-primary text-sm font-medium">View All</Text>
                  <ChevronRightIcon size={15} color="#16a34a" />
                </Button>
              </View>
              <Card style={{ borderRadius: 20 }}>
                <CardContent className="gap-2 pt-4">
                  <View className="flex-row justify-between items-start">
                    <View className="flex-1 mr-3">
                      <Text className="text-sm font-semibold">{latestReport.farmName}</Text>
                      <Badge
                        variant={latestReport.reportType === 'damage' ? 'destructive' : 'secondary'}
                        className="mt-1.5 self-start"
                      >
                        <Text className="text-xs">{latestReport.reportType.toUpperCase()}</Text>
                      </Badge>
                    </View>
                    <StatusBadge status={latestReport.status} />
                  </View>
                  <Text variant="muted" className="text-xs leading-5" numberOfLines={2}>
                    {latestReport.description}
                  </Text>
                  <View className="flex-row items-center gap-1.5">
                    <FileCheckIcon size={11} color="#9ca3af" />
                    <Text variant="muted" className="text-xs">
                      {new Date(latestReport.date).toLocaleDateString('en-US', {
                        month: 'short', day: 'numeric', year: 'numeric',
                      })}
                    </Text>
                  </View>
                </CardContent>
              </Card>
            </View>
          )}

        </View>
      </ScrollView>
    </View>
  );
}
