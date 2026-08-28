import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BellIcon, FilterIcon, HeartIcon, SearchIcon } from '@/components/verirent/icons';
import { PlaceholderBlock, VerimarkBadge } from '@/components/verirent/ui';
import { V, VFonts } from '@/constants/veri-theme';

const CATEGORIES = ['All', 'Apartments', 'Duplexes', 'Self-contain', 'Shortlet'];

const VERIFIED_CARDS = [
  { title: '2-Bed Apartment, Ikate', area: 'Ikate Elegushi, Lekki', beds: '2 beds', baths: '2 baths', furn: 'Furnished', price: '₦4,200,000', id: 'p1' },
  { title: '3-Bed Terrace, Yaba', area: 'Alagomeji, Yaba', beds: '3 beds', baths: '3 baths', furn: 'Unfurnished', price: '₦5,800,000', id: 'p2' },
];

const RECOMMENDED = [
  { title: 'Mini Flat, Ikeja GRA', area: 'Oduduwa Way, Ikeja GRA', price: '₦2,400,000', spec: '1 bed · 1 bath', checked: 3, label: '3/5 CHECKED', clickable: true },
  { title: 'Studio Apartment, Surulere', area: 'Bode Thomas, Surulere', price: '₦1,750,000', spec: 'Studio · 1 bath', checked: 5, label: 'VERIFIED 5/5', clickable: false },
];

const RECENT = [
  { name: 'Chevron Drive', price: '₦3.6M/yr' },
  { name: 'Admiralty Way', price: '₦6.1M/yr' },
  { name: 'Awolowo Road', price: '₦4.9M/yr' },
];

