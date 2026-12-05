import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Linking,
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
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../theme/ThemeContext';
import { FONTS, RADII, SOFT_SHADOW } from '../theme/tokens';
import { useApp } from '../context/AppContext';
import { BrandLogo } from '../components/BrandLogo';
import {
  AnimatedSegmentedControl,
  CelestialButton,
  CelestialLightRays,
  FadeInView,
  FloatingLightParticles,
  FloatView,
  HeavenlySkyBackdrop,
  LuminousBorderCard,
  SacredHalo,
  SpringPressable,
} from '../components/SacredAtmosphere';
import {
  apiForgotPassword,
  apiLogin,
  apiRegister,
  apiResetPassword,
  getSocialOAuthUrl,
} from '../services/authService';

type AuthViewMode = 'login' | 'signup' | 'forgot' | 'reset';

export const LoginScreen: React.FC = () => {
  const { colors, isDark } = useTheme();
  const {
    pendingResetToken,
    authNotice,
    completeAuthSession,
    loginWithAccount,
    setPendingResetToken,
    clearAuthNotice,
  } = useApp();

  const [mode, setMode] = useState<AuthViewMode>(pendingResetToken ? 'reset' : 'login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [previewResetUrl, setPreviewResetUrl] = useState<string | null>(null);
  const [etherealUrl, setEtherealUrl] = useState<string | null>(null);

  useEffect(() => {
    if (pendingResetToken) {
      setMode('reset');
      setErrorMsg(null);
      setSuccessMsg(null);
    }
  }, [pendingResetToken]);

  useEffect(() => {
    if (authNotice) {
      setErrorMsg(authNotice);
      clearAuthNotice();
    }
  }, [authNotice, clearAuthNotice]);

  const switchMode = (next: AuthViewMode) => {
    setMode(next);
    setErrorMsg(null);
    setSuccessMsg(null);
    setPreviewResetUrl(null);
    setEtherealUrl(null);
  };

  const handleLogin = async () => {
    setErrorMsg(null);
    setSuccessMsg(null);
    if (!email.trim() || !password) {
      setErrorMsg('Preencha seu e-mail e sua senha para entrar.');
      return;
    }
    setLoading(true);
    try {
      const res = await apiLogin({ email: email.trim(), password });
      completeAuthSession(res.token, res.user);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Não foi possível entrar.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    setErrorMsg(null);
    setSuccessMsg(null);
    if (name.trim().length < 2) {
      setErrorMsg('Informe seu nome completo.');
      return;
    }
    if (!email.trim()) {
      setErrorMsg('Informe um e-mail válido.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('A senha precisa ter pelo menos 6 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('As senhas não coincidem. Verifique e tente novamente.');
      return;
    }
    setLoading(true);
    try {
      const res = await apiRegister({ name: name.trim(), email: email.trim(), password });
      completeAuthSession(res.token, res.user);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Não foi possível criar sua conta.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    setErrorMsg(null);
    setSuccessMsg(null);
    setPreviewResetUrl(null);
    setEtherealUrl(null);

    if (!email.trim()) {
      setErrorMsg('Digite o e-mail cadastrado na sua conta.');
      return;
    }
    setLoading(true);
    try {
      const res = await apiForgotPassword(email.trim());
      setSuccessMsg(res.message);
      if (res.previewResetUrl) setPreviewResetUrl(res.previewResetUrl);
      if (res.etherealEmailPreview) setEtherealUrl(res.etherealEmailPreview);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Não foi possível enviar o link de recuperação.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    setErrorMsg(null);
    setSuccessMsg(null);
    if (!pendingResetToken) {
      setErrorMsg('Link de recuperação inválido. Solicite um novo.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('A nova senha precisa ter pelo menos 6 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('A confirmação da nova senha não coincide.');
      return;
    }
    setLoading(true);
    try {
      const res = await apiResetPassword({ token: pendingResetToken, newPassword: password });
      setPendingResetToken(null);
      setPassword('');
      setConfirmPassword('');
      setMode('login');
      setSuccessMsg(res.message);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Não foi possível atualizar sua senha.');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenPreviewReset = () => {
    if (!previewResetUrl) return;
    try {
      const parsed = new URL(previewResetUrl);
      const token = parsed.searchParams.get('reset_token');
      if (token) {
        setPendingResetToken(token);
        setPassword('');
        setConfirmPassword('');
        switchMode('reset');
        return;
      }
    } catch {
      // fallback abaixo
    }
    Linking.openURL(previewResetUrl).catch(() => {});
  };

  const handleSocialLogin = (provider: 'google' | 'facebook' | 'apple') => {
    setErrorMsg(null);
    const url = getSocialOAuthUrl(provider);
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.location.href = url;
    } else {
      Linking.openURL(url).catch(() => {
        setErrorMsg('Não foi possível abrir o login social.');
      });
    }
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bgCanvas }]}>
      <HeavenlySkyBackdrop isDark={isDark} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Cabeçalho Branco Celestial com Borda Luminosa Animada */}
          <FadeInView delay={0}>
            <LuminousBorderCard
              isDark={isDark}
              borderRadius={RADII.xxl}
              borderWidth={1.8}
              speedMs={7200}
              style={{ marginBottom: 22 }}
            >
              <LinearGradient
                colors={
                  isDark
                    ? ['#131926', '#1B2334', '#242019']
                    : ['#FFFFFF', '#FFFCF4', '#F2F7FF']
                }
                style={styles.brandHero}
              >
                <CelestialLightRays
                  size={270}
                  color={isDark ? '#F2D69A' : '#E6C27A'}
                  opacity={isDark ? 0.16 : 0.25}
                  style={{ top: -85, alignSelf: 'center' }}
                />
                <SacredHalo
                  size={190}
                  color={isDark ? '#E5C27D' : '#FFF1C9'}
                  style={{ top: -50 }}
                />
                <FloatingLightParticles color={isDark ? '#F6DFAC' : '#DFB868'} />
                <FloatView distance={4} duration={3200}>
                  <BrandLogo size={66} variant={isDark ? 'dark' : 'light'} />
                </FloatView>
                <Text style={[styles.brandTitle, { color: colors.textPrimary }]}>CARTA ABERTA</Text>
                <Text style={[styles.scriptSub, { color: colors.brandPrimary }]}>
                  Deus nosso centro ♥
                </Text>
                <Text style={[styles.heroVerse, { color: colors.textSecondary }]}>
                  Palavra · Jejum · Oração · Ec 4:12
                </Text>
              </LinearGradient>
            </LuminousBorderCard>
          </FadeInView>

          {/* Seletor deslizante suave Entrar | Criar login */}
          {(mode === 'login' || mode === 'signup') && (
            <FadeInView delay={70}>
              <AnimatedSegmentedControl
                options={[
                  { key: 'login', label: 'Entrar' },
                  { key: 'signup', label: 'Criar login' },
                ]}
                value={mode}
                onChange={next => switchMode(next)}
                bgColor={colors.bgWarm}
                thumbColor={colors.bgSurface}
                activeTextColor={colors.brandPrimary}
                inactiveTextColor={colors.textSecondary}
                style={{ marginBottom: 18 }}
              />
            </FadeInView>
          )}

          {/* Mensagens de erro ou sucesso */}
          {errorMsg && (
            <View
              style={[
                styles.feedbackBox,
                { backgroundColor: colors.liveRedBg, borderColor: colors.liveRed },
              ]}
            >
              <Text style={[styles.feedbackText, { color: colors.liveRed }]}>{errorMsg}</Text>
            </View>
          )}

          {successMsg && (
            <View
              style={[
                styles.feedbackBox,
                {
                  backgroundColor: colors.tracks.vigilia.bg,
                  borderColor: colors.tracks.vigilia.fg,
                },
              ]}
            >
              <Text style={[styles.feedbackText, { color: colors.tracks.vigilia.fg }]}>
                {successMsg}
              </Text>
            </View>
          )}

          {/* ==================== MODO 1: ENTRAR ==================== */}
          {mode === 'login' && (
            <View style={styles.form}>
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
                  { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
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

              <Pressable onPress={() => switchMode('forgot')} style={styles.forgotLink}>
                <Text style={[styles.forgotLinkText, { color: colors.brandPrimary }]}>
                  Esqueci minha senha
                </Text>
              </Pressable>

              {loading ? (
                <View style={{ paddingVertical: 14, alignItems: 'center' }}>
                  <ActivityIndicator color={colors.brandPrimary} />
                </View>
              ) : (
                <CelestialButton
                  label="Entrar na Palavra ✨"
                  variant="radiant"
                  isDark={isDark}
                  onPress={handleLogin}
                  style={{ marginTop: 6 }}
                />
              )}
            </View>
          )}

          {/* ==================== MODO 2: CRIAR LOGIN ==================== */}
          {mode === 'signup' && (
            <View style={styles.form}>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Nome completo"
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

              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="Seu melhor e-mail"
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
                  { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
                ]}
              >
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Crie uma senha (mín. 6 caracteres)"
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

              <TextInput
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholder="Confirme sua senha"
                placeholderTextColor={colors.textMuted}
                secureTextEntry={!showPassword}
                style={[
                  styles.input,
                  {
                    backgroundColor: colors.bgSurface,
                    borderColor: colors.borderSubtle,
                    color: colors.textPrimary,
                  },
                ]}
              />

              {loading ? (
                <View style={{ paddingVertical: 14, alignItems: 'center' }}>
                  <ActivityIndicator color={colors.brandPrimary} />
                </View>
              ) : (
                <CelestialButton
                  label="Criar minha conta ✨"
                  variant="radiant"
                  isDark={isDark}
                  onPress={handleRegister}
                  style={{ marginTop: 6 }}
                />
              )}
            </View>
          )}

          {/* ==================== MODO 3: ESQUECI MINHA SENHA ==================== */}
          {mode === 'forgot' && (
            <View style={styles.form}>
              <Text style={[styles.modeHeading, { color: colors.textPrimary }]}>
                Recuperar senha ✉️
              </Text>
              <Text style={[styles.modeSub, { color: colors.textSecondary }]}>
                Digite seu e-mail cadastrado e enviaremos um link seguro para você recadastrar sua
                senha.
              </Text>

              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="Seu e-mail cadastrado"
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

              <Pressable
                onPress={handleForgotPassword}
                disabled={loading}
                style={[styles.primaryBtn, { backgroundColor: colors.textPrimary }]}
              >
                {loading ? (
                  <ActivityIndicator color={colors.bgCanvas} />
                ) : (
                  <Text style={[styles.primaryBtnText, { color: colors.bgCanvas }]}>
                    Enviar link por e-mail ✉️
                  </Text>
                )}
              </Pressable>

              {previewResetUrl && (
                <View style={[styles.previewCard, { backgroundColor: colors.bgWarm }]}>
                  <Text style={[styles.previewTitle, { color: colors.brandPrimary }]}>
                    Teste imediato do link de recadastro:
                  </Text>
                  <Pressable
                    onPress={handleOpenPreviewReset}
                    style={[styles.previewBtn, { backgroundColor: colors.brandPrimary }]}
                  >
                    <Text style={[styles.previewBtnText, { color: colors.onBrandPrimary }]}>
                      Abrir tela de nova senha →
                    </Text>
                  </Pressable>
                  {etherealUrl && (
                    <Pressable
                      onPress={() => Linking.openURL(etherealUrl)}
                      style={{ marginTop: 8, alignItems: 'center' }}
                    >
                      <Text style={[styles.forgotLinkText, { color: colors.brandPrimary }]}>
                        Ver e-mail HTML gerado (Ethereal) ↗
                      </Text>
                    </Pressable>
                  )}
                </View>
              )}

              <Pressable onPress={() => switchMode('login')} style={styles.backToLogin}>
                <Text style={[styles.forgotLinkText, { color: colors.textSecondary }]}>
                  ← Voltar para o login
                </Text>
              </Pressable>
            </View>
          )}

          {/* ==================== MODO 4: RECADASTRAR NOVA SENHA ==================== */}
          {mode === 'reset' && (
            <View style={styles.form}>
              <Text style={[styles.modeHeading, { color: colors.textPrimary }]}>
                Nova senha 🔐
              </Text>
              <Text style={[styles.modeSub, { color: colors.textSecondary }]}>
                Escolha uma nova senha para acessar sua conta do Carta Aberta.
              </Text>

              <View
                style={[
                  styles.passwordWrap,
                  { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
                ]}
              >
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Nova senha (mín. 6 caracteres)"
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

              <TextInput
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholder="Confirme a nova senha"
                placeholderTextColor={colors.textMuted}
                secureTextEntry={!showPassword}
                style={[
                  styles.input,
                  {
                    backgroundColor: colors.bgSurface,
                    borderColor: colors.borderSubtle,
                    color: colors.textPrimary,
                  },
                ]}
              />

              <Pressable
                onPress={handleResetPassword}
                disabled={loading}
                style={[styles.primaryBtn, { backgroundColor: colors.textPrimary }]}
              >
                {loading ? (
                  <ActivityIndicator color={colors.bgCanvas} />
                ) : (
                  <Text style={[styles.primaryBtnText, { color: colors.bgCanvas }]}>
                    Salvar nova senha ✓
                  </Text>
                )}
              </Pressable>

              <Pressable
                onPress={() => {
                  setPendingResetToken(null);
                  switchMode('login');
                }}
                style={styles.backToLogin}
              >
                <Text style={[styles.forgotLinkText, { color: colors.textSecondary }]}>
                  Cancelar e voltar ao login
                </Text>
              </Pressable>
            </View>
          )}

          {/* ==================== REDES SOCIAIS (ENTRAR / CRIAR) ==================== */}
          {(mode === 'login' || mode === 'signup') && (
            <>
              <View style={styles.dividerRow}>
                <View style={[styles.line, { backgroundColor: colors.borderSubtle }]} />
                <Text style={[styles.dividerText, { color: colors.textMuted }]}>
                  ou entrar com rede social
                </Text>
                <View style={[styles.line, { backgroundColor: colors.borderSubtle }]} />
              </View>

              <View style={styles.socialRow}>
                <Pressable
                  onPress={() => handleSocialLogin('google')}
                  style={[
                    styles.socialBtn,
                    { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
                  ]}
                >
                  <Ionicons name="logo-google" size={17} color={colors.textPrimary} />
                  <Text style={[styles.socialText, { color: colors.textPrimary }]}>Google</Text>
                </Pressable>

                <Pressable
                  onPress={() => handleSocialLogin('facebook')}
                  style={[
                    styles.socialBtn,
                    { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
                  ]}
                >
                  <Ionicons name="logo-facebook" size={18} color={colors.textPrimary} />
                  <Text style={[styles.socialText, { color: colors.textPrimary }]}>Facebook</Text>
                </Pressable>

                <Pressable
                  onPress={() => handleSocialLogin('apple')}
                  style={[
                    styles.socialBtn,
                    { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
                  ]}
                >
                  <Ionicons name="logo-apple" size={18} color={colors.textPrimary} />
                  <Text style={[styles.socialText, { color: colors.textPrimary }]}>Apple</Text>
                </Pressable>
              </View>

              <Pressable onPress={() => loginWithAccount('', '')} style={styles.guestBtn}>
                <Text style={[styles.guestText, { color: colors.brandPrimary }]}>
                  Continuar como visitante →
                </Text>
              </Pressable>
            </>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: {
    flexGrow: 1,
    paddingHorizontal: 26,
    paddingVertical: 28,
    justifyContent: 'center',
  },
  brandHero: {
    alignItems: 'center',
    paddingVertical: 28,
    paddingHorizontal: 20,
    overflow: 'hidden',
  },
  brandTitle: {
    fontFamily: FONTS.display,
    fontSize: 27,
    letterSpacing: 3.4,
    color: '#FAF4EB',
    marginTop: 12,
  },
  scriptSub: { fontFamily: FONTS.script, fontSize: 23, color: '#DFB97B', marginTop: 2 },
  heroVerse: {
    fontFamily: FONTS.displayItalic,
    fontSize: 14.5,
    color: 'rgba(243, 238, 230, 0.78)',
    marginTop: 6,
  },
  tabsRow: { flexDirection: 'row', borderBottomWidth: 1, marginBottom: 18, gap: 24 },
  tabBtn: { paddingBottom: 10 },
  tabText: { fontFamily: FONTS.uiSemi, fontSize: 14 },
  feedbackBox: {
    borderWidth: 1,
    borderRadius: RADII.md,
    padding: 12,
    marginBottom: 14,
  },
  feedbackText: { fontFamily: FONTS.uiMedium, fontSize: 12.5, lineHeight: 18 },
  form: { gap: 11 },
  modeHeading: { fontFamily: FONTS.display, fontSize: 27, marginBottom: 2 },
  modeSub: { fontFamily: FONTS.uiRegular, fontSize: 13, lineHeight: 19, marginBottom: 6 },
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
  passwordInput: { flex: 1, paddingVertical: 13, fontFamily: FONTS.uiRegular, fontSize: 14 },
  forgotLink: { alignSelf: 'flex-end', paddingVertical: 2 },
  forgotLinkText: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
  primaryBtn: {
    marginTop: 6,
    paddingVertical: 14,
    borderRadius: RADII.pill,
    alignItems: 'center',
  },
  primaryBtnText: { fontFamily: FONTS.uiSemi, fontSize: 14.5 },
  previewCard: {
    borderRadius: RADII.md,
    padding: 13,
    marginTop: 6,
  },
  previewTitle: { fontFamily: FONTS.uiBold, fontSize: 11.5, marginBottom: 8, textAlign: 'center' },
  previewBtn: {
    paddingVertical: 10,
    borderRadius: RADII.pill,
    alignItems: 'center',
  },
  previewBtnText: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
  backToLogin: { marginTop: 12, alignItems: 'center', paddingVertical: 6 },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 18 },
  line: { flex: 1, height: 1 },
  dividerText: { fontFamily: FONTS.uiMedium, fontSize: 11.5 },
  socialRow: { flexDirection: 'row', gap: 8 },
  socialBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    borderRadius: RADII.pill,
    ...SOFT_SHADOW,
  },
  socialText: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
  guestBtn: { marginTop: 18, alignItems: 'center', paddingVertical: 6 },
  guestText: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
});
