import React, { useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  MapPinIcon,
  SproutIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  QrCodeIcon,
  LayersIcon,
  CalendarIcon,
  LocateIcon,
  BadgeIcon,
  MenuIcon,
} from 'lucide-react-native';
import QRCode from 'react-native-qrcode-svg';
import { Text } from '@/components/ui/text';
import { StatusBadge } from '../../components/StatusBadge';
import { Header } from '../../components/Header';
import { mockFarms } from '../../lib/mock-data';
import { Farm, Parcel } from '../../lib/types';

// ─────────────────────────────────────────────────────────────────
// Parcel Detail Card
// ─────────────────────────────────────────────────────────────────
function ParcelCard({ parcel, index }: { parcel: Parcel; index: number }) {
  const [showQR, setShowQR] = useState(false);

  const cropLabel = parcel.variety
    ? `${parcel.commodity} — ${parcel.variety}`
    : parcel.commodity;

  return (
    <View style={styles.parcelCard}>
      {/* Parcel Header */}
      <View style={styles.parcelHeader}>
        <View style={styles.parcelHeaderLeft}>
          <View style={styles.parcelIndexBadge}>
            <Text style={styles.parcelIndexText}>{index + 1}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.parcelCommodity}>{parcel.commodity}</Text>
            {parcel.variety && (
              <Text style={styles.parcelVariety}>{parcel.variety}</Text>
            )}
          </View>
        </View>
        <StatusBadge status={parcel.status} />
      </View>

      {/* FPID Row */}
      <View style={styles.fpidRow}>
        <BadgeIcon size={12} color="#16a34a" />
        <Text style={styles.fpidText}>FPID: {parcel.fpid}</Text>
      </View>

      {/* Info Grid */}
      <View style={styles.infoGrid}>
        <View style={styles.infoItem}>
          <LayersIcon size={13} color="#6b7280" />
          <Text style={styles.infoLabel}>Area</Text>
          <Text style={styles.infoValue}>{parcel.area} ha</Text>
        </View>
        <View style={styles.infoItem}>
          <CalendarIcon size={13} color="#6b7280" />
          <Text style={styles.infoLabel}>Planted</Text>
          <Text style={styles.infoValue}>{parcel.plantingDate}</Text>
        </View>
        {parcel.cropStage && (
          <View style={styles.infoItem}>
            <SproutIcon size={13} color="#6b7280" />
            <Text style={styles.infoLabel}>Stage</Text>
            <Text style={styles.infoValue}>{parcel.cropStage}</Text>
          </View>
        )}
        {parcel.season && (
          <View style={styles.infoItem}>
            <CalendarIcon size={13} color="#6b7280" />
            <Text style={styles.infoLabel}>Season</Text>
            <Text style={styles.infoValue}>{parcel.season}</Text>
          </View>
        )}
      </View>

      {/* Coordinates */}
      {parcel.coordinates && (
        <View style={styles.coordRow}>
          <LocateIcon size={12} color="#9ca3af" />
          <Text style={styles.coordText}>
            {parcel.coordinates.lat.toFixed(4)}°N, {parcel.coordinates.lng.toFixed(4)}°E
          </Text>
        </View>
      )}

      {/* QR Toggle */}
      <TouchableOpacity
        onPress={() => setShowQR(!showQR)}
        style={[styles.qrToggleBtn, showQR && styles.qrToggleBtnActive]}
        activeOpacity={0.7}
      >
        <QrCodeIcon size={15} color={showQR ? '#ffffff' : '#16a34a'} />
        <Text style={[styles.qrToggleLabel, showQR && styles.qrToggleLabelActive]}>
          {showQR ? 'Hide Parcel QR' : 'Show Parcel QR'}
        </Text>
      </TouchableOpacity>

      {/* QR Panel */}
      {showQR && (
        <View style={styles.qrPanel}>
          <View style={styles.qrBox}>
            <QRCode
              value={JSON.stringify({ fpid: parcel.fpid, commodity: parcel.commodity, area: parcel.area })}
              size={120}
              backgroundColor="white"
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.qrPanelTitle}>Parcel QR Code</Text>
            <Text style={styles.qrPanelFpid}>{parcel.fpid}</Text>
            <Text style={styles.qrPanelSub}>{cropLabel}</Text>
            <Text style={styles.qrPanelSub}>{parcel.area} ha • {parcel.season}</Text>
            <Text style={styles.qrPanelHint}>Scan this code to identify this parcel in the field.</Text>
          </View>
        </View>
      )}
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────
// Farm Card
// ─────────────────────────────────────────────────────────────────
function FarmCard({ farm }: { farm: Farm }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <View style={styles.farmCard}>
      {/* Farm Card Header — always visible */}
      <TouchableOpacity
        onPress={() => setExpanded(!expanded)}
        activeOpacity={0.8}
        style={styles.farmCardHeader}
      >
        {/* Green accent band */}
        <View style={styles.farmAccentBand}>
          <SproutIcon size={18} color="#ffffff" />
        </View>

        <View style={styles.farmHeaderContent}>
          <View style={styles.farmTitleRow}>
            <Text style={styles.farmName} numberOfLines={1}>{farm.farmName}</Text>
            <View style={styles.fidChip}>
              <Text style={styles.fidChipText}>{farm.fid}</Text>
            </View>
          </View>

          <View style={styles.farmLocationRow}>
            <MapPinIcon size={12} color="#6b7280" />
            <Text style={styles.farmLocation} numberOfLines={1}>{farm.location}</Text>
          </View>

          <View style={styles.farmChipsRow}>
            <View style={styles.farmChip}>
              <LayersIcon size={11} color="#16a34a" />
              <Text style={styles.farmChipText}>{farm.totalArea} ha</Text>
            </View>
            {farm.farmType && (
              <View style={styles.farmChip}>
                <Text style={styles.farmChipText}>{farm.farmType}</Text>
              </View>
            )}
            {farm.landOwnership && (
              <View style={styles.farmChip}>
                <Text style={styles.farmChipText}>{farm.landOwnership}</Text>
              </View>
            )}
          </View>
        </View>

        <View style={styles.expandIcon}>
          {expanded
            ? <ChevronUpIcon size={18} color="#6b7280" />
            : <ChevronDownIcon size={18} color="#6b7280" />}
        </View>
      </TouchableOpacity>

      {/* Expanded: Farm Profile + Parcel Details */}
      {expanded && (
        <View style={styles.expandedSection}>

          {/* ── FARM PROFILE ──────────────────────────────── */}
          <View style={styles.sectionDivider} />
          <View style={styles.sectionBlock}>
            <View style={styles.sectionLabelRow}>
              <View style={styles.sectionLabelDot} />
              <Text style={styles.sectionLabel}>FARM PROFILE</Text>
            </View>

            {/* Farm Details Table */}
            <View style={styles.detailTable}>
              <View style={styles.detailRow}>
                <Text style={styles.detailKey}>Farm Code (FID)</Text>
                <Text style={styles.detailVal}>{farm.fid}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailKey}>Barangay</Text>
                <Text style={styles.detailVal}>{farm.barangay}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailKey}>Total Area</Text>
                <Text style={styles.detailVal}>{farm.totalArea} hectares</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailKey}>Farm Type</Text>
                <Text style={styles.detailVal}>{farm.farmType ?? '—'}</Text>
              </View>
              <View style={[styles.detailRow, { borderBottomWidth: 0 }]}>
                <Text style={styles.detailKey}>Tenure / Ownership</Text>
                <Text style={styles.detailVal}>{farm.landOwnership ?? '—'}</Text>
              </View>
            </View>

            {/* Farm QR Code */}
            <View style={styles.farmQRContainer}>
              <View style={styles.farmQRBox}>
                <QRCode
                  value={JSON.stringify({ fid: farm.fid, farmName: farm.farmName, totalArea: farm.totalArea })}
                  size={100}
                  backgroundColor="white"
                />
              </View>
              <View style={{ flex: 1, gap: 3 }}>
                <Text style={styles.farmQRTitle}>Farm QR Code</Text>
                <Text style={styles.farmQRFid}>{farm.fid}</Text>
                <Text style={styles.farmQRSub}>{farm.farmName}</Text>
                {farm.coordinates && (
                  <View style={styles.coordRow}>
                    <LocateIcon size={11} color="#9ca3af" />
                    <Text style={styles.coordText}>
                      {farm.coordinates.lat.toFixed(4)}°N, {farm.coordinates.lng.toFixed(4)}°E
                    </Text>
                  </View>
                )}
                <Text style={styles.farmQRHint}>Scan to identify this farm.</Text>
              </View>
            </View>
          </View>

          {/* ── FARM PARCELS ──────────────────────────────── */}
          <View style={styles.sectionDivider} />
          <View style={[styles.sectionBlock, { paddingBottom: 16 }]}>
            <View style={styles.sectionLabelRow}>
              <View style={[styles.sectionLabelDot, { backgroundColor: '#2563eb' }]} />
              <Text style={styles.sectionLabel}>
                FARM PARCELS{' '}
                <Text style={{ color: '#6b7280', fontWeight: '400' }}>
                  ({farm.parcels.length})
                </Text>
              </Text>
            </View>

            {farm.parcels.map((parcel, i) => (
              <ParcelCard key={parcel.fpid} parcel={parcel} index={i} />
            ))}
          </View>
        </View>
      )}
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────
// Main Screen
// ─────────────────────────────────────────────────────────────────
export default function FarmsScreen() {
  const totalParcels = mockFarms.reduce((sum, f) => sum + f.parcels.length, 0);
  const totalArea = mockFarms.reduce((sum, f) => sum + f.totalArea, 0);

  return (
    <View style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <Header title="My Farms" />

      {/* Summary Strip */}
      <View style={styles.summaryStrip}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryNum}>{mockFarms.length}</Text>
          <Text style={styles.summaryLbl}>Farms</Text>
        </View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryItem}>
          <Text style={styles.summaryNum}>{totalParcels}</Text>
          <Text style={styles.summaryLbl}>Parcels</Text>
        </View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryItem}>
          <Text style={styles.summaryNum}>{totalArea.toFixed(1)} ha</Text>
          <Text style={styles.summaryLbl}>Total Area</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {mockFarms.map((farm) => (
          <FarmCard key={farm.fid} farm={farm} />
        ))}
      </ScrollView>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────
