import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BackIcon } from '@/components/verirent/icons';
import { PrimaryButton, SecondaryButton, TextField } from '@/components/verirent/ui';
import { V, VFonts } from '@/constants/veri-theme';

export default function Login() {
  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <Pressable onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} style={styles.backBtn}>
        <BackIcon />
      </Pressable>

      <View style={styles.mark}>
        <Text style={styles.markText}>V</Text>
      </View>

      <Text style={styles.heading}>Welcome back</Text>
      <Text style={styles.subtitle}>Log in to pick up where you left off.</Text>

      <View style={styles.form}>
        <View>
          <Text style={styles.fieldLabel}>Email or phone number</Text>
          <TextInput
            placeholder="amaka@email.com"
            placeholderTextColor={V.ink3}
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.emailInput}
          />
        </View>

        <View>
          <View style={styles.passwordLabelRow}>
            <Text style={styles.fieldLabel}>Password</Text>
            <Text style={styles.forgot}>Forgot password?</Text>
          </View>
          <TextField label="" placeholder="••••••••" secureTextEntry />
        </View>

        <PrimaryButton label="Log in" onPress={() => router.replace('/(tabs)/home')} style={{ marginTop: 6 }} />

        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>or</Text>
          <View style={styles.dividerLine} />
        </View>

        <SecondaryButton label="Continue with Google" onPress={() => router.replace('/(tabs)/home')} />
      </View>

      <View style={styles.spacer} />

      <Pressable onPress={() => router.push('/signup')} style={styles.footerRow}>
        <Text style={styles.footerText}>
          New to VeriRent? <Text style={styles.link}>Create an account</Text>
        </Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 24, paddingTop: 12, paddingBottom: 32 },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: V.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mark: {
    marginTop: 34,
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: V.g900,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markText: { fontFamily: VFonts.sans800, fontSize: 24, color: V.y },
  heading: { marginTop: 20, fontFamily: VFonts.sans700, fontSize: 26, letterSpacing: -0.5, color: V.ink },
  subtitle: { marginTop: 8, fontFamily: VFonts.sans400, fontSize: 14, color: V.ink2 },
  form: { marginTop: 26, gap: 14 },
  fieldLabel: { fontFamily: VFonts.sans600, fontSize: 11, color: V.ink2, marginBottom: 7 },
  emailInput: {
    height: 52,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: V.g700,
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    fontFamily: VFonts.sans500,
    fontSize: 14.5,
    color: V.ink,
  },
  passwordLabelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  forgot: { fontFamily: VFonts.sans600, fontSize: 11.5, color: V.g700 },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  dividerLine: { flex: 1, height: 1, backgroundColor: V.line },
  dividerText: { fontFamily: VFonts.sans500, fontSize: 11, color: '#93A099' },
  spacer: { flex: 1 },
  footerRow: { alignItems: 'center' },
  footerText: { fontFamily: VFonts.sans500, fontSize: 13, color: V.ink2 },
  link: { color: V.g700, fontFamily: VFonts.sans700 },
});
