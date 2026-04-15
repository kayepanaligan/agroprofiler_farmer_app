import React from 'react';
import { View, Share } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { ExpandIcon, ShareIcon } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';

interface QRCodeCardProps {
  value: string;
  label: string;
  sublabel?: string;
  showActions?: boolean;
  size?: number;
}

export function QRCodeCard({
  value,
  label,
  sublabel,
  showActions = true,
  size = 180,
}: QRCodeCardProps) {
  const router = useRouter();

  const handleExpand = () => {
    router.push({
      pathname: '/qr-display',
      params: { value, label, sublabel: sublabel || '' },
    });
  };

  const handleShare = async () => {
    try {
      const message = sublabel
        ? `AgroProfiler ID: ${label} — ${sublabel}`
        : `AgroProfiler ID: ${label}`;
      await Share.share({ message });
    } catch {
      // User dismissed share sheet
    }
  };

  return (
    <Card className="items-center py-5">
      <CardContent className="items-center gap-3 px-5">
        {/* QR Code */}
        <View className="bg-white p-4 rounded-xl">
          <QRCode value={value} size={size} color="#000000" backgroundColor="#ffffff" />
        </View>

        {/* Labels */}
        <Text className="text-lg font-bold text-center">{label}</Text>
        {sublabel ? (
          <Text variant="muted" className="text-sm text-center -mt-2">
            {sublabel}
          </Text>
        ) : null}

        {/* Action Buttons */}
        {showActions && (
          <View className="flex-row gap-3 mt-1">
            <Button variant="outline" size="sm" onPress={handleExpand} className="flex-row gap-1.5">
              <ExpandIcon size={15} color="#16a34a" />
              <Text className="text-primary text-sm">Enlarge</Text>
            </Button>
            <Button variant="outline" size="sm" onPress={handleShare} className="flex-row gap-1.5">
              <ShareIcon size={15} color="#16a34a" />
              <Text className="text-primary text-sm">Share</Text>
            </Button>
          </View>
        )}
      </CardContent>
    </Card>
  );
}
