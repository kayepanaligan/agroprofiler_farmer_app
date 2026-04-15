import React from 'react';
import { View } from 'react-native';
import { type LucideIcon } from 'lucide-react-native';
import { Card, CardContent } from '@/components/ui/card';
import { Text } from '@/components/ui/text';

interface MetricCardProps {
  icon: LucideIcon;
  value: string | number;
  label: string;
  color?: string;
}

export function MetricCard({ icon: Icon, value, label, color = '#16a34a' }: MetricCardProps) {
  return (
    <Card
      className="flex-1 py-4"
      style={{ borderLeftWidth: 3, borderLeftColor: color }}
    >
      <CardContent className="px-4 gap-1">
        <View
          className="w-9 h-9 rounded-lg items-center justify-center mb-1"
          style={{ backgroundColor: color + '20' }}
        >
          <Icon size={20} color={color} />
        </View>
        <Text className="text-2xl font-bold">{value}</Text>
        <Text variant="muted" className="text-xs">{label}</Text>
      </CardContent>
    </Card>
  );
}
