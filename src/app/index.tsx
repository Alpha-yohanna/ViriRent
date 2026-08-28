import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '@/components/verirent/ui';
import { V, VFonts } from '@/constants/veri-theme';

export default function Splash() {
  return (
    <View style={styles.root}>
      <View style={styles.circleTop} />
      <View style={styles.circleBottom} />
      <SafeAreaView style={styles.content} edges={['top', 'bottom']}>
        <View style={styles.brand}>
          <View style={styles.mark}>
            <Text style={styles.markText}>V</Text>
          </View>
          <Text style={styles.brandName}>VeriRent</Text>
          <Text style={styles.tagline}>Rent with confidence.</Text>
          <View style={styles.dashes}>
            {[1, 1, 1, 0, 0].map((on, i) => (
              <View key={i} style={[styles.dash, { backgroundColor: on ? V.y : '#4E7466' }]} />
            ))}
          </View>
          <Text style={styles.caption}>The VeriMark · 5 checks</Text>
        </View>
        <View style={styles.footer}>
          <Text style={styles.footerCaption}>Verify before you pay</Text>
          <PrimaryButton
            label="Get started"
            onPress={() => router.push('/ob1')}
            style={{ backgroundColor: V.y }}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: V.g900, overflow: 'hidden' },
  circleTop: {
    position: 'absolute',
    top: -90,
    right: -90,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: V.g700,
    opacity: 0.55,
  },
  circleBottom: {
    position: 'absolute',
    bottom: 120,
    left: -70,
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: V.g600,
    opacity: 0.35,
  },
  content: { flex: 1, justifyContent: 'space-between', paddingHorizontal: 32, paddingBottom: 24 },
  brand: { marginTop: 'auto' },
  mark: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: V.y,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markText: { fontFamily: VFonts.sans800, fontSize: 34, color: V.g900 },
  brandName: { marginTop: 26, fontFamily: VFonts.sans800, fontSize: 40, color: '#fff', letterSpacing: -1 },
  tagline: { marginTop: 12, fontFamily: VFonts.sans500, fontSize: 17, color: '#9DBDB1' },
  dashes: { marginTop: 30, flexDirection: 'row', gap: 4 },
  dash: { width: 26, height: 6, borderRadius: 3 },
  caption: { marginTop: 12, fontFamily: VFonts.mono500, fontSize: 10, letterSpacing: 1.6, textTransform: 'uppercase', color: '#6E9285' },
  footer: { gap: 16, paddingBottom: 20 },
  footerCaption: { fontFamily: VFonts.mono500, fontSize: 12, letterSpacing: 1.2, textTransform: 'uppercase', color: '#6E9285' },
});
