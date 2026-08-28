import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '@/components/verirent/ui';
import { V, VFonts } from '@/constants/veri-theme';

function ReportRow({ label, status }: { label: string; status: 'CHECKED' | 'PENDING' }) {
  return (
    <View style={styles.reportRow}>
      <Text style={styles.reportLabel}>{label}</Text>
      <Text style={[styles.reportStatus, { color: status === 'CHECKED' ? V.g600 : '#9A7B12' }]}>{status}</Text>
    </View>
  );
}

export default function Onboarding2() {
  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <View style={styles.skipRow}>
        <Pressable onPress={() => router.push('/signup')}>
          <Text style={styles.skip}>Skip</Text>
        </Pressable>
      </View>

      <View style={styles.reportBox}>
        <Text style={styles.reportTitle}>VeriMark report</Text>
        <ReportRow label="Ownership documents" status="CHECKED" />
        <ReportRow label="Agent identity" status="CHECKED" />
        <ReportRow label="Physical inspection" status="PENDING" />
      </View>

      <Text style={styles.heading}>Verify before{'\n'}you pay</Text>
      <Text style={styles.body}>
        Every listing shows exactly which checks we&apos;ve completed, who completed them and when — so you always
        know what you&apos;re dealing with.
      </Text>

      <View style={styles.spacer} />

      <View style={styles.footerRow}>
        <View style={styles.dots}>
          <View style={styles.dot} />
          <View style={[styles.dot, styles.dotActive]} />
          <View style={styles.dot} />
        </View>
        <PrimaryButton label="Next" onPress={() => router.push('/ob3')} style={styles.nextBtn} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 24, paddingTop: 8, paddingBottom: 16 },
  skipRow: { alignItems: 'flex-end' },
  skip: { fontFamily: VFonts.sans600, fontSize: 13, color: V.ink2, padding: 8 },
  reportBox: { marginTop: 8, height: 300, borderRadius: 24, backgroundColor: V.g100, justifyContent: 'center', gap: 12, padding: 26 },
  reportTitle: { fontFamily: VFonts.mono600, fontSize: 9.5, letterSpacing: 1.4, textTransform: 'uppercase', color: V.g700 },
  reportRow: {
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  reportLabel: { fontFamily: VFonts.sans600, fontSize: 13, color: V.ink },
  reportStatus: { fontFamily: VFonts.mono600, fontSize: 10, letterSpacing: 1 },
  heading: { marginTop: 28, fontFamily: VFonts.sans700, fontSize: 26, lineHeight: 31, letterSpacing: -0.5, color: V.ink },
  body: { marginTop: 12, fontFamily: VFonts.sans400, fontSize: 15, lineHeight: 24, color: V.ink2 },
  spacer: { flex: 1 },
  footerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  dots: { flexDirection: 'row', gap: 6 },
  dot: { width: 8, height: 5, borderRadius: 3, backgroundColor: '#D6DED9' },
  dotActive: { width: 22, backgroundColor: V.g700 },
  nextBtn: { paddingHorizontal: 28, width: undefined, height: 52 },
});
