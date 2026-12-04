import React from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { FONTS, RADII } from '../theme/tokens';
import { useApp } from '../context/AppContext';
import { BrandLogo } from '../components/BrandLogo';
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
    desc: 'Palavra bíblica para homens.',
  },
  {
    key: 'elas',
    kicker: '👩 COM LU',
    title: 'Dele para Elas',
    desc: 'Fé livre de religiosidade para mulheres.',
  },
  {
    key: 'casal',
    kicker: '💑 COM RAI & LU',
    title: 'Juntos no Altar',
    desc: 'Casais, devocional e Cartas Abertas.',
  },
];

export const OnboardingScreen: React.FC = () => {
  const { colors } = useTheme();
  const { persona, coupleCode, setPersona, completeOnboarding } = useApp();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bgCanvas }]}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <BrandLogo size={56} variant="dark" />
          <Text style={[styles.brandCaps, { color: colors.textSecondary }]}>CARTA ABERTA</Text>
          <View style={[styles.ornamentLine, { backgroundColor: colors.brandGold }]} />
          <Text style={[styles.verse, { color: colors.textPrimary }]}>
            “O cordão de três dobras não se rebenta com facilidade.”
          </Text>
          <Text style={[styles.verseRef, { color: colors.brandPrimary }]}>
            ECLESIASTES 4:12 · ARA
          </Text>
        </View>

        <View style={styles.listWrap}>
          <Text style={[styles.prompt, { color: colors.textSecondary }]}>
            Como deseja começar sua caminhada hoje?
          </Text>

          {OPTIONS.map(opt => {
            const selected = persona === opt.key;
            return (
              <Pressable
                key={opt.key}
                onPress={() => setPersona(opt.key)}
                style={[
                  styles.optionRow,
                  {
                    backgroundColor: selected ? colors.bgSurface : 'transparent',
                    borderColor: selected ? colors.brandPrimary : colors.borderSubtle,
                  },
                ]}
              >
                <View style={{ flex: 1 }}>
                  <Text style={[styles.optKicker, { color: colors.brandPrimary }]}>
                    {opt.kicker}
                  </Text>
                  <Text style={[styles.optTitle, { color: colors.textPrimary }]}>{opt.title}</Text>
                  <Text style={[styles.optDesc, { color: colors.textSecondary }]}>{opt.desc}</Text>
                </View>
                <Ionicons
                  name={selected ? 'checkmark-circle' : 'ellipse-outline'}
                  size={22}
                  color={selected ? colors.brandPrimary : colors.borderStrong}
                />
              </Pressable>
            );
          })}

          {persona === 'casal' && (
            <View style={[styles.pairRow, { borderColor: colors.borderSubtle }]}>
              <Text style={[styles.pairLabel, { color: colors.textSecondary }]}>
                Código opcional do casal
              </Text>
              <Text style={[styles.pairCode, { color: colors.brandPrimary }]}>{coupleCode}</Text>
            </View>
          )}
        </View>

        <View>
          <Pressable
            onPress={completeOnboarding}
            style={[styles.cta, { backgroundColor: colors.textPrimary }]}
          >
            <Text style={[styles.ctaText, { color: colors.bgCanvas }]}>Entrar na Palavra ✨</Text>
          </Pressable>
          <Text style={[styles.scriptFoot, { color: colors.textMuted }]}>Deus nosso centro ♥</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: {
    flexGrow: 1,
    paddingHorizontal: 26,
    paddingVertical: 32,
    justifyContent: 'space-between',
  },
  hero: { alignItems: 'center', marginTop: 8, marginBottom: 24 },
  brandCaps: {
    fontFamily: FONTS.uiBold,
    fontSize: 11,
    letterSpacing: 3.2,
    marginTop: 14,
  },
  ornamentLine: {
    width: 32,
    height: 1.5,
    marginVertical: 14,
    opacity: 0.75,
  },
  verse: {
    fontFamily: FONTS.displayItalic,
    fontSize: 23,
    textAlign: 'center',
    lineHeight: 30,
    paddingHorizontal: 8,
  },
  verseRef: {
    fontFamily: FONTS.uiBold,
    fontSize: 10,
    letterSpacing: 1.4,
    marginTop: 8,
  },
  listWrap: { marginBottom: 22 },
  prompt: {
    fontFamily: FONTS.uiMedium,
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 16,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 15,
    borderRadius: RADII.lg,
    borderWidth: 1,
    marginBottom: 10,
  },
  optKicker: {
    fontFamily: FONTS.uiBold,
    fontSize: 9.5,
    letterSpacing: 1.1,
    marginBottom: 2,
  },
  optTitle: { fontFamily: FONTS.display, fontSize: 22, lineHeight: 25, marginBottom: 3 },
  optDesc: { fontFamily: FONTS.uiRegular, fontSize: 12.5, lineHeight: 18 },
  pairRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    marginTop: 6,
  },
  pairLabel: { fontFamily: FONTS.uiRegular, fontSize: 12 },
  pairCode: { fontFamily: FONTS.uiBold, fontSize: 13, letterSpacing: 1.6 },
  cta: {
    paddingVertical: 15,
    borderRadius: RADII.pill,
    alignItems: 'center',
  },
  ctaText: { fontFamily: FONTS.uiSemi, fontSize: 14.5, letterSpacing: 0.3 },
  scriptFoot: {
    fontFamily: FONTS.script,
    fontSize: 20,
    textAlign: 'center',
    marginTop: 14,
  },
});
