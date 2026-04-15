import React, { useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {
  PackageIcon,
  CalendarIcon,
  MapPinIcon,
  UserIcon,
  CheckCircleIcon,
  ClockIcon,
  StarIcon,
  ChevronRightIcon,
  SproutIcon,
} from 'lucide-react-native';
import { Text } from '@/components/ui/text';
import { Header } from '../../components/Header';
import { mockAllocations } from '../../lib/mock-data';
import { Allocation } from '../../lib/types';

// ─────────────────────────────────────────────────────────────────
// Tab Config
// ─────────────────────────────────────────────────────────────────
type AllocTab = 'eligible' | 'pending' | 'received';

const TABS: { key: AllocTab; label: string; sublabel: string; color: string; bg: string; icon: any }[] = [
  {
    key: 'eligible',
    label: 'Eligible',
    sublabel: 'to Receive',
    color: '#0891b2',
    bg: '#ecfeff',
    icon: StarIcon,
  },
  {
    key: 'pending',
    label: 'Yet to',
    sublabel: 'Receive',
    color: '#d97706',
    bg: '#fffbeb',
    icon: ClockIcon,
  },
  {
    key: 'received',
    label: 'Received',
    sublabel: 'History',
    color: '#16a34a',
    bg: '#f0fdf4',
    icon: CheckCircleIcon,
  },
];

// ─────────────────────────────────────────────────────────────────
// Allocation type pill colors
// ─────────────────────────────────────────────────────────────────
const TYPE_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  Seeds:      { bg: '#f0fdf4', text: '#16a34a', border: '#bbf7d0' },
  Fertilizer: { bg: '#fefce8', text: '#a16207', border: '#fef08a' },
  Equipment:  { bg: '#eff6ff', text: '#1d4ed8', border: '#bfdbfe' },
  'Cash Aid': { bg: '#fdf4ff', text: '#9333ea', border: '#e9d5ff' },
};
function typeStyle(type: string) {
  return TYPE_COLORS[type] ?? { bg: '#f3f4f6', text: '#374151', border: '#e5e7eb' };
}

