import React, { useState, useEffect } from 'react';
import { View, ScrollView, Alert } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '../lib/store';
import { getFarmerFarms, submitCropReport } from '../lib/api';
import { Farm } from '../lib/types';
import { XIcon, CheckCircleIcon, SproutIcon, AlertTriangleIcon } from 'lucide-react-native';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

type ReportType = 'monitoring' | 'damage';

const DAMAGE_TYPES = [
  'Flood',
  'Drought',
  'Typhoon',
  'Pest Infestation',
  'Disease',
  'Fire',
  'Other',
];

export default function ReportSubmitScreen() {
  const { farmer } = useAuth();
  const [farms, setFarms] = useState<Farm[]>([]);
  const [selectedFarmId, setSelectedFarmId] = useState<string | null>(null);
  const [selectedParcelId, setSelectedParcelId] = useState<string | null>(null);
  const [reportType, setReportType] = useState<ReportType>('monitoring');
  const [damageType, setDamageType] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (farmer) {
      getFarmerFarms(farmer.lfid).then((data) => {
        setFarms(data);
        if (data.length > 0) setSelectedFarmId(data[0].fid);
      });
    }
  }, [farmer]);

  const selectedFarm = farms.find((f) => f.fid === selectedFarmId);

  const handleSubmit = async () => {
    if (!selectedFarmId) {
      Alert.alert('Select a Farm', 'Please select which farm this report is for.');
      return;
    }
    if (!description.trim()) {
      Alert.alert('Description Required', 'Please describe the situation in the field.');
      return;
    }
    if (reportType === 'damage' && !damageType) {
      Alert.alert('Select Damage Type', 'Please select the type of damage observed.');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        farmId: selectedFarmId,
        parcelId: selectedParcelId || undefined,
        reportType,
        description: description.trim(),
        damageType: reportType === 'damage' ? damageType! : undefined,
        date: new Date().toISOString().split('T')[0],
      };
      const success = await submitCropReport(payload);
      if (success) {
        setSubmitted(true);
      } else {
        Alert.alert('Submission Failed', 'Could not submit the report. Please try again.');
      }
    } catch {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!farmer) return null;

  if (submitted) {
    return (
      <View className="flex-1 bg-background justify-center items-center px-6">
        <Card className="w-full items-center">
          <CardContent className="items-center gap-4 py-10">
            <View className="w-16 h-16 rounded-full bg-primary/10 items-center justify-center">
              <CheckCircleIcon size={40} color="#16a34a" />
            </View>
            <Text className="text-xl font-bold text-center">Report Submitted!</Text>
            <Text variant="muted" className="text-center text-sm">
              Your crop report has been submitted successfully and will be reviewed by a
              technician.
            </Text>
            <Button onPress={() => router.back()} className="w-full">
              <Text>Back to Reports</Text>
            </Button>
          </CardContent>
        </Card>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-4 border-b border-border bg-card">
        <Text className="text-lg font-bold">Submit Report</Text>
        <Button variant="ghost" size="icon" onPress={() => router.back()}>
          <XIcon size={22} color="#6b7280" />
        </Button>
      </View>

      <ScrollView className="flex-1 px-4 pt-4" showsVerticalScrollIndicator={false}>

        {/* Report Type Toggle */}
        <Card className="mb-4">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Report Type</CardTitle>
            <CardDescription>What type of report are you submitting?</CardDescription>
          </CardHeader>
          <CardContent className="flex-row gap-3">
            <Button
              variant={reportType === 'monitoring' ? 'default' : 'outline'}
              className="flex-1 flex-row gap-2"
              onPress={() => {
                setReportType('monitoring');
                setDamageType(null);
              }}
            >
              <SproutIcon size={16} color={reportType === 'monitoring' ? '#fff' : '#16a34a'} />
              <Text>Monitoring</Text>
            </Button>
            <Button
              variant={reportType === 'damage' ? 'destructive' : 'outline'}
              className="flex-1 flex-row gap-2"
              onPress={() => setReportType('damage')}
            >
              <AlertTriangleIcon
                size={16}
                color={reportType === 'damage' ? '#fff' : '#dc2626'}
              />
              <Text>Damage</Text>
            </Button>
          </CardContent>
        </Card>

        {/* Farm Selection */}
        <Card className="mb-4">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Select Farm</CardTitle>
          </CardHeader>
          <CardContent className="gap-2">
            {farms.map((farm, i) => (
              <View key={farm.fid}>
                {i > 0 && <Separator className="mb-2" />}
                <Button
                  variant={selectedFarmId === farm.fid ? 'default' : 'ghost'}
                  onPress={() => {
                    setSelectedFarmId(farm.fid);
                    setSelectedParcelId(null);
                  }}
                  className="justify-start"
                >
                  <Text
                    className={selectedFarmId === farm.fid ? 'text-white' : ''}
                  >
                    {farm.farmName}
                  </Text>
                  <Text
                    className={`text-xs ${
                      selectedFarmId === farm.fid ? 'text-white/75' : 'text-muted-foreground'
                    } ml-auto`}
                  >
                    {farm.fid}
                  </Text>
                </Button>
              </View>
            ))}
          </CardContent>
        </Card>

        {/* Parcel Selection */}
        {selectedFarm && selectedFarm.parcels.length > 0 && (
          <Card className="mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Select Parcel (Optional)</CardTitle>
              <CardDescription>Choose a specific parcel if applicable</CardDescription>
            </CardHeader>
            <CardContent className="flex-row flex-wrap gap-2">
              <Button
                variant={selectedParcelId === null ? 'secondary' : 'outline'}
                size="sm"
                onPress={() => setSelectedParcelId(null)}
              >
                <Text>All Parcels</Text>
              </Button>
              {selectedFarm.parcels.map((parcel) => (
                <Button
                  key={parcel.fpid}
                  variant={selectedParcelId === parcel.fpid ? 'default' : 'outline'}
                  size="sm"
                  onPress={() => setSelectedParcelId(parcel.fpid)}
                >
                  <Text>{parcel.commodity} ({parcel.fpid})</Text>
                </Button>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Damage Type */}
        {reportType === 'damage' && (
          <Card className="mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Damage Type</CardTitle>
            </CardHeader>
            <CardContent className="flex-row flex-wrap gap-2">
              {DAMAGE_TYPES.map((dt) => (
                <Button
                  key={dt}
                  variant={damageType === dt ? 'destructive' : 'outline'}
                  size="sm"
                  onPress={() => setDamageType(dt)}
                >
                  <Text>{dt}</Text>
                </Button>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Description */}
        <Card className="mb-6">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Description</CardTitle>
            <CardDescription>Describe what you observed in the field</CardDescription>
          </CardHeader>
          <CardContent className="gap-1.5">
            <Label nativeID="desc-label">Field Observation</Label>
            <Input
              value={description}
              onChangeText={setDescription}
              placeholder="Describe the current crop condition, issues observed, or any relevant details…"
              multiline
              numberOfLines={5}
              textAlignVertical="top"
              aria-labelledby="desc-label"
              className="min-h-28 py-3"
            />
          </CardContent>
        </Card>

        {/* Submit */}
        <Button onPress={handleSubmit} disabled={loading} className="mb-8 h-12">
          {loading ? (
            <Text>Submitting…</Text>
          ) : (
            <Text>Submit Report</Text>
          )}
        </Button>
      </ScrollView>
    </View>
  );
}
