import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { FONTS, RADII } from '../theme/tokens';
import { useApp } from '../context/AppContext';
import { BrandLogo } from '../components/BrandLogo';

export const LoginScreen: React.FC = () => {
  const { colors } = useTheme();
  const { loginWithAccount } = useApp();

  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = () => {
    if (!email.trim()) {
      Alert.alert('Informe seu e-mail', 'Digite seu e-mail para continuar ou entre como visitante.');
      return;
    }
    const displayName =
      name.trim() ||
      email
        .split('@')[0]
        .replace(/[._-]+/g, ' ')
        .replace(/^\w/, c => c.toUpperCase());
    loginWithAccount(displayName, email.trim());
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bgCanvas }]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Logo e assinatura Carta Aberta */}
          <View style={styles.brandBlock}>
            <BrandLogo size={74} variant="dark" />
            <Text style={[styles.brandTitle, { color: colors.textPrimary }]}>CARTA ABERTA</Text>
            <Text style={[styles.scriptSub, { color: colors.brandPrimary }]}>
              Deus nosso centro ♥
            </Text>
          </View>

          {/* Alternador limpo: Entrar | Criar conta */}
          <View style={[styles.tabsRow, { borderBottomColor: colors.borderSubtle }]}>
            <Pressable
              onPress={() => setMode('login')}
              style={[
                styles.tabBtn,
                mode === 'login' && {
                  borderBottomColor: colors.brandPrimary,
                  borderBottomWidth: 2,
                },
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  { color: mode === 'login' ? colors.textPrimary : colors.textMuted },
                ]}
              >
                Entrar
              </Text>
            </Pressable>

            <Pressable
              onPress={() => setMode('signup')}
              style={[
                styles.tabBtn,
                mode === 'signup' && {
                  borderBottomColor: colors.brandPrimary,
                  borderBottomWidth: 2,
                },
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  { color: mode === 'signup' ? colors.textPrimary : colors.textMuted },
                ]}
              >
                Criar conta
              </Text>
            </Pressable>
          </View>

          {/* Formulário enxuto */}
          <View style={styles.form}>
            {mode === 'signup' && (
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Seu nome"
                placeholderTextColor={colors.textMuted}
                style={[
                  styles.input,
                  {
                    backgroundColor: colors.bgSurface,
                    borderColor: colors.borderSubtle,
                    color: colors.textPrimary,
                  },
                ]}
              />
            )}

            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Seu e-mail"
              placeholderTextColor={colors.textMuted}
              keyboardType="email-address"
              autoCapitalize="none"
              style={[
                styles.input,
                {
                  backgroundColor: colors.bgSurface,
                  borderColor: colors.borderSubtle,
                  color: colors.textPrimary,
                },
              ]}
            />

            <View
              style={[
                styles.passwordWrap,
                {
                  backgroundColor: colors.bgSurface,
                  borderColor: colors.borderSubtle,
                },
              ]}
            >
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Sua senha"
                placeholderTextColor={colors.textMuted}
                secureTextEntry={!showPassword}
                style={[styles.passwordInput, { color: colors.textPrimary }]}
              />
              <Pressable onPress={() => setShowPassword(prev => !prev)} hitSlop={10}>
                <Ionicons
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={19}
                  color={colors.textMuted}
                />
              </Pressable>
            </View>

            <Pressable
              onPress={handleSubmit}
              style={[styles.primaryBtn, { backgroundColor: colors.textPrimary }]}
            >
              <Text style={[styles.primaryBtnText, { color: colors.bgCanvas }]}>
                {mode === 'login' ? 'Entrar ✨' : 'Criar minha conta ✨'}
              </Text>
            </Pressable>
          </View>

          {/* Divisor */}
          <View style={styles.dividerRow}>
            <View style={[styles.line, { backgroundColor: colors.borderSubtle }]} />
            <Text style={[styles.dividerText, { color: colors.textMuted }]}>ou</Text>
            <View style={[styles.line, { backgroundColor: colors.borderSubtle }]} />
          </View>

          {/* Acesso Rápido */}
          <View style={styles.socialRow}>
            <Pressable
              onPress={() => loginWithAccount('Visitante', 'google@cartaaberta.app')}
              style={[
                styles.socialBtn,
                { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
              ]}
            >
              <Ionicons name="logo-google" size={17} color={colors.textPrimary} />
              <Text style={[styles.socialText, { color: colors.textPrimary }]}>Google</Text>
            </Pressable>

            <Pressable
              onPress={() => loginWithAccount('Visitante', 'apple@cartaaberta.app')}
              style={[
                styles.socialBtn,
                { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
              ]}
            >
              <Ionicons name="logo-apple" size={18} color={colors.textPrimary} />
              <Text style={[styles.socialText, { color: colors.textPrimary }]}>Apple</Text>
            </Pressable>
          </View>

          <Pressable
            onPress={() => loginWithAccount('', '')}
            style={styles.guestBtn}
          >
            <Text style={[styles.guestText, { color: colors.brandPrimary }]}>
              Entrar sem conta agora →
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingVertical: 32,
    justifyContent: 'center',
  },
  brandBlock: {
    alignItems: 'center',
    marginBottom: 28,
  },
  brandTitle: {
    fontFamily: FONTS.display,
    fontSize: 28,
    letterSpacing: 3.2,
    marginTop: 14,
  },
  scriptSub: {
    fontFamily: FONTS.script,
    fontSize: 22,
    marginTop: 2,
  },
  tabsRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    marginBottom: 20,
    gap: 24,
  },
  tabBtn: {
    paddingBottom: 10,
  },
  tabText: {
    fontFamily: FONTS.uiSemi,
    fontSize: 14,
  },
  form: {
    gap: 12,
  },
  input: {
    borderWidth: 1,
    borderRadius: RADII.md,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontFamily: FONTS.uiRegular,
    fontSize: 14,
  },
  passwordWrap: {
    borderWidth: 1,
    borderRadius: RADII.md,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 13,
    fontFamily: FONTS.uiRegular,
    fontSize: 14,
  },
  primaryBtn: {
    marginTop: 6,
    paddingVertical: 15,
    borderRadius: RADII.pill,
    alignItems: 'center',
  },
  primaryBtnText: {
    fontFamily: FONTS.uiSemi,
    fontSize: 14.5,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 20,
  },
  line: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    fontFamily: FONTS.uiMedium,
    fontSize: 12,
  },
  socialRow: {
    flexDirection: 'row',
    gap: 10,
  },
  socialBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: RADII.pill,
    borderWidth: 1,
  },
  socialText: {
    fontFamily: FONTS.uiSemi,
    fontSize: 13.5,
  },
  guestBtn: {
    marginTop: 20,
    alignItems: 'center',
    paddingVertical: 6,
  },
  guestText: {
    fontFamily: FONTS.uiSemi,
    fontSize: 13,
  },
});
