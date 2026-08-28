import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CheckIcon } from '@/components/verirent/icons';
import { PrimaryButton, SecondaryButton } from '@/components/verirent/ui';
import { V, VFonts } from '@/constants/veri-theme';

const PROPERTY_TYPES = ['Apartment', 'Duplex', 'Terrace', 'Self-contain', 'Bungalow'];
const AMENITIES = ['Serviced', '24hr power', 'Borehole water', 'Parking', 'Estate security'];
const BEDROOMS = ['1', '2', '3', '4+'];
const BATHROOMS = ['1', '2', '3+'];

export default function Filters() {
  const [propertyType, setPropertyType] = useState('Apartment');
  const [bedrooms, setBedrooms] = useState('2');
  const [bathrooms, setBathrooms] = useState<string | null>(null);
  const [amenities, setAmenities] = useState<string[]>(['Serviced']);
  const [verifiedOnly, setVerifiedOnly] = useState(true);

  const toggleAmenity = (a: string) =>
    setAmenities((cur) => (cur.includes(a) ? cur.filter((x) => x !== a) : [...cur, a]));

  return (
    <SafeAreaView style={styles.root} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.handle} />
        <View style={styles.headerRow}>
          <Text style={styles.title}>Filters</Text>
          <Text style={styles.reset}>Reset</Text>
        </View>

        <Text style={styles.sectionLabel}>Verification status</Text>
        <View style={styles.optionStack}>
          <Pressable onPress={() => setVerifiedOnly(true)} style={[styles.option, verifiedOnly && styles.optionSelected]}>
            <View style={[styles.optionCheck, verifiedOnly && styles.optionCheckOn]}>{verifiedOnly && <CheckIcon size={10} />}</View>
            <View style={{ flex: 1 }}>
              <Text style={styles.optionTitle}>Fully verified only</Text>
              <Text style={styles.optionNote}>All 5 checks complete</Text>
            </View>
          </Pressable>
          <Pressable onPress={() => setVerifiedOnly(false)} style={[styles.option, !verifiedOnly && styles.optionSelected]}>
            <View style={[styles.optionCheck, !verifiedOnly && styles.optionCheckOn]}>{!verifiedOnly && <CheckIcon size={10} />}</View>
            <View style={{ flex: 1 }}>
              <Text style={styles.optionTitle}>Include in-progress</Text>
              <Text style={styles.optionNote}>At least owner + identity checked</Text>
            </View>
          </Pressable>
        </View>

        <Text style={styles.sectionLabel}>Annual rent</Text>
        <View style={styles.rentRow}>
          <Text style={styles.rentValue}>₦2,000,000</Text>
          <Text style={styles.rentTo}>to</Text>
          <Text style={styles.rentValue}>₦6,000,000</Text>
        </View>
        <View style={styles.slider}>
          <View style={styles.sliderFill} />
          <View style={[styles.sliderKnob, { left: '14%' }]} />
          <View style={[styles.sliderKnob, { left: '64%' }]} />
        </View>

        <Text style={styles.sectionLabel}>Property type</Text>
        <View style={styles.wrapRow}>
          {PROPERTY_TYPES.map((t) => (
            <Pressable key={t} onPress={() => setPropertyType(t)} style={[styles.typeChip, propertyType === t && styles.typeChipActive]}>
              <Text style={[styles.typeChipText, { color: propertyType === t ? '#fff' : V.ink }]}>{t}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.twoCol}>
          <View style={{ flex: 1 }}>
            <Text style={styles.sectionLabel}>Bedrooms</Text>
            <View style={styles.numberRow}>
              {BEDROOMS.map((b) => (
                <Pressable key={b} onPress={() => setBedrooms(b)} style={[styles.numberBox, bedrooms === b && styles.numberBoxActive]}>
                  <Text style={[styles.numberText, { color: bedrooms === b ? '#fff' : V.ink }]}>{b}</Text>
                </Pressable>
              ))}
            </View>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.sectionLabel}>Bathrooms</Text>
            <View style={styles.numberRow}>
              {BATHROOMS.map((b) => (
                <Pressable key={b} onPress={() => setBathrooms(b)} style={[styles.numberBox, bathrooms === b && styles.numberBoxActive]}>
                  <Text style={[styles.numberText, { color: bathrooms === b ? '#fff' : V.ink }]}>{b}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        </View>

        <Text style={styles.sectionLabel}>Amenities</Text>
        <View style={styles.wrapRow}>
          {AMENITIES.map((a) => {
            const on = amenities.includes(a);
            return (
              <Pressable key={a} onPress={() => toggleAmenity(a)} style={[styles.amenityChip, on && styles.amenityChipActive]}>
                <Text style={[styles.amenityChipText, { color: on ? V.g700 : V.ink }]}>{a}</Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.footerRow}>
          <SecondaryButton label="Cancel" onPress={() => router.back()} style={styles.cancelBtn} />
          <PrimaryButton label="Show 128 homes" onPress={() => router.replace('/(tabs)/explore')} style={{ flex: 1 }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff' },
  scroll: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 28 },
  handle: { width: 40, height: 4, borderRadius: 2, backgroundColor: '#D6DED9', alignSelf: 'center', marginBottom: 16 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontFamily: VFonts.sans700, fontSize: 19, letterSpacing: -0.3, color: V.ink },
  reset: { fontFamily: VFonts.sans600, fontSize: 12.5, color: V.g700 },
  sectionLabel: { marginTop: 22, fontFamily: VFonts.mono600, fontSize: 10, letterSpacing: 1.4, textTransform: 'uppercase', color: V.ink2 },
  optionStack: { marginTop: 10, gap: 8 },
  option: { flexDirection: 'row', alignItems: 'center', gap: 11, paddingHorizontal: 14, paddingVertical: 13, borderRadius: 13, borderWidth: 1, borderColor: V.line },
  optionSelected: { borderWidth: 1.5, borderColor: V.g700, backgroundColor: V.g100 },
  optionCheck: { width: 18, height: 18, borderRadius: 6, borderWidth: 1.5, borderColor: '#C7D0CB' },
  optionCheckOn: { backgroundColor: V.g700, borderColor: V.g700, alignItems: 'center', justifyContent: 'center' },
  optionTitle: { fontFamily: VFonts.sans600, fontSize: 13, color: V.ink },
  optionNote: { marginTop: 4, fontFamily: VFonts.sans400, fontSize: 11, color: V.ink2 },
  rentRow: { marginTop: 14, flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  rentValue: { fontFamily: VFonts.sans700, fontSize: 14, color: V.ink },
  rentTo: { fontFamily: VFonts.sans500, fontSize: 12, color: V.ink2 },
  slider: { marginTop: 12, height: 20, justifyContent: 'center' },
  sliderFill: { position: 'absolute', left: '14%', right: '36%', height: 4, borderRadius: 2, backgroundColor: V.g700 },
  sliderKnob: { position: 'absolute', width: 20, height: 20, borderRadius: 10, backgroundColor: '#fff', borderWidth: 2.5, borderColor: V.g700, marginLeft: -10 },
  wrapRow: { marginTop: 10, flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  typeChip: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 11, backgroundColor: '#fff', borderWidth: 1, borderColor: V.line },
  typeChipActive: { backgroundColor: V.g700, borderColor: V.g700 },
  typeChipText: { fontFamily: VFonts.sans600, fontSize: 12.5 },
  twoCol: { marginTop: 0, flexDirection: 'row', gap: 24 },
  numberRow: { marginTop: 10, flexDirection: 'row', gap: 6 },
  numberBox: { flex: 1, height: 40, borderRadius: 11, borderWidth: 1, borderColor: V.line, alignItems: 'center', justifyContent: 'center' },
  numberBoxActive: { backgroundColor: V.g700, borderColor: V.g700 },
  numberText: { fontFamily: VFonts.sans600, fontSize: 12.5 },
  amenityChip: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 11, backgroundColor: '#fff', borderWidth: 1, borderColor: V.line },
  amenityChipActive: { backgroundColor: V.g100 },
  amenityChipText: { fontFamily: VFonts.sans600, fontSize: 12.5 },
  footerRow: { marginTop: 26, flexDirection: 'row', gap: 10 },
  cancelBtn: { width: 112, flex: undefined },
});