export default function Home() {
  const [fav, setFav] = useState<Record<string, boolean>>({ p2: true });

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.headerRow}>
          <View style={styles.headerLeft}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>AO</Text>
            </View>
            <View>
              <Text style={styles.hi}>Hi, Amaka</Text>
              <View style={styles.locationRow}>
                <View style={styles.locationDot} />
                <Text style={styles.locationText}>Lekki, Lagos</Text>
              </View>
            </View>
          </View>
          <Pressable onPress={() => router.push('/notifs')} style={styles.bellBtn}>
            <BellIcon />
            <View style={styles.bellDot} />
          </Pressable>
        </View>

        <Pressable onPress={() => router.push('/(tabs)/explore')} style={styles.searchBar}>
          <SearchIcon />
          <Text style={styles.searchPlaceholder}>Where do you want to live?</Text>
          <Pressable onPress={() => router.push('/filters')} style={styles.searchFilterBtn}>
            <FilterIcon />
          </Pressable>
        </Pressable>

        <Pressable onPress={() => router.push('/(tabs)/profile')} style={styles.nudge}>
          <View style={styles.nudgeBars}>
            <View style={[styles.nudgeBar, { backgroundColor: V.y }]} />
            <View style={[styles.nudgeBar, { backgroundColor: V.y }]} />
            <View style={[styles.nudgeBar, { backgroundColor: '#39584C' }]} />
          </View>
          <View style={styles.nudgeTextWrap}>
            <Text style={styles.nudgeTitle}>Finish your tenant verification</Text>
            <Text style={styles.nudgeBody}>2 of 3 done — agents respond faster to verified tenants.</Text>
          </View>
          <Text style={styles.nudgeChevron}>›</Text>
        </Pressable>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll} contentContainerStyle={styles.categoryRow}>
          {CATEGORIES.map((c, i) => (
            <View key={c} style={[styles.categoryChip, i === 0 ? styles.categoryChipActive : styles.categoryChipInactive]}>
              <Text style={[styles.categoryChipText, { color: i === 0 ? '#fff' : V.ink }]}>{c}</Text>
            </View>
          ))}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Fully verified</Text>
          <Pressable onPress={() => router.push('/(tabs)/explore')}>
            <Text style={styles.seeAll}>See all</Text>
          </Pressable>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cardScroll} contentContainerStyle={styles.cardScrollContent}>
          {VERIFIED_CARDS.map((c, i) => (
            <Pressable key={c.id} onPress={() => router.push('/detail')} style={styles.gridCard}>
              <View style={styles.gridCardImage}>
                <PlaceholderBlock style={StyleSheet.absoluteFillObject} alt={i === 1 ? 'b' : 'a'} />
                <VerimarkBadge checked={5} label="VERIFIED 5/5" />
                <Pressable
                  onPress={(e) => {
                    e.stopPropagation();
                    setFav((f) => ({ ...f, [c.id]: !f[c.id] }));
                  }}
                  style={styles.favBtn}>
                  <HeartIcon filled={!!fav[c.id]} />
                </Pressable>
              </View>
              <View style={styles.gridCardBody}>
                <Text style={styles.gridCardTitle}>{c.title}</Text>
                <Text style={styles.gridCardArea}>{c.area}</Text>
                <Text style={styles.gridCardSpec}>
                  {c.beds} · {c.baths} · {c.furn}
                </Text>
                <View style={styles.gridCardPriceRow}>
                  <Text style={styles.gridCardPrice}>{c.price}</Text>
                  <Text style={styles.gridCardPriceUnit}> /year</Text>
                </View>
              </View>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recommended for you</Text>
          <Pressable onPress={() => router.push('/(tabs)/explore')}>
            <Text style={styles.seeAll}>See all</Text>
          </Pressable>
        </View>
        <View style={styles.rowCardStack}>
          {RECOMMENDED.map((r, i) => {
            return (
              <Pressable key={i} disabled={!r.clickable} onPress={() => router.push('/detail')} style={styles.rowCard}>
                <PlaceholderBlock style={styles.rowCardImage} alt={i === 1 ? 'b' : 'a'} />
                <View style={styles.rowCardBody}>
                  <View style={styles.rowCardBadgeRow}>
                    <View style={styles.miniDots}>
                      {Array.from({ length: 5 }).map((_, d) => (
                        <View key={d} style={[styles.miniDot, { backgroundColor: d < r.checked ? V.g600 : '#DFE5E1' }]} />
                      ))}
                    </View>
                    <Text style={[styles.rowCardBadgeText, { color: r.checked === 5 ? V.g700 : V.ink2 }]}>{r.label}</Text>
                  </View>
                  <Text style={styles.rowCardTitle}>{r.title}</Text>
                  <Text style={styles.rowCardArea}>{r.area}</Text>
                  <View style={styles.rowCardBottom}>
                    <Text style={styles.rowCardPrice}>
                      {r.price}
                      <Text style={styles.rowCardPriceUnit}>/yr</Text>
                    </Text>
                    <Text style={styles.rowCardSpec}>{r.spec}</Text>
                  </View>
                </View>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recently viewed</Text>
          <Pressable onPress={() => router.push('/(tabs)/saved')}>
            <Text style={styles.seeAll}>Saved (4)</Text>
          </Pressable>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.recentScroll} contentContainerStyle={styles.recentScrollContent}>
          {RECENT.map((r, i) => (
            <View key={r.name} style={styles.recentItem}>
              <PlaceholderBlock style={styles.recentImage} alt={i % 2 ? 'b' : 'a'} />
              <Text style={styles.recentName}>{r.name}</Text>
              <Text style={styles.recentPrice}>{r.price}</Text>
            </View>
          ))}
        </ScrollView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: V.bg },
  scroll: { paddingTop: 6, paddingBottom: 28 },
  headerRow: { paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  avatar: { width: 42, height: 42, borderRadius: 14, backgroundColor: V.g700, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontFamily: VFonts.sans700, fontSize: 15 },
  hi: { fontFamily: VFonts.sans700, fontSize: 15, color: V.ink },
  locationRow: { marginTop: 3, flexDirection: 'row', alignItems: 'center', gap: 5 },
  locationDot: { width: 5, height: 5, borderRadius: 3, backgroundColor: V.g600 },
  locationText: { fontFamily: VFonts.sans500, fontSize: 11.5, color: V.ink2 },
  bellBtn: {
    width: 42,
    height: 42,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: V.line,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellDot: { position: 'absolute', top: 9, right: 10, width: 8, height: 8, borderRadius: 4, backgroundColor: V.y, borderWidth: 2, borderColor: '#fff' },
  searchBar: {
    marginHorizontal: 20,
    marginTop: 18,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: V.line,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    paddingLeft: 16,
    paddingRight: 8,
  },
  searchPlaceholder: { flex: 1, fontFamily: VFonts.sans500, fontSize: 14.5, color: V.ink3 },
  searchFilterBtn: { width: 40, height: 40, borderRadius: 12, backgroundColor: V.g900, alignItems: 'center', justifyContent: 'center' },
  nudge: { marginHorizontal: 20, marginTop: 16, borderRadius: 16, backgroundColor: V.g900, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 14 },
  nudgeBars: { gap: 3 },
  nudgeBar: { width: 30, height: 5, borderRadius: 3 },
  nudgeTextWrap: { flex: 1 },
  nudgeTitle: { fontFamily: VFonts.sans700, fontSize: 13.5, color: '#fff' },
  nudgeBody: { marginTop: 3, fontFamily: VFonts.sans400, fontSize: 11.5, color: '#9DBDB1' },
  nudgeChevron: { color: V.y, fontFamily: VFonts.sans700, fontSize: 16 },
  categoryScroll: { marginTop: 24 },
  categoryRow: { paddingHorizontal: 20, gap: 8 },
  categoryChip: { height: 38, paddingHorizontal: 16, borderRadius: 11, justifyContent: 'center' },
  categoryChipActive: { backgroundColor: V.g700 },
  categoryChipInactive: { backgroundColor: '#fff', borderWidth: 1, borderColor: V.line },
  categoryChipText: { fontFamily: VFonts.sans600, fontSize: 12.5 },
  sectionHeader: { marginTop: 26, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  sectionTitle: { fontFamily: VFonts.sans700, fontSize: 17, letterSpacing: -0.3, color: V.ink },
  seeAll: { fontFamily: VFonts.sans600, fontSize: 12, color: V.g700 },
  cardScroll: { marginTop: 12 },
  cardScrollContent: { paddingHorizontal: 20, gap: 14 },
  gridCard: { width: 262, borderRadius: 18, backgroundColor: '#fff', borderWidth: 1, borderColor: V.line, overflow: 'hidden' },
  gridCardImage: { height: 152, padding: 10, justifyContent: 'flex-end' },
  favBtn: { position: 'absolute', top: 10, right: 10, width: 32, height: 32, borderRadius: 11, backgroundColor: 'rgba(255,255,255,.92)', alignItems: 'center', justifyContent: 'center' },
  gridCardBody: { padding: 14 },
  gridCardTitle: { fontFamily: VFonts.sans700, fontSize: 14.5, color: V.ink },
  gridCardArea: { marginTop: 5, fontFamily: VFonts.sans500, fontSize: 11.5, color: V.ink2 },
  gridCardSpec: { marginTop: 11, fontFamily: VFonts.sans500, fontSize: 11.5, color: V.ink2 },
  gridCardPriceRow: { marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#EFF2F0', flexDirection: 'row', alignItems: 'baseline' },
  gridCardPrice: { fontFamily: VFonts.sans700, fontSize: 17, color: V.g700 },
  gridCardPriceUnit: { fontFamily: VFonts.sans500, fontSize: 11.5, color: V.ink2 },
  rowCardStack: { marginTop: 12, paddingHorizontal: 20, gap: 12 },
  rowCard: { flexDirection: 'row', gap: 12, backgroundColor: '#fff', borderWidth: 1, borderColor: V.line, borderRadius: 16, padding: 10 },
  rowCardImage: { width: 96, height: 96, borderRadius: 12 },
  rowCardBody: { flex: 1, paddingVertical: 2 },
  rowCardBadgeRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  miniDots: { flexDirection: 'row', gap: 2 },
  miniDot: { width: 5, height: 5, borderRadius: 1 },
  rowCardBadgeText: { fontFamily: VFonts.mono600, fontSize: 9, letterSpacing: 1 },
  rowCardTitle: { marginTop: 7, fontFamily: VFonts.sans700, fontSize: 14, color: V.ink },
  rowCardArea: { marginTop: 4, fontFamily: VFonts.sans500, fontSize: 11.5, color: V.ink2 },
  rowCardBottom: { marginTop: 9, flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  rowCardPrice: { fontFamily: VFonts.sans700, fontSize: 15, color: V.g700 },
  rowCardPriceUnit: { fontFamily: VFonts.sans500, fontSize: 11, color: V.ink2 },
  rowCardSpec: { fontFamily: VFonts.sans500, fontSize: 11, color: V.ink2 },
  recentScroll: { marginTop: 12 },
  recentScrollContent: { paddingHorizontal: 20, gap: 10 },
  recentItem: { width: 118 },
  recentImage: { height: 82, borderRadius: 12 },
  recentName: { marginTop: 7, fontFamily: VFonts.sans600, fontSize: 11.5, color: V.ink },
  recentPrice: { marginTop: 2, fontFamily: VFonts.sans500, fontSize: 10.5, color: V.ink2 },
});
