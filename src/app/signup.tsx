import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BackIcon, CheckIcon } from '@/components/verirent/icons';
import { PrimaryButton, SecondaryButton, TextField } from '@/components/verirent/ui';
import { V, VFonts } from '@/constants/veri-theme';

export default function Signup() {
  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Pressable onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} style={styles.backBtn}>
          <BackIcon />
        </Pressable>

        <Text style={styles.heading}>Create your account</Text>
        <Text style={styles.subtitle}>Takes about a minute. You can verify your identity later.</Text>

        <View style={styles.form}>
          <TextField label="Full name" placeholder="Amaka Obi" />
          <TextField label="Email address" placeholder="amaka@email.com" keyboardType="email-address" autoCapitalize="none" />

          <View>
            <Text style={styles.fieldLabel}>Phone number</Text>
            <View style={styles.phoneRow}>
              <View style={styles.phonePrefix}>
                <Text style={styles.phonePrefixText}>+234</Text>
              </View>
              <TextInput
                placeholder="801 234 5678"
                placeholderTextColor={V.ink3}
                keyboardType="phone-pad"
                style={styles.phoneInput}
              />
            </View>
          </View>

          <View>
            <TextField label="Password" placeholder="At least 8 characters" secureTextEntry />
            <View style={styles.strengthRow}>
              <View style={[styles.strengthBar, { backgroundColor: V.g600 }]} />
              <View style={[styles.strengthBar, { backgroundColor: V.g600 }]} />
              <View style={[styles.strengthBar, { backgroundColor: V.line }]} />
              <Text style={styles.strengthLabel}>GOOD</Text>
            </View>
          </View>

          <TextField label="Confirm password" placeholder="Re-enter password" secureTextEntry />

          <View style={styles.agreeRow}>
            <View style={styles.agreeCheck}>
              <CheckIcon size={11} />
            </View>
            <Text style={styles.agreeText}>
              I agree to VeriRent&apos;s <Text style={styles.link}>Terms of Use</Text> and{' '}
              <Text style={styles.link}>Privacy Policy</Text>.
            </Text>
          </View>

          <PrimaryButton label="Create account" onPress={() => router.replace('/(tabs)/home')} style={{ marginTop: 6 }} />

          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or</Text>
            <View style={styles.dividerLine} />
          </View>

          <SecondaryButton label="Continue with Google" onPress={() => router.replace('/(tabs)/home')} />

          <Pressable onPress={() => router.push('/login')} style={styles.footerRow}>
            <Text style={styles.footerText}>
              Already have an account? <Text style={styles.link}>Log in</Text>
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff' },
  scroll: { paddingHorizontal: 24, paddingTop: 12, paddingBottom: 40 },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: V.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: { marginTop: 22, fontFamily: VFonts.sans700, fontSize: 26, letterSpacing: -0.5, color: V.ink },
  subtitle: { marginTop: 8, fontFamily: VFonts.sans400, fontSize: 14, color: V.ink2 },
  form: { marginTop: 22, gap: 14 },
  fieldLabel: { fontFamily: VFonts.sans600, fontSize: 11, color: V.ink2, marginBottom: 7 },
  phoneRow: { flexDirection: 'row', gap: 8 },
  phonePrefix: {
    width: 82,
    height: 52,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#D6DED9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  phonePrefixText: { fontFamily: VFonts.sans600, fontSize: 14, color: V.ink },
  phoneInput: {
    flex: 1,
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
  strengthRow: { marginTop: 8, flexDirection: 'row', gap: 4, alignItems: 'center' },
  strengthBar: { flex: 1, height: 4, borderRadius: 2 },
  strengthLabel: { fontFamily: VFonts.mono500, fontSize: 10, letterSpacing: 0.8, color: V.ink2, marginLeft: 4 },
  agreeRow: { flexDirection: 'row', gap: 11, alignItems: 'flex-start', marginTop: 2 },
  agreeCheck: {
    width: 20,
    height: 20,
    borderRadius: 6,
    backgroundColor: V.g700,
    alignItems: 'center',
    justifyContent: 'center',
  },
  agreeText: { flex: 1, fontFamily: VFonts.sans400, fontSize: 12.5, lineHeight: 19, color: V.ink2 },
  link: { color: V.g700, fontFamily: VFonts.sans700 },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  dividerLine: { flex: 1, height: 1, backgroundColor: V.line },
  dividerText: { fontFamily: VFonts.sans500, fontSize: 11, color: '#93A099' },
  footerRow: { marginTop: 4, alignItems: 'center' },
  footerText: { fontFamily: VFonts.sans500, fontSize: 13, color: V.ink2 },
});
