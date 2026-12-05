import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../theme/ThemeContext';
import { FONTS, RADII, SOFT_SHADOW } from '../theme/tokens';
import { useApp } from '../context/AppContext';
import { BrandLogo } from '../components/BrandLogo';
import {
  CelestialLightRays,
  FadeInView,
  FloatView,
  SacredDivider,
  ShimmerSweep,
  SpringPressable,
} from '../components/SacredAtmosphere';
import { PersonaKey } from '../data/ministryContent';

const OPTIONS: {
  key: PersonaKey;
  kicker: string;
  title: string;
  desc: string;
}[] = [
  {
    key: 'eles',
    kicker: '👨 COM RAI',
    title: 'Dele para Eles',
    desc: 'Palavra bíblica e formação espiritual para homens.',
  },
  {
    key: 'elas',
    kicker: '👩 COM LU',
    title: 'Dele para Elas',
    desc: 'Fé livre de religiosidade e identidade em Cristo.',
  },
  {
    key: 'casal',
    kicker: '💑 COM RAI & LU',
    title: 'Juntos no Altar',
    desc: 'Casais, devocional sincronizado e Cartas Abertas.',
  },
];

export const OnboardingScreen: React.FC = () => {
  const { colors } = useTheme();
  const { persona, coupleCode, setPersona, completeOnboarding } = useApp();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bgCanvas }]}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <FadeInView delay={0}>
          <View style={styles.hero}>
            <CelestialLightRays
              size={220}
              color={colors.brandGold}
              opacity={0.14}
              style={{ top: -48 }}
            />
            <FloatView distance={4} duration={3000}>
              <BrandLogo size={60} variant="dark" />
            </FloatView>
            <Text style={[styles.brandCaps, { color: colors.textSecondary }]}>CARTA ABERTA</Text>
            <SacredDivider color={colors.brandGold} marginVertical={14} />
            <Text style={[styles.verse, { color: colors.textPrimary }]}>
              “O cordão de três dobras não se rebenta com facilidade.”
            </Text>
            <Text style={[styles.verseRef, { color: colors.brandPrimary }]}>
              ECLESIASTES 4:12 · ARA
            </Text>
          </View>
        </FadeInView>

        <View style={styles.listWrap}>
          <FadeInView delay={90}>
            <Text style={[styles.prompt, { color: colors.textSecondary }]}>
              Como deseja caminhar hoje?
            </Text>
          </FadeInView>

          {OPTIONS.map((opt, idx) => {
            const selected = persona === opt.key;
            return (
              <FadeInView key={opt.key} delay={130 + idx * 70}>
                <SpringPressable
                  scaleTo={0.975}
                  onPress={() => setPersona(opt.key)}
                  style={[
                    styles.optionRow,
                    {
                      backgroundColor: colors.bgSurface,
                      borderColor: selected ? colors.brandPrimary : 'transparent',
                    },
                  ]}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.optKicker, { color: colors.brandPrimary }]}>
                      {opt.kicker}
                    </Text>
                    <Text style={[styles.optTitle, { color: colors.textPrimary }]}>
                      {opt.title}
                    </Text>
                    <Text style={[styles.optDesc, { color: colors.textSecondary }]}>
                      {opt.desc}
                    </Text>
                  </View>
                  <Ionicons
                    name={selected ? 'checkmark-circle' : 'ellipse-outline'}
                    size={23}
                    color={selected ? colors.brandPrimary : colors.borderStrong}
                  />
                </SpringPressable>
              </FadeInView>
            );
          })}

          {persona === 'casal' && (
            <FadeInView delay={320}>
              <View style={[styles.pairRow, { backgroundColor: colors.bgWarm }]}>
                <Text style={[styles.pairLabel, { color: colors.textSecondary }]}>
                  Código do casal
                </Text>
                <Text style={[styles.pairCode, { color: colors.brandPrimary }]}>{coupleCode}</Text>
              </View>
            </FadeInView>
          )}
        </View>

        <FadeInView delay={360}>
          <SpringPressable scaleTo={0.97} onPress={completeOnboarding}>
            <LinearGradient
              colors={['#25201B', '#14110E']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.cta}
            >
              <ShimmerSweep delay={1800} duration={2000} tint="rgba(236, 203, 142, 0.34)" />
              <Text style={styles.ctaText}>Entrar na Palavra ✨</Text>
            </LinearGradient>
          </SpringPressable>
          <Text style={[styles.scriptFoot, { color: colors.brandPrimary }]}>
            Deus nosso centro ♥
          </Text>
        </FadeInView>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 30,
    justifyContent: 'space-between',
  },
  hero: { alignItems: 'center', marginTop: 8, marginBottom: 22, position: 'relative' },
  brandCaps: {
    fontFamily: FONTS.uiBold,
    fontSize: 11,
    letterSpacing: 3.4,
    marginTop: 14,
  },
  verse: {
    fontFamily: FONTS.displayItalic,
    fontSize: 23,
    textAlign: 'center',
    lineHeight: 31,
    paddingHorizontal: 8,
  },
  verseRef: {
    fontFamily: FONTS.uiBold,
    fontSize: 10,
    letterSpacing: 1.5,
    marginTop: 8,
  },
  listWrap: { marginBottom: 22 },
  prompt: {
    fontFamily: FONTS.uiMedium,
    fontSize: 13.5,
    textAlign: 'center',
    marginBottom: 16,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 18,
    paddingVertical: 16,
    borderRadius: RADII.xl,
    borderWidth: 1.5,
    marginBottom: 11,
    ...SOFT_SHADOW,
  },
  optKicker: { fontFamily: FONTS.uiBold, fontSize: 9.5, letterSpacing: 1.1, marginBottom: 2 },
  optTitle: { fontFamily: FONTS.display, fontSize: 23, lineHeight: 26, marginBottom: 3 },
  optDesc: { fontFamily: FONTS.uiRegular, fontSize: 12.5, lineHeight: 18 },
  pairRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: RADII.lg,
    marginTop: 6,
  },
  pairLabel: { fontFamily: FONTS.uiRegular, fontSize: 12.5 },
  pairCode: { fontFamily: FONTS.uiBold, fontSize: 13.5, letterSpacing: 1.6 },
  cta: {
    paddingVertical: 16,
    borderRadius: RADII.pill,
    alignItems: 'center',
    overflow: 'hidden',
  },
  ctaText: { fontFamily: FONTS.uiSemi, fontSize: 14.5, color: '#FBF7F0', letterSpacing: 0.3 },
  scriptFoot: {
    fontFamily: FONTS.script,
    fontSize: 22,
    textAlign: 'center',
    marginTop: 14,
  },
});
