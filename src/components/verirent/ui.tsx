import { Pressable, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

import { V, VFonts } from '@/constants/veri-theme';

export function PrimaryButton({
  label,
  onPress,
  style,
}: {
  label: string;
  onPress?: () => void;
  style?: object;
}) {
  return (
    <Pressable onPress={onPress} style={[styles.primaryBtn, style]}>
      <Text style={styles.primaryBtnText}>{label}</Text>
    </Pressable>
  );
}

export function SecondaryButton({
  label,
  onPress,
  style,
}: {
  label: string;
  onPress?: () => void;
  style?: object;
}) {
  return (
    <Pressable onPress={onPress} style={[styles.secondaryBtn, style]}>
      <Text style={styles.secondaryBtnText}>{label}</Text>
    </Pressable>
  );
}

export function TextField({
  label,
  ...inputProps
}: { label: string } & TextInputProps) {
  return (
    <View>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput placeholderTextColor={V.ink3} style={styles.input} {...inputProps} />
    </View>
  );
}

export function VerimarkBadge({
  checked,
  total = 5,
  label,
  dark = true,
}: {
  checked: number;
  total?: number;
  label: string;
  dark?: boolean;
}) {
  return (
    <View style={[styles.verimarkPill, dark ? styles.verimarkPillDark : styles.verimarkPillLight]}>
      <View style={styles.verimarkDots}>
        {Array.from({ length: total }).map((_, i) => (
          <View
            key={i}
            style={[
              styles.verimarkDot,
              { backgroundColor: i < checked ? V.y : dark ? 'rgba(255,255,255,.3)' : V.line },
            ]}
          />
        ))}
      </View>
      <Text style={[styles.verimarkLabel, { color: dark ? '#fff' : V.ink }]}>{label}</Text>
    </View>
  );
}

export function PlaceholderBlock({ style, alt = 'a' }: { style?: object; alt?: 'a' | 'b' }) {
  return <View style={[styles.placeholder, alt === 'b' && styles.placeholderB, style]} />;
}

export function Chip({
  label,
  active,
  onPress,
}: {
  label: string;
  active?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, active ? styles.chipActive : styles.chipInactive]}>
      <Text style={[styles.chipText, { color: active ? '#fff' : V.ink }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  primaryBtn: {
    height: 54,
    borderRadius: 15,
    backgroundColor: V.g700,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: { color: '#fff', fontFamily: VFonts.sans700, fontSize: 15 },
  secondaryBtn: {
    height: 54,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#D6DED9',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: { color: V.ink, fontFamily: VFonts.sans600, fontSize: 15 },
  fieldLabel: { fontFamily: VFonts.sans600, fontSize: 11, color: V.ink2, marginBottom: 7 },
  input: {
    height: 52,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#D6DED9',
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    fontFamily: VFonts.sans500,
    fontSize: 14.5,
    color: V.ink,
  },
  verimarkPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: 9,
    paddingHorizontal: 9,
    paddingVertical: 6,
    alignSelf: 'flex-start',
  },
  verimarkPillDark: { backgroundColor: V.g900 },
  verimarkPillLight: { backgroundColor: 'rgba(255,255,255,.95)' },
  verimarkDots: { flexDirection: 'row', gap: 2 },
  verimarkDot: { width: 5, height: 5, borderRadius: 1 },
  verimarkLabel: { fontFamily: VFonts.mono600, fontSize: 9, letterSpacing: 1 },
  placeholder: {
    backgroundColor: '#DDE7E1',
  },
  placeholderB: {
    backgroundColor: '#E2E0D6',
  },
  chip: {
    height: 34,
    paddingHorizontal: 13,
    borderRadius: 10,
    justifyContent: 'center',
    borderWidth: 1,
  },
  chipActive: { backgroundColor: V.g100, borderColor: '#BFDCCE' },
  chipInactive: { backgroundColor: '#fff', borderColor: V.line },
  chipText: { fontFamily: VFonts.sans600, fontSize: 12 },
});
