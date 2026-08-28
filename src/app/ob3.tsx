import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PlaceholderBlock, PrimaryButton, SecondaryButton } from '@/components/verirent/ui';
import { V, VFonts } from '@/constants/veri-theme';

export default function Onboarding3() {
  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <View style={styles.topSpacer} />

      <View style={styles.imageBox}>
        <PlaceholderBlock style={StyleSheet.absoluteFillObject} />
        <View style={styles.verifiedCard}>
          <View style={styles.dashes}>
            {Array.from({ length: 5 }).map((_, i) => (
              <View key={i} style={styles.dash} />
            ))}
          </View>
          <Text style={styles.verifiedTitle}>Fully verified</Text>
          <Text style={styles.verifiedMeta}>5 OF 5 CHECKS · 12 AUG 2026</Text>
        </View>
      </View>

      <Text style={styles.heading}>Rent with{'\n'}confidence</Text>
      <Text style={styles.body}>
        Book inspections, message verified agents and track your application from first viewing to keys in hand.
      </Text>

      <View style={styles.spacer} />

      <View style={styles.actions}>
        <PrimaryButton label="Create an account" onPress={() => router.push('/signup')} />
        <SecondaryButton label="I already have one" onPress={() => router.push('/login')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 24, paddingTop: 8, paddingBottom: 16 },
  topSpacer: { height: 34 },
  imageBox: { marginTop: 8, height: 300, borderRadius: 24, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  verifiedCard: {
    backgroundColor: V.g900,
    borderRadius: 18,
    paddingHorizontal: 20,
    paddingVertical: 18,
    width: 230,
  },
  dashes: { flexDirection: 'row', gap: 3 },
  dash: { width: 20, height: 5, borderRadius: 3, backgroundColor: V.y },
  verifiedTitle: { marginTop: 12, fontFamily: VFonts.sans700, fontSize: 15, color: '#fff' },
  verifiedMeta: { marginTop: 4, fontFamily: VFonts.mono500, fontSize: 10, letterSpacing: 0.8, color: '#9DBDB1' },
  heading: { marginTop: 28, fontFamily: VFonts.sans700, fontSize: 26, lineHeight: 31, letterSpacing: -0.5, color: V.ink },
  body: { marginTop: 12, fontFamily: VFonts.sans400, fontSize: 15, lineHeight: 24, color: V.ink2 },
  spacer: { flex: 1 },
  actions: { gap: 10 },
});
