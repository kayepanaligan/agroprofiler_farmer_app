import React from 'react';
import { View, Share } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import QRCode from 'react-native-qrcode-svg';
import { XIcon, ShareIcon } from 'lucide-react-native';
import { Card, CardContent } from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';

export default function QRDisplayScreen() {
  const params = useLocalSearchParams();

  const value = (params.value as string) || '';
  const label = (params.label as string) || '';
  const sublabel = (params.sublabel as string) || '';

  const handleShare = async () => {
    try {
      const message = sublabel
        ? `AgroProfiler ID: ${label} — ${sublabel}`
        : `AgroProfiler ID: ${label}`;
      await Share.share({ message });
    } catch (_) {}
  };

  return (
    <View className="flex-1 bg-background">
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-4 border-b border-border bg-card">
        <Text className="text-lg font-bold">QR Code</Text>
        <View className="flex-row gap-2">
          <Button variant="outline" size="icon" onPress={handleShare}>
            <ShareIcon size={20} color="#16a34a" />
          </Button>
          <Button variant="ghost" size="icon" onPress={() => router.back()}>
            <XIcon size={22} color="#6b7280" />
          </Button>
        </View>
      </View>

      {/* QR Display */}
      <View className="flex-1 justify-center items-center px-6">
        <Card className="w-full items-center">
          <CardContent className="items-center gap-4 pt-6 pb-4">
            {/* QR */}
            <View className="bg-white p-6 rounded-xl">
              <QRCode value={value} size={280} color="#000000" backgroundColor="#ffffff" />
            </View>

            {/* Label */}
            <Text className="text-xl font-bold text-center">{label}</Text>
            {sublabel ? (
              <Text variant="muted" className="text-sm text-center -mt-2">
                {sublabel}
              </Text>
            ) : (
              <View />
            )}

            {/* Instructions */}
            <View className="bg-secondary rounded-xl px-4 py-3 w-full">
              <Text className="text-xs text-secondary-foreground text-center leading-5">
                Present this QR code to the technician for scanning during field verification or
                distribution.
              </Text>
            </View>
          </CardContent>
        </Card>

        {/* Share CTA */}
        <Button variant="ghost" onPress={handleShare} className="mt-4 flex-row gap-2">
          <ShareIcon size={16} color="#16a34a" />
          <Text className="text-primary font-semibold">Share this QR Code</Text>
        </Button>
      </View>
    </View>
  );
}
