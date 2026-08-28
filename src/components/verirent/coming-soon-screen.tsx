import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BackIcon } from '@/components/verirent/icons';
import { V, VFonts } from '@/constants/veri-theme';

export function ComingSoonScreen({
  title,
  note,
  showBack = true,
}: {
  title: string;
  note: string;
  showBack?: boolean;
}) {
  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      {showBack && (
        <Pressable onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} style={styles.backBtn}>
          <BackIcon />
        </Pressable>
      )}
      <View style={styles.center}>
        <View style={styles.badge}>
          <View style={styles.dots}>
            {Array.from({ length: 5 }).map((_, i) => (
              <View key={i} style={[styles.dot, { backgroundColor: i < 2 ? V.y : '#39584C' }]} />
            ))}
          </View>
        </View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.note}>{note}</Text>
        <Text style={styles.tag}>Not yet designed · queued for the next design pass</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff' },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: V.line,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 20,
    marginTop: 12,
  },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 34, gap: 14 },
  badge: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: V.g900,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dots: { flexDirection: 'row', gap: 3 },
  dot: { width: 14, height: 4, borderRadius: 2 },
  title: { fontFamily: VFonts.sans700, fontSize: 19, color: V.ink, textAlign: 'center' },
  note: { fontFamily: VFonts.sans400, fontSize: 13.5, color: V.ink2, textAlign: 'center', lineHeight: 21 },
  tag: {
    marginTop: 8,
    fontFamily: VFonts.mono500,
    fontSize: 10,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: V.ink3,
    textAlign: 'center',
  },
});
