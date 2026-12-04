import React from 'react';
import {
  Linking,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../theme/ThemeContext';
import { FONTS, RADII } from '../theme/tokens';
import { useApp } from '../context/AppContext';
import { BrandLogo } from '../components/BrandLogo';
import { DEVOTIONALS_BY_PERSONA, EPISODES } from '../data/ministryContent';

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { colors, isDark, fontScale, toggleTheme } = useTheme();
  const {
    persona,
    userName,
    vigiliaReminded,
    isHostsLiveNow,
    liveNowTitle,
    unreadNotificationsCount,
    toggleVigiliaReminder,
    reopenOnboarding,
    setDevotionalModalOpen,
    setNotificationsModalOpen,
    openEpisode,
  } = useApp();

  const dev = DEVOTIONALS_BY_PERSONA[persona];
  const continueEp = EPISODES.find(e => e.id === 'ep-22') || EPISODES[0];
  const greetingName = userName || dev.greetingName;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bgCanvas }]}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Cabeçalho limpo */}
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <BrandLogo size={32} variant="dark" />
            <Pressable onPress={reopenOnboarding}>
              <Text style={[styles.scriptMini, { color: colors.brandPrimary }]}>
                Deus nosso centro ♥
              </Text>
              <Text style={[styles.greeting, { color: colors.textPrimary }]}>
                Paz, {greetingName}
              </Text>
            </Pressable>
          </View>

          <View style={styles.headerActions}>
            <Pressable onPress={toggleTheme} style={styles.iconBtn} accessibilityLabel="Alternar tema">
              <Text style={{ fontSize: 16 }}>{isDark ? '☀️' : '🌙'}</Text>
            </Pressable>

            <Pressable
              onPress={() => setNotificationsModalOpen(true)}
              style={styles.iconBtn}
              accessibilityLabel="Notificações"
            >
              <Text style={{ fontSize: 16 }}>🔔</Text>
              {unreadNotificationsCount > 0 && (
                <View style={[styles.unreadDot, { backgroundColor: colors.liveRed }]} />
              )}
            </Pressable>
          </View>
        </View>

        {/* Faixa imediata quando estiver AO VIVO */}
        {isHostsLiveNow && (
          <Pressable
            onPress={() => Linking.openURL('https://www.youtube.com/@cartabertacast/streams')}
            style={[
              styles.liveStrip,
              { backgroundColor: colors.liveRedBg, borderColor: colors.liveRed },
            ]}
          >
            <View style={{ flex: 1 }}>
              <Text style={[styles.liveKicker, { color: colors.liveRed }]}>
                🔴 AO VIVO AGORA · RAI &amp; LU
              </Text>
              <Text numberOfLines={1} style={[styles.liveTitle, { color: colors.textPrimary }]}>
                {liveNowTitle}
              </Text>
            </View>
            <Ionicons name="arrow-forward" size={16} color={colors.liveRed} />
          </Pressable>
        )}

        {/* BLOCO 1: PALAVRA DE HOJE (Protagonista único, sem ruído) */}
        <View style={styles.wordBlock}>
          <Text style={[styles.kicker, { color: colors.brandPrimary }]}>
            📖 PALAVRA DE HOJE · {dev.hostLabel.toUpperCase()}
          </Text>
          <Text style={[styles.heroTitle, { color: colors.textPrimary, fontSize: 31 * fontScale }]}>
            {dev.title}
          </Text>

          <View style={[styles.goldRule, { backgroundColor: colors.brandGold }]} />

          <Text style={[styles.heroVerse, { color: colors.textPrimary, fontSize: 20 * fontScale }]}>
            {dev.verse}
          </Text>
          <Text style={[styles.verseRef, { color: colors.textSecondary }]}>{dev.verseRef}</Text>

          <Pressable
            onPress={() => setDevotionalModalOpen(true)}
            style={[styles.primaryBtn, { backgroundColor: colors.textPrimary }]}
          >
            <Text style={[styles.primaryBtnText, { color: colors.bgCanvas }]}>
              Abrir Palavra ✨
            </Text>
          </Pressable>
        </View>

        <View style={[styles.hairline, { backgroundColor: colors.borderSubtle }]} />

        {/* BLOCO 2: PRÓXIMA LIVE / VIGÍLIA (1 linha limpa) */}
        <View style={styles.quietRow}>
          <Pressable style={{ flex: 1 }} onPress={() => navigation.navigate('Altar')}>
            <Text style={[styles.rowTitle, { color: colors.textPrimary }]}>
              🕯️ Quarta Vigília · Sexta 03:00
            </Text>
            <Text style={[styles.rowSub, { color: colors.textSecondary }]}>
              Lucas 4 · Quartas ao vivo às 12h
            </Text>
          </Pressable>

          <Pressable
            onPress={toggleVigiliaReminder}
            style={[
              styles.remindBtn,
              {
                borderColor: vigiliaReminded ? colors.brandPrimary : colors.borderStrong,
                backgroundColor: vigiliaReminded ? colors.brandPrimarySoft : 'transparent',
              },
            ]}
          >
            <Text
              style={[
                styles.remindBtnText,
                { color: vigiliaReminded ? colors.brandPrimary : colors.textSecondary },
              ]}
            >
              {vigiliaReminded ? '🔔 Ativo' : '🔔 Lembrar'}
            </Text>
          </Pressable>
        </View>

        <View style={[styles.hairline, { backgroundColor: colors.borderSubtle }]} />

        {/* BLOCO 3: ÚLTIMO DO CAST (1 linha limpa) */}
        <View style={styles.blockHead}>
          <Text style={[styles.blockLabel, { color: colors.textSecondary }]}>🎙️ CONTINUAR NO CAST</Text>
          <Pressable onPress={() => navigation.navigate('Cast')}>
            <Text style={[styles.blockLink, { color: colors.brandPrimary }]}>Ver todos</Text>
          </Pressable>
        </View>

        <Pressable onPress={() => openEpisode(continueEp)} style={styles.continueRow}>
          <View style={[styles.minimalThumb, { backgroundColor: '#16191D' }]}>
            <Text style={styles.thumbCode}>{continueEp.code}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text numberOfLines={1} style={[styles.rowTitle, { color: colors.textPrimary }]}>
              {continueEp.title}
            </Text>
            <View style={[styles.progressTrack, { backgroundColor: colors.borderSubtle }]}>
              <View
                style={[styles.progressFill, { backgroundColor: colors.brandPrimary, width: '42%' }]}
              />
            </View>
          </View>
          <Ionicons name="play-circle-outline" size={30} color={colors.brandPrimary} />
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingHorizontal: 24, paddingTop: 14, paddingBottom: 36 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  scriptMini: { fontFamily: FONTS.script, fontSize: 17, lineHeight: 18 },
  greeting: { fontFamily: FONTS.display, fontSize: 23, lineHeight: 25 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  liveStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: RADII.md,
    borderWidth: 1,
    marginBottom: 22,
  },
  liveKicker: { fontFamily: FONTS.uiBold, fontSize: 10, letterSpacing: 0.8 },
  liveTitle: { fontFamily: FONTS.uiSemi, fontSize: 13, marginTop: 2 },
  wordBlock: { paddingVertical: 4 },
  kicker: { fontFamily: FONTS.uiBold, fontSize: 10, letterSpacing: 1.3, marginBottom: 8 },
  heroTitle: { fontFamily: FONTS.display, lineHeight: 36 },
  goldRule: { width: 34, height: 1.5, marginVertical: 16, opacity: 0.75 },
  heroVerse: { fontFamily: FONTS.displayItalic, lineHeight: 29 },
  verseRef: { fontFamily: FONTS.uiMedium, fontSize: 12, marginTop: 8, marginBottom: 22 },
  primaryBtn: {
    alignSelf: 'flex-start',
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: RADII.pill,
  },
  primaryBtnText: { fontFamily: FONTS.uiSemi, fontSize: 13.5 },
  hairline: { height: 1, marginVertical: 26 },
  quietRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  rowTitle: { fontFamily: FONTS.uiSemi, fontSize: 14.5, lineHeight: 20 },
  rowSub: { fontFamily: FONTS.uiRegular, fontSize: 12.5, marginTop: 2 },
  remindBtn: {
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: RADII.pill,
    borderWidth: 1,
  },
  remindBtnText: { fontFamily: FONTS.uiSemi, fontSize: 12 },
  blockHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  blockLabel: { fontFamily: FONTS.uiBold, fontSize: 10.5, letterSpacing: 1.2 },
  blockLink: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
  continueRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  minimalThumb: {
    width: 46,
    height: 46,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbCode: { color: '#DFB97B', fontFamily: FONTS.display, fontSize: 15 },
  progressTrack: { height: 2.5, borderRadius: 2, marginTop: 9, overflow: 'hidden' },
  progressFill: { height: '100%' },
});