// ─────────────────────────────────────────────────────────────────
// Eligible Card
// ─────────────────────────────────────────────────────────────────
function EligibleCard({ item }: { item: Allocation }) {
  const ts = typeStyle(item.type);
  return (
    <View style={[styles.allocCard, { borderLeftColor: '#0891b2', borderLeftWidth: 4 }]}>
      <View style={styles.cardTopRow}>
        <View style={[styles.typePill, { backgroundColor: ts.bg, borderColor: ts.border }]}>
          <PackageIcon size={12} color={ts.text} />
          <Text style={[styles.typePillText, { color: ts.text }]}>{item.type}</Text>
        </View>
        <View style={styles.eligibleBadge}>
          <StarIcon size={11} color="#0891b2" />
          <Text style={styles.eligibleBadgeText}>Eligible</Text>
        </View>
      </View>

      <Text style={styles.programName}>{item.programName}</Text>
      {item.source && <Text style={styles.sourceText}>{item.source}</Text>}

      <View style={styles.divider} />

      {/* Quantity */}
      <View style={styles.infoRow}>
        <PackageIcon size={13} color="#6b7280" />
        <Text style={styles.infoText}>{item.quantity}</Text>
      </View>

      {/* Farm */}
      {item.farmName && (
        <View style={styles.infoRow}>
          <SproutIcon size={13} color="#6b7280" />
          <Text style={styles.infoText}>{item.farmName}{item.parcelId ? ` · ${item.parcelId}` : ''}</Text>
        </View>
      )}

      {/* Eligibility basis */}
      {item.eligibilityBasis && (
        <View style={styles.basisBox}>
          <Text style={styles.basisLabel}>WHY YOU QUALIFY</Text>
          <Text style={styles.basisText}>{item.eligibilityBasis}</Text>
        </View>
      )}

      <View style={styles.expectedRow}>
        <CalendarIcon size={12} color="#9ca3af" />
        <Text style={styles.expectedText}>Expected release: {item.date}</Text>
      </View>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────
// Yet to Receive Card
// ─────────────────────────────────────────────────────────────────
function PendingCard({ item }: { item: Allocation }) {
  const ts = typeStyle(item.type);
  return (
    <View style={[styles.allocCard, { borderLeftColor: '#d97706', borderLeftWidth: 4 }]}>
      <View style={styles.cardTopRow}>
        <View style={[styles.typePill, { backgroundColor: ts.bg, borderColor: ts.border }]}>
          <PackageIcon size={12} color={ts.text} />
          <Text style={[styles.typePillText, { color: ts.text }]}>{item.type}</Text>
        </View>
        <View style={styles.pendingBadge}>
          <ClockIcon size={11} color="#d97706" />
          <Text style={styles.pendingBadgeText}>Scheduled</Text>
        </View>
      </View>

      <Text style={styles.programName}>{item.programName}</Text>
      {item.source && <Text style={styles.sourceText}>{item.source}</Text>}

      <View style={styles.divider} />

      <View style={styles.infoRow}>
        <PackageIcon size={13} color="#6b7280" />
        <Text style={styles.infoText}>{item.quantity}</Text>
      </View>

      {item.scheduledDate && (
        <View style={styles.infoRow}>
          <CalendarIcon size={13} color="#d97706" />
          <Text style={[styles.infoText, { color: '#d97706', fontWeight: '600' }]}>
            Scheduled: {item.scheduledDate}
          </Text>
        </View>
      )}

      {item.distributionPoint && (
        <View style={styles.infoRow}>
          <MapPinIcon size={13} color="#6b7280" />
          <Text style={styles.infoText}>{item.distributionPoint}</Text>
        </View>
      )}

      {item.technicianName && (
        <View style={styles.infoRow}>
          <UserIcon size={13} color="#6b7280" />
          <Text style={styles.infoText}>{item.technicianName}</Text>
        </View>
      )}

      {item.farmName && (
        <View style={styles.infoRow}>
          <SproutIcon size={13} color="#6b7280" />
          <Text style={styles.infoText}>{item.farmName}{item.parcelId ? ` · ${item.parcelId}` : ''}</Text>
        </View>
      )}

      {item.notes && (
        <View style={styles.notesBox}>
          <Text style={styles.notesText}>{item.notes}</Text>
        </View>
      )}
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────
// Received Card
// ─────────────────────────────────────────────────────────────────
function ReceivedCard({ item }: { item: Allocation }) {
  const ts = typeStyle(item.type);
  return (
    <View style={[styles.allocCard, { borderLeftColor: '#16a34a', borderLeftWidth: 4 }]}>
      <View style={styles.cardTopRow}>
        <View style={[styles.typePill, { backgroundColor: ts.bg, borderColor: ts.border }]}>
          <PackageIcon size={12} color={ts.text} />
          <Text style={[styles.typePillText, { color: ts.text }]}>{item.type}</Text>
        </View>
        <View style={styles.receivedBadge}>
          <CheckCircleIcon size={11} color="#16a34a" />
          <Text style={styles.receivedBadgeText}>Received</Text>
        </View>
      </View>

      <Text style={styles.programName}>{item.programName}</Text>
      {item.source && <Text style={styles.sourceText}>{item.source}</Text>}

      <View style={styles.divider} />

      <View style={styles.infoRow}>
        <PackageIcon size={13} color="#6b7280" />
        <Text style={styles.infoText}>{item.quantity}</Text>
      </View>

      <View style={styles.infoRow}>
        <CalendarIcon size={13} color="#6b7280" />
        <Text style={styles.infoText}>Released: {item.date}</Text>
      </View>

      {item.distributionPoint && (
        <View style={styles.infoRow}>
          <MapPinIcon size={13} color="#6b7280" />
          <Text style={styles.infoText}>{item.distributionPoint}</Text>
        </View>
      )}

      {item.technicianName && (
        <View style={styles.infoRow}>
          <UserIcon size={13} color="#6b7280" />
          <Text style={styles.infoText}>Released by: {item.technicianName}</Text>
        </View>
      )}

      {item.farmName && (
        <View style={styles.infoRow}>
          <SproutIcon size={13} color="#6b7280" />
          <Text style={styles.infoText}>{item.farmName}{item.parcelId ? ` · ${item.parcelId}` : ''}</Text>
        </View>
      )}
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────
// Main Screen
// ─────────────────────────────────────────────────────────────────
export default function AllocationsScreen() {
  const [activeTab, setActiveTab] = useState<AllocTab>('eligible');

  const eligible = mockAllocations.filter((a) => a.status === 'eligible');
  const pending  = mockAllocations.filter((a) => a.status === 'pending');
  const received = mockAllocations.filter((a) => a.status === 'distributed' || a.status === 'completed');

  const counts: Record<AllocTab, number> = {
    eligible: eligible.length,
    pending: pending.length,
    received: received.length,
  };

  const activeItems = activeTab === 'eligible' ? eligible : activeTab === 'pending' ? pending : received;
  const activeConf = TABS.find((t) => t.key === activeTab)!;

  return (
    <View style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <Header title="My Allocations" />

      {/* Summary Strip */}
      <View style={styles.summaryStrip}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryNum}>{mockAllocations.length}</Text>
          <Text style={styles.summaryLbl}>Total</Text>
        </View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryItem}>
          <Text style={styles.summaryNum}>{eligible.length}</Text>
          <Text style={styles.summaryLbl}>Eligible</Text>
        </View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryItem}>
          <Text style={styles.summaryNum}>{pending.length}</Text>
          <Text style={styles.summaryLbl}>Pending</Text>
        </View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryItem}>
          <Text style={styles.summaryNum}>{received.length}</Text>
          <Text style={styles.summaryLbl}>Received</Text>
        </View>
      </View>

      {/* State Tabs */}
      <View style={styles.tabsContainer}>
        {TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          const Icon = tab.icon;
          return (
            <TouchableOpacity
              key={tab.key}
              onPress={() => setActiveTab(tab.key)}
              activeOpacity={0.8}
              style={[
                styles.tab,
                isActive && { backgroundColor: tab.color, borderColor: tab.color },
              ]}
            >
              <Icon size={15} color={isActive ? '#ffffff' : tab.color} />
              <View style={{ alignItems: 'center' }}>
                <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                  {tab.label}
                </Text>
                <Text style={[styles.tabSubLabel, isActive && styles.tabSubLabelActive]}>
                  {tab.sublabel}
                </Text>
              </View>
              {counts[tab.key] > 0 && (
                <View style={[styles.tabBadge, { backgroundColor: isActive ? 'rgba(255,255,255,0.3)' : tab.bg }]}>
                  <Text style={[styles.tabBadgeText, { color: isActive ? '#ffffff' : tab.color }]}>
                    {counts[tab.key]}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Tab Description */}
      <View style={[styles.tabDescBanner, { backgroundColor: activeConf.bg }]}>
        <activeConf.icon size={14} color={activeConf.color} />
        <Text style={[styles.tabDescText, { color: activeConf.color }]}>
          {activeTab === 'eligible'
            ? 'Programs you qualify for — not yet scheduled or released.'
            : activeTab === 'pending'
            ? 'Assistance assigned to you — scheduled but not yet claimed.'
            : 'Assistance you have successfully received — full history.'}
        </Text>
      </View>

      {/* Content */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {activeItems.length === 0 ? (
          <View style={styles.emptyState}>
            <activeConf.icon size={38} color="#d1d5db" />
            <Text style={styles.emptyTitle}>No records</Text>
            <Text style={styles.emptySubtitle}>
              {activeTab === 'eligible'
                ? 'You have no eligible allocations at this time.'
                : activeTab === 'pending'
                ? 'No pending allocations to claim.'
                : 'No received allocations on record.'}
            </Text>
          </View>
        ) : (
          activeItems.map((item) =>
            activeTab === 'eligible' ? (
              <EligibleCard key={item.id} item={item} />
            ) : activeTab === 'pending' ? (
              <PendingCard key={item.id} item={item} />
            ) : (
              <ReceivedCard key={item.id} item={item} />
            )
          )
        )}
        <View style={{ height: 20 }} />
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
  },
  summaryItem: { alignItems: 'center', flex: 1 },
  summaryNum: { color: '#ffffff', fontSize: 17, fontWeight: '700' },
  summaryLbl: { color: 'rgba(255,255,255,0.8)', fontSize: 10, marginTop: 1 },
  summaryDivider: { width: 1, height: 26, backgroundColor: 'rgba(255,255,255,0.3)' },

  /* State Tabs */
  tabsContainer: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 4,
    backgroundColor: '#ffffff',
  },
  tab: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 6,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#e5e7eb',
    backgroundColor: '#ffffff',
    gap: 4,
    minHeight: 72,
    justifyContent: 'center',
  },
  tabLabel: { color: '#374151', fontSize: 12, fontWeight: '700', textAlign: 'center' },
  tabLabelActive: { color: '#ffffff' },
  tabSubLabel: { color: '#9ca3af', fontSize: 9, textAlign: 'center' },
  tabSubLabelActive: { color: 'rgba(255,255,255,0.85)' },
  tabBadge: {
    borderRadius: 10,
    paddingHorizontal: 7,
    paddingVertical: 2,
    marginTop: 2,
  },
  tabBadgeText: { fontSize: 11, fontWeight: '700' },

  /* Tab description banner */
  tabDescBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginHorizontal: 14,
    marginTop: 10,
    borderRadius: 8,
  },
  tabDescText: { fontSize: 12, flex: 1 },

  /* Scroll */
  scrollContent: { padding: 14, gap: 10, paddingBottom: 32 },

  /* Alloc Card */
  allocCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
    gap: 6,
  },
  cardTopRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  typePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
  },
  typePillText: { fontSize: 11, fontWeight: '700' },

  /* State badges */
  eligibleBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#ecfeff', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
  eligibleBadgeText: { color: '#0891b2', fontSize: 11, fontWeight: '600' },
  pendingBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#fffbeb', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
  pendingBadgeText: { color: '#d97706', fontSize: 11, fontWeight: '600' },
  receivedBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#f0fdf4', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
  receivedBadgeText: { color: '#16a34a', fontSize: 11, fontWeight: '600' },

  programName: { color: '#111827', fontSize: 14, fontWeight: '700' },
  sourceText: { color: '#6b7280', fontSize: 11 },
  divider: { height: 1, backgroundColor: '#f3f4f6' },

  infoRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 7 },
  infoText: { color: '#374151', fontSize: 12, flex: 1 },

  /* Eligibility basis */
  basisBox: {
    backgroundColor: '#ecfeff',
    borderRadius: 8,
    padding: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#0891b2',
  },
  basisLabel: { color: '#0891b2', fontSize: 10, fontWeight: '700', letterSpacing: 0.5, marginBottom: 3 },
  basisText: { color: '#1e3a5f', fontSize: 11 },

  /* Notes */
  notesBox: {
    backgroundColor: '#fffbeb',
    borderRadius: 8,
    padding: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#d97706',
  },
  notesText: { color: '#78350f', fontSize: 11 },

  expectedRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  expectedText: { color: '#9ca3af', fontSize: 11 },

  /* Empty */
  emptyState: { alignItems: 'center', paddingVertical: 48, gap: 10 },
  emptyTitle: { color: '#9ca3af', fontSize: 16, fontWeight: '600' },
  emptySubtitle: { color: '#d1d5db', fontSize: 13, textAlign: 'center', paddingHorizontal: 24 },
});
