import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FilterIcon, SearchIcon } from '@/components/verirent/icons';
import { PrimaryButton, SecondaryButton } from '@/components/verirent/ui';
import { V, VFonts } from '@/constants/veri-theme';

const NEARBY = ['Ikoyi · 34', 'Victoria Island · 51', 'Oniru · 22'];

export default function NoResults() {
  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <View style={styles.searchRow}>
        <View style={styles.searchField}>
          <SearchIcon />
          <Text style={styles.searchText}>Banana Island</Text>
        </View>
        <Pressable onPress={() => router.push('/filters')} style={styles.filterBtn}>
          <FilterIcon />
        </Pressable>
      </View>

      <View style={styles.center}>
        <View style={styles.iconCircle}>
          <SearchIcon size={30} />
        </View>
        <Text style={styles.heading}>No verified homes match{'\n'}these filters</Text>
        <Text style={styles.body}>
          There are 9 homes in Banana Island within your budget, but none have completed all five checks yet.
        </Text>
        <PrimaryButton label="Include in-progress listings" onPress={() => router.push('/(tabs)/explore')} style={styles.fullBtn} />
        <SecondaryButton label="Adjust filters" onPress={() => router.push('/filters')} style={styles.fullBtn} />

        <View style={styles.nearbyCard}>
          <Text style={styles.nearbyLabel}>Try nearby</Text>
          <View style={styles.nearbyRow}>
            {NEARBY.map((n) => (
              <View key={n} style={styles.nearbyChip}>
                <Text style={styles.nearbyChipText}>{n}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: V.bg, paddingTop: 6 },
  searchRow: { paddingHorizontal: 20, flexDirection: 'row', gap: 10, alignItems: 'center' },
  searchField: { flex: 1, height: 48, borderRadius: 14, backgroundColor: '#fff', borderWidth: 1, borderColor: V.line, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14 },
  searchText: { fontFamily: VFonts.sans600, fontSize: 13.5, color: V.ink },
  filterBtn: { width: 48, height: 48, borderRadius: 14, backgroundColor: V.g900, alignItems: 'center', justifyContent: 'center' },
  center: { marginTop: 80, paddingHorizontal: 34, alignItems: 'center' },
  iconCircle: { width: 78, height: 78, borderRadius: 26, backgroundColor: '#E9EDEA', alignItems: 'center', justifyContent: 'center' },
  heading: { marginTop: 22, fontFamily: VFonts.sans700, fontSize: 19, lineHeight: 25, color: V.ink, textAlign: 'center' },
  body: { marginTop: 10, fontFamily: VFonts.sans400, fontSize: 13.5, lineHeight: 22, color: V.ink2, textAlign: 'center' },
  fullBtn: { marginTop: 12, width: '100%' },
  nearbyCard: { marginTop: 14, padding: 16, borderRadius: 14, backgroundColor: '#fff', borderWidth: 1, borderColor: V.line, width: '100%' },
  nearbyLabel: { fontFamily: VFonts.mono600, fontSize: 10, letterSpacing: 1.4, textTransform: 'uppercase', color: V.ink2 },
  nearbyRow: { marginTop: 10, flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  nearbyChip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, backgroundColor: V.bg },
  nearbyChipText: { fontFamily: VFonts.sans600, fontSize: 12, color: V.ink },
});
