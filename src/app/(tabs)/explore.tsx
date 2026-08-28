import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FilterIcon, SearchIcon } from '@/components/verirent/icons';
import { PlaceholderBlock, VerimarkBadge } from '@/components/verirent/ui';
import { V, VFonts } from '@/constants/veri-theme';

const ACTIVE_FILTERS = ['Verified only', '₦2M – ₦6M', 'Beds', 'Furnished'];

export default function Explore() {
  const [view, setView] = useState<'List' | 'Map'>('List');

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <View style={styles.searchRow}>
        <View style={styles.searchField}>
          <SearchIcon />
          <Text style={styles.searchText}>Lekki, Lagos</Text>
        </View>
        <Pressable onPress={() => router.push('/filters')} style={styles.filterBtn}>
          <FilterIcon />
          <View style={styles.filterBadge}>
            <Text style={styles.filterBadgeText}>2</Text>
          </View>
        </Pressable>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsScroll} contentContainerStyle={styles.chipsRow}>
        {ACTIVE_FILTERS.map((f, i) => (
          <View key={f} style={i < 2 ? styles.activeChip : styles.plainChip}>
            <Text style={i < 2 ? styles.activeChipText : styles.plainChipText}>{f}</Text>
            {i < 2 && <Text style={styles.chipClose}>✕</Text>}
          </View>
        ))}
      </ScrollView>

      <View style={styles.countRow}>
        <Text style={styles.countText}>
          <Text style={styles.countBold}>128 homes</Text> in Lekki
        </Text>
        <View style={styles.toggle}>
          <Pressable onPress={() => setView('List')} style={[styles.toggleBtn, view === 'List' && styles.toggleBtnActive]}>
            <Text style={[styles.toggleText, { color: view === 'List' ? V.g700 : V.ink2 }]}>List</Text>
          </Pressable>
          <Pressable onPress={() => setView('Map')} style={[styles.toggleBtn, view === 'Map' && styles.toggleBtnActive]}>
            <Text style={[styles.toggleText, { color: view === 'Map' ? V.g700 : V.ink2 }]}>Map</Text>
          </Pressable>
        </View>
      </View>

      {view === 'Map' ? (
        <View style={styles.mapBox}>
          <View style={styles.pin1}>
            <Text style={styles.pinText}>₦4.2M</Text>
          </View>
          <View style={styles.pin2}>
            <Text style={styles.pinText}>₦5.8M</Text>
          </View>
          <View style={styles.pin3}>
            <Text style={styles.pinTextDark}>₦2.4M</Text>
          </View>
          <View style={styles.mapPreviewCard}>
            <PlaceholderBlock style={styles.mapPreviewImage} />
            <View style={{ flex: 1 }}>
              <Text style={styles.mapPreviewBadge}>VERIFIED 5/5</Text>
              <Text style={styles.mapPreviewTitle}>2-Bed Apartment, Ikate</Text>
              <Text style={styles.mapPreviewPrice}>
                ₦4,200,000<Text style={styles.mapPreviewUnit}>/yr</Text>
              </Text>
            </View>
          </View>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.list}>
          <Pressable onPress={() => router.push('/detail')} style={styles.card}>
            <View style={styles.cardImage}>
              <PlaceholderBlock style={StyleSheet.absoluteFillObject} />
              <VerimarkBadge checked={5} label="VERIFIED 5/5" />
              <Text style={styles.photoCount}>1 / 12 PHOTOS</Text>
            </View>
            <View style={styles.cardBody}>
              <View style={styles.cardTopRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>2-Bed Apartment, Ikate</Text>
                  <Text style={styles.cardArea}>Ikate Elegushi, Lekki · 4.2km away</Text>
                </View>
                <Text style={styles.cardPrice}>
                  ₦4.2M<Text style={styles.cardPriceUnit}>/yr</Text>
                </Text>
              </View>
              <View style={styles.tagsRow}>
                <Text style={styles.tag}>2 beds</Text>
                <Text style={styles.tag}>2 baths</Text>
                <Text style={styles.tag}>Furnished</Text>
                <Text style={styles.tagWarn}>Available Sept</Text>
              </View>
            </View>
          </Pressable>

          <View style={styles.card}>
            <View style={[styles.cardImage, { backgroundColor: '#E2E0D6' }]}>
              <VerimarkBadge checked={2} label="2/5 · IN PROGRESS" dark={false} />
            </View>
            <View style={styles.cardBody}>
              <View style={styles.cardTopRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>4-Bed Duplex, Chevron</Text>
                  <Text style={styles.cardArea}>Chevron Drive, Lekki · 6.8km away</Text>
                </View>
                <Text style={styles.cardPrice}>
                  ₦9.5M<Text style={styles.cardPriceUnit}>/yr</Text>
                </Text>
              </View>
              <Text style={styles.caution}>
                Inspection and ownership documents are still being checked. Avoid paying before checks complete.
              </Text>
            </View>
          </View>

          <Pressable onPress={() => router.push('/noresults')} style={styles.previewLink}>
            <Text style={styles.previewLinkText}>Preview the no-results state →</Text>
          </Pressable>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: V.bg, paddingTop: 6 },
  searchRow: { paddingHorizontal: 20, flexDirection: 'row', gap: 10, alignItems: 'center' },
  searchField: { flex: 1, height: 48, borderRadius: 14, backgroundColor: '#fff', borderWidth: 1, borderColor: V.line, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14 },
  searchText: { fontFamily: VFonts.sans600, fontSize: 13.5, color: V.ink },
  filterBtn: { width: 48, height: 48, borderRadius: 14, backgroundColor: V.g900, alignItems: 'center', justifyContent: 'center' },
  filterBadge: { position: 'absolute', top: -4, right: -4, minWidth: 18, height: 18, borderRadius: 9, backgroundColor: V.y, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 },
  filterBadgeText: { color: V.g900, fontFamily: VFonts.sans700, fontSize: 10 },
  chipsScroll: { marginTop: 12 },
  chipsRow: { paddingHorizontal: 20, gap: 8 },
  activeChip: { flexDirection: 'row', alignItems: 'center', gap: 6, height: 34, paddingHorizontal: 13, borderRadius: 10, backgroundColor: V.g100, borderWidth: 1, borderColor: '#BFDCCE' },
  activeChipText: { fontFamily: VFonts.sans600, fontSize: 12, color: V.g700 },
  chipClose: { color: V.g700, opacity: 0.6, fontSize: 11 },
  plainChip: { height: 34, paddingHorizontal: 13, borderRadius: 10, backgroundColor: '#fff', borderWidth: 1, borderColor: V.line, justifyContent: 'center' },
  plainChipText: { fontFamily: VFonts.sans600, fontSize: 12, color: V.ink2 },
  countRow: { marginTop: 16, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  countText: { fontFamily: VFonts.sans600, fontSize: 12.5, color: V.ink2 },
  countBold: { color: V.ink, fontFamily: VFonts.sans700 },
  toggle: { flexDirection: 'row', backgroundColor: '#E9EDEA', borderRadius: 11, padding: 3 },
  toggleBtn: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 9 },
  toggleBtnActive: { backgroundColor: '#fff' },
  toggleText: { fontFamily: VFonts.sans600, fontSize: 12 },
  list: { paddingHorizontal: 20, paddingTop: 14, paddingBottom: 28, gap: 14 },
  card: { borderRadius: 18, backgroundColor: '#fff', borderWidth: 1, borderColor: V.line, overflow: 'hidden' },
  cardImage: { height: 168, backgroundColor: '#DDE7E1', padding: 12, justifyContent: 'space-between' },
  photoCount: { alignSelf: 'flex-start', backgroundColor: 'rgba(255,255,255,.9)', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 5, fontFamily: VFonts.mono500, fontSize: 9, letterSpacing: 0.6, color: V.ink2 },
  cardBody: { padding: 14 },
  cardTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 },
  cardTitle: { fontFamily: VFonts.sans700, fontSize: 15, color: V.ink },
  cardArea: { marginTop: 5, fontFamily: VFonts.sans500, fontSize: 12, color: V.ink2 },
  cardPrice: { fontFamily: VFonts.sans700, fontSize: 14, color: V.g700 },
  cardPriceUnit: { fontFamily: VFonts.sans500, fontSize: 11, color: V.ink2 },
  tagsRow: { marginTop: 12, flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  tag: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 9, backgroundColor: V.bg, fontFamily: VFonts.sans600, fontSize: 11, color: V.ink },
  tagWarn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 9, backgroundColor: V.ys, fontFamily: VFonts.sans600, fontSize: 11, color: V.caution },
  caution: { marginTop: 12, padding: 12, borderRadius: 11, backgroundColor: V.ys, fontFamily: VFonts.sans500, fontSize: 11.5, lineHeight: 17, color: V.caution },
  previewLink: { borderRadius: 18, borderWidth: 1, borderStyle: 'dashed', borderColor: '#D6DED9', padding: 16, alignItems: 'center' },
  previewLinkText: { fontFamily: VFonts.sans600, fontSize: 12.5, color: V.ink2 },
  mapBox: { margin: 20, marginTop: 14, height: 420, borderRadius: 18, backgroundColor: '#E7EDE9', borderWidth: 1, borderColor: V.line, overflow: 'hidden' },
  pin1: { position: 'absolute', top: 70, left: 60, backgroundColor: V.g900, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 7 },
  pin2: { position: 'absolute', top: 190, left: 180, backgroundColor: V.g900, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 7 },
  pin3: { position: 'absolute', top: 300, left: 80, backgroundColor: '#fff', borderRadius: 10, paddingHorizontal: 10, paddingVertical: 7, borderWidth: 1, borderColor: V.line },
  pinText: { color: '#fff', fontFamily: VFonts.sans700, fontSize: 11.5 },
  pinTextDark: { color: V.ink, fontFamily: VFonts.sans700, fontSize: 11.5 },
  mapPreviewCard: { position: 'absolute', bottom: 14, left: 14, right: 14, backgroundColor: '#fff', borderRadius: 14, padding: 10, flexDirection: 'row', gap: 11 },
  mapPreviewImage: { width: 64, height: 64, borderRadius: 10 },
  mapPreviewBadge: { fontFamily: VFonts.mono600, fontSize: 9, letterSpacing: 1, color: V.g700 },
  mapPreviewTitle: { marginTop: 6, fontFamily: VFonts.sans700, fontSize: 13.5, color: V.ink },
  mapPreviewPrice: { marginTop: 6, fontFamily: VFonts.sans700, fontSize: 13, color: V.g700 },
  mapPreviewUnit: { fontFamily: VFonts.sans500, color: V.ink2 },
});
