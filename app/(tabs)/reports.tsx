import React, { useState, useEffect } from 'react';
import { View, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useAuth } from '../../lib/store';
import { Header } from '../../components/Header';
import { StatusBadge } from '../../components/StatusBadge';
import {
  FileTextIcon,
  AlertTriangleIcon,
  PlusIcon,
  CalendarIcon,
  MapPinIcon,
  ActivityIcon,
  ClipboardListIcon,
  InboxIcon,
} from 'lucide-react-native';
import { getFarmerReports } from '../../lib/api';
import { CropReport } from '../../lib/types';
import { useRouter } from 'expo-router';
import { Card, CardContent } from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

type FilterType = 'all' | 'monitoring' | 'damage';

const FILTER_META: Record<FilterType, { label: string; color: string; icon: any }> = {
  all:        { label: 'All Reports', color: '#6b7280', icon: ClipboardListIcon },
  monitoring: { label: 'Monitoring',  color: '#2563eb', icon: ActivityIcon      },
  damage:     { label: 'Damage',      color: '#dc2626', icon: AlertTriangleIcon  },
};

export default function ReportsScreen() {
  const { farmer } = useAuth();
  const router = useRouter();
  const [reports, setReports] = useState<CropReport[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');

  useEffect(() => { loadReports(); }, [farmer]);

  const loadReports = async () => {
    if (!farmer) return;
    setReports(await getFarmerReports(farmer.lfid));
  };

  if (!farmer) return null;

  const counts = {
    all:        reports.length,
    monitoring: reports.filter((r) => r.reportType === 'monitoring').length,
    damage:     reports.filter((r) => r.reportType === 'damage').length,
  };
  const filtered = filter === 'all' ? reports : reports.filter((r) => r.reportType === filter);

  return (
    <View className="flex-1 bg-background">
      <Header title="Crop Reports" />

      {/* Summary strip */}
      <View className="bg-primary px-5 pb-5 pt-3" style={{ borderBottomLeftRadius: 28, borderBottomRightRadius: 28 }}>
        <View className="flex-row gap-3">
          {(Object.keys(FILTER_META) as FilterType[]).map((key) => {
            const meta = FILTER_META[key];
            const active = filter === key;
            const IconComp = meta.icon;
            return (
              <Button
                key={key}
                onPress={() => setFilter(key)}
                className="flex-1 rounded-2xl py-2 flex-col gap-0.5"
                style={{
                  backgroundColor: active ? '#ffffff' : 'rgba(255,255,255,0.15)',
                  height: 'auto',
                  minHeight: 62,
                }}
              >
                <IconComp size={16} color={active ? meta.color : 'rgba(255,255,255,0.8)'} />
                <Text
                  className="text-xl font-extrabold"
                  style={{ color: active ? meta.color : '#ffffff' }}
                >
                  {counts[key]}
                </Text>
                <Text
                  className="text-xs text-center leading-3"
                  style={{ color: active ? meta.color + 'bb' : 'rgba(255,255,255,0.65)' }}
                >
                  {meta.label}
                </Text>
              </Button>
            );
          })}
        </View>
      </View>

      <ScrollView className="flex-1 px-4 pt-4" showsVerticalScrollIndicator={false}>
        {filtered.length === 0 ? (
          <Card className="items-center py-16" style={{ borderRadius: 24 }}>
            <CardContent className="items-center gap-3">
              <View className="w-16 h-16 rounded-2xl bg-primary/10 items-center justify-center">
                <InboxIcon size={32} color="#16a34a" />
              </View>
              <Text className="font-semibold">No {filter !== 'all' ? filter : ''} reports</Text>
              <Text variant="muted" className="text-xs text-center">
                Tap the + button to submit a new crop report.
              </Text>
            </CardContent>
          </Card>
        ) : (
          filtered.map((report) => {
            const isDamage = report.reportType === 'damage';
            return (
              <Card
                key={report.id}
                className="mb-3"
                style={{
                  borderRadius: 20,
                  borderLeftWidth: 4,
                  borderLeftColor: isDamage ? '#dc2626' : '#2563eb',
                }}
              >
                <CardContent className="pt-4 gap-3">
                  {/* Header */}
                  <View className="flex-row items-start justify-between">
                    <View className="flex-row items-start gap-3 flex-1 mr-2">
                      <View
                        className="w-11 h-11 rounded-2xl items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: isDamage ? '#fef2f2' : '#eff6ff' }}
                      >
                        {isDamage
                          ? <AlertTriangleIcon size={22} color="#dc2626" />
                          : <ActivityIcon size={22} color="#2563eb" />}
                      </View>
                      <View className="flex-1">
                        <Text className="text-base font-bold">{report.farmName}</Text>
                        <Badge
                          variant={isDamage ? 'destructive' : 'secondary'}
                          className="mt-1.5 self-start"
                        >
                          <Text className="text-xs">
                            {isDamage ? '⚠ DAMAGE' : '● MONITORING'}
                          </Text>
                        </Badge>
                      </View>
                    </View>
                    <StatusBadge status={report.status} />
                  </View>

                  <Separator />

                  {/* Details */}
                  <View className="gap-2">
                    <View className="flex-row items-center gap-2.5">
                      <CalendarIcon size={14} color="#9ca3af" />
                      <Text variant="muted" className="text-xs">
                        {new Date(report.date).toLocaleDateString('en-US', {
                          month: 'long', day: 'numeric', year: 'numeric',
                        })}
                      </Text>
                    </View>
                    {report.cropStage && (
                      <View className="flex-row items-center gap-2.5">
                        <ActivityIcon size={14} color="#9ca3af" />
                        <Text variant="muted" className="text-xs">Stage: {report.cropStage}</Text>
                      </View>
                    )}
                    {report.damageType && (
                      <View className="flex-row items-center gap-2.5">
                        <AlertTriangleIcon size={14} color="#dc2626" />
                        <Text className="text-xs font-medium" style={{ color: '#dc2626' }}>
                          {report.damageType}
                          {report.affectedArea ? ` — ${report.affectedArea} ha affected` : ''}
                        </Text>
                      </View>
                    )}
                    {report.parcelId && (
                      <View className="flex-row items-center gap-2.5">
                        <MapPinIcon size={14} color="#9ca3af" />
                        <Text variant="muted" className="text-xs">{report.parcelId}</Text>
                      </View>
                    )}
                  </View>

                  {/* Description */}
                  <Text variant="muted" className="text-xs leading-5" numberOfLines={3}>
                    {report.description}
                  </Text>

                  {/* Photos */}
                  {report.photos && report.photos.length > 0 && (
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-1">
                      {report.photos.map((uri, idx) => (
                        <Image
                          key={idx}
                          source={{ uri }}
                          className="w-28 h-28 rounded-xl mx-1"
                          resizeMode="cover"
                        />
                      ))}
                    </ScrollView>
                  )}

                  {/* Technician Notes */}
                  {report.technicianNotes && (
                    <View className="rounded-xl p-3" style={{ backgroundColor: '#f0fdf4', borderWidth: 1, borderColor: '#bbf7d0' }}>
                      <Text className="text-xs font-bold mb-1" style={{ color: '#15803d' }}>
                        Technician Notes
                      </Text>
                      <Text className="text-xs leading-5" style={{ color: '#166534' }}>
                        {report.technicianNotes}
                      </Text>
                    </View>
                  )}
                </CardContent>
              </Card>
            );
          })
        )}
        <View className="h-24" />
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity
        onPress={() => router.push('/report-submit' as any)}
        style={{
          position: 'absolute',
          bottom: 24,
          right: 20,
          width: 58,
          height: 58,
          borderRadius: 29,
          backgroundColor: '#16a34a',
          alignItems: 'center',
          justifyContent: 'center',
          elevation: 8,
          shadowColor: '#16a34a',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.4,
          shadowRadius: 8,
        }}
        activeOpacity={0.85}
      >
        <PlusIcon size={28} color="#ffffff" />
      </TouchableOpacity>
    </View>
  );
}