// Styles
// ─────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  /* Summary Strip */
  summaryStrip: {
    backgroundColor: '#16a34a',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  summaryItem: { alignItems: 'center', flex: 1 },
  summaryNum: { color: '#ffffff', fontSize: 18, fontWeight: '700' },
  summaryLbl: { color: 'rgba(255,255,255,0.8)', fontSize: 11, marginTop: 1 },
  summaryDivider: { width: 1, height: 28, backgroundColor: 'rgba(255,255,255,0.3)' },

  /* Scroll */
  scrollContent: { padding: 14, gap: 12, paddingBottom: 32 },

  /* Farm Card */
  farmCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  farmCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
  },
  farmAccentBand: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#16a34a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  farmHeaderContent: { flex: 1, gap: 4 },
  farmTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  farmName: { flex: 1, fontSize: 15, fontWeight: '700', color: '#111827' },
  fidChip: {
    backgroundColor: '#dcfce7',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  fidChipText: { color: '#166534', fontSize: 11, fontWeight: '700' },
  farmLocationRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  farmLocation: { color: '#6b7280', fontSize: 12, flex: 1 },
  farmChipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 2 },
  farmChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#f3f4f6',
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  farmChipText: { color: '#374151', fontSize: 11 },
  expandIcon: { padding: 4 },

  /* Expanded Sections */
  expandedSection: {},
  sectionDivider: { height: 1, backgroundColor: '#f0f0f0', marginHorizontal: 14 },
  sectionBlock: { paddingHorizontal: 14, paddingTop: 14 },
  sectionLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 10 },
  sectionLabelDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#16a34a' },
  sectionLabel: { fontSize: 11, fontWeight: '700', color: '#374151', letterSpacing: 0.8 },

  /* Detail Table */
  detailTable: {
    backgroundColor: '#f9fafb',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    overflow: 'hidden',
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  detailKey: { color: '#6b7280', fontSize: 12, flex: 1 },
  detailVal: { color: '#111827', fontSize: 12, fontWeight: '600', textAlign: 'right', flex: 1 },

  /* Farm QR */
  farmQRContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
    backgroundColor: '#f0fdf4',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#bbf7d0',
  },
  farmQRBox: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 8,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  farmQRTitle: { color: '#166534', fontSize: 12, fontWeight: '700' },
  farmQRFid: { color: '#16a34a', fontSize: 11, fontWeight: '600' },
  farmQRSub: { color: '#374151', fontSize: 11 },
  farmQRHint: { color: '#9ca3af', fontSize: 10, marginTop: 4 },

  /* Parcel Card */
  parcelCard: {
    backgroundColor: '#f9fafb',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    padding: 12,
    marginBottom: 10,
  },
  parcelHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  parcelHeaderLeft: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, flex: 1 },
  parcelIndexBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  parcelIndexText: { color: '#ffffff', fontSize: 11, fontWeight: '700' },
  parcelCommodity: { color: '#111827', fontSize: 13, fontWeight: '700' },
  parcelVariety: { color: '#6b7280', fontSize: 11 },
  fpidRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 8 },
  fpidText: { color: '#16a34a', fontSize: 11, fontWeight: '600' },

  /* Info Grid */
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 8,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#ffffff',
    borderRadius: 7,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  infoLabel: { color: '#9ca3af', fontSize: 10 },
  infoValue: { color: '#374151', fontSize: 11, fontWeight: '600' },

  /* Coordinates */
  coordRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 8 },
  coordText: { color: '#9ca3af', fontSize: 10 },

  /* QR Toggle */
  qrToggleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#16a34a',
    backgroundColor: '#f0fdf4',
  },
  qrToggleBtnActive: {
    backgroundColor: '#16a34a',
    borderColor: '#16a34a',
  },
  qrToggleLabel: { color: '#16a34a', fontSize: 12, fontWeight: '600' },
  qrToggleLabelActive: { color: '#ffffff' },

  /* QR Panel */
  qrPanel: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginTop: 10,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#d1fae5',
  },
  qrBox: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 6,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  qrPanelTitle: { color: '#166534', fontSize: 12, fontWeight: '700' },
  qrPanelFpid: { color: '#16a34a', fontSize: 11, fontWeight: '700', marginTop: 2 },
  qrPanelSub: { color: '#374151', fontSize: 11, marginTop: 1 },
  qrPanelHint: { color: '#9ca3af', fontSize: 10, marginTop: 6 },
});
