import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PlaceholderBlock, PrimaryButton } from '@/components/verirent/ui';
import { V, VFonts } from '@/constants/veri-theme';

export default function Onboarding1() {
  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <View style={styles.skipRow}>
        <Pressable onPress={() => router.push('/signup')}>
          <Text style={styles.skip}>Skip</Text>
        </Pressable>
      </View>

      <View style={styles.imageBox}>
        <PlaceholderBlock style={StyleSheet.absoluteFillObject} />
        <View style={styles.priceCard}>
          <Text style={styles.priceCardLabel}>LEKKI PHASE 1</Text>
          <Text style={styles.priceCardValue}>
            ₦4.2M<Text style={styles.priceCardUnit}>/yr</Text>
          </Text>
        </View>
        <Text style={styles.imageCaption}>Property photo</Text>
      </View>

      <Text style={styles.heading}>Discover better{'\n'}properties</Text>
      <Text style={styles.body}>
        Real listings across Lagos with real prices, filtered the way people actually search — by area, budget and
        what&apos;s already been checked.
      </Text>

      <View style={styles.spacer} />

      <View style={styles.footerRow}>
        <View style={styles.dots}>
          <View style={[styles.dot, styles.dotActive]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
        <PrimaryButton label="Next" onPress={() => router.push('/ob2')} style={styles.nextBtn} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 24, paddingTop: 8, paddingBottom: 16 },
  skipRow: { alignItems: 'flex-end' },
  skip: { fontFamily: VFonts.sans600, fontSize: 13, color: V.ink2, padding: 8 },
  imageBox: {
    marginTop: 8,
    height: 300,
    borderRadius: 24,
    overflow: 'hidden',
    justifyContent: 'flex-end',
    padding: 16,
  },
  priceCard: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  priceCardLabel: { fontFamily: VFonts.mono600, fontSize: 9, letterSpacing: 1, color: V.ink2 },
  priceCardValue: { marginTop: 6, fontFamily: VFonts.sans700, fontSize: 13, color: V.ink },
  priceCardUnit: { fontFamily: VFonts.sans500, color: V.ink2 },
  imageCaption: {
    alignSelf: 'flex-start',
    fontFamily: VFonts.mono500,
    fontSize: 10,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: '#6C7B74',
    backgroundColor: 'rgba(255,255,255,.8)',
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 7,
  },
  heading: { marginTop: 28, fontFamily: VFonts.sans700, fontSize: 26, lineHeight: 31, letterSpacing: -0.5, color: V.ink },
  body: { marginTop: 12, fontFamily: VFonts.sans400, fontSize: 15, lineHeight: 24, color: V.ink2 },
  spacer: { flex: 1 },
  footerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  dots: { flexDirection: 'row', gap: 6 },
  dot: { width: 8, height: 5, borderRadius: 3, backgroundColor: '#D6DED9' },
  dotActive: { width: 22, backgroundColor: V.g700 },
  nextBtn: { paddingHorizontal: 28, width: undefined, height: 52 },
});
