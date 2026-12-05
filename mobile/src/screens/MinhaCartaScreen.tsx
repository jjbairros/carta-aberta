import React, { useMemo, useState } from 'react';
import {
  Alert,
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
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../theme/ThemeContext';
import { FONTS, RADII, SOFT_SHADOW } from '../theme/tokens';
import { useApp } from '../context/AppContext';
import { JournalNote } from '../data/ministryContent';
import {
  CelestialButton,
  CelestialLightRays,
  FadeInView,
  FloatingLightParticles,
  HeavenlySkyBackdrop,
  LuminousBorderCard,
  SacredHalo,
  SpringPressable,
} from '../components/SacredAtmosphere';

const NOTE_TYPES: JournalNote['type'][] = ['Reflexão', 'Memória de Betel', 'Oração'];

type JournalFilter = 'all' | 'Reflexão' | 'Memória de Betel' | 'Oração' | 'grifos';

const FILTER_TABS: { key: JournalFilter; label: string }[] = [
  { key: 'all', label: 'Todas' },
  { key: 'Reflexão', label: '✒️ Reflexões' },
  { key: 'Memória de Betel', label: '✨ Betel' },
  { key: 'Oração', label: '🙏 Orações' },
  { key: 'grifos', label: '💛 Grifos' },
];

export const MinhaCartaScreen: React.FC = () => {
  const { colors, isDark, fontScale, setFontScale, toggleTheme } = useTheme();
  const {
    journalNotes,
    highlightedVerses,
    userName,
    userEmail,
    addJournalNote,
    openVerseCard,
    reopenOnboarding,
    replaySplash,
    logout,
  } = useApp();

  const [composerOpen, setComposerOpen] = useState(false);
  const [noteType, setNoteType] = useState<JournalNote['type']>('Reflexão');
  const [noteText, setNoteText] = useState('');
  const [activeFilter, setActiveFilter] = useState<JournalFilter>('all');

  const filteredNotes = useMemo(() => {
    if (activeFilter === 'all') return journalNotes;
    if (activeFilter === 'grifos') return [];
    return journalNotes.filter(n => n.type === activeFilter);
  }, [journalNotes, activeFilter]);

  const handleSave = () => {
    if (!noteText.trim()) return;
    addJournalNote(noteType, 'Minha Carta', noteText);
    setNoteText('');
    setComposerOpen(false);
    Alert.alert('Guardado ✒️', 'Sua anotação foi salva na Minha Carta.');
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bgCanvas }]}>
      <HeavenlySkyBackdrop isDark={isDark} />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <FadeInView delay={0}>
          <LuminousBorderCard
            isDark={isDark}
            borderRadius={RADII.xxl}
            borderWidth={1.8}
            speedMs={8000}
            style={{ marginBottom: 18 }}
          >
            <LinearGradient
              colors={
                isDark
                  ? ['#131926', '#1B2334', '#242019']
                  : ['#FFFFFF', '#FFFCF4', '#F3F8FF']
              }
              style={styles.journalHero}
            >
              <CelestialLightRays
                size={260}
                color={isDark ? '#F2D69A' : '#E6C27A'}
                opacity={isDark ? 0.14 : 0.24}
                style={{ top: -85, alignSelf: 'center' }}
              />
              <SacredHalo
                size={180}
                color={isDark ? '#E5C27D' : '#FFF1C9'}
                style={{ top: -48 }}
              />
              <FloatingLightParticles color={isDark ? '#F6DFAC' : '#DFB868'} />
              <Text style={[styles.scriptTitle, { color: colors.brandPrimary }]}>
                Deus nosso centro ♥
              </Text>
              <Text style={[styles.subText, { color: colors.textSecondary }]}>
                Caderno Espiritual · Memórias de Betel
              </Text>

              <View style={{ marginTop: 16 }}>
                <CelestialButton
                  label={composerOpen ? 'Fechar caderno' : '✒️ Nova anotação ✨'}
                  variant="radiant"
                  isDark={isDark}
                  onPress={() => setComposerOpen(prev => !prev)}
                />
              </View>
            </LinearGradient>
          </LuminousBorderCard>
        </FadeInView>

        {composerOpen && (
          <FadeInView>
            <View style={[styles.cleanCard, { backgroundColor: colors.bgSurface }]}>
              <View style={styles.typeRow}>
                {NOTE_TYPES.map(t => {
                  const active = noteType === t;
                  return (
                    <SpringPressable
                      key={t}
                      onPress={() => setNoteType(t)}
                      style={[
                        styles.typeChip,
                        { backgroundColor: active ? colors.brandPrimarySoft : colors.bgWarm },
                      ]}
                    >
                      <Text
                        style={[
                          styles.typeText,
                          { color: active ? colors.brandPrimary : colors.textSecondary },
                        ]}
                      >
                        {t}
                      </Text>
                    </SpringPressable>
                  );
                })}
              </View>

              <TextInput
                value={noteText}
                onChangeText={setNoteText}
                placeholder="O que Deus falou ao seu coração hoje?"
                placeholderTextColor={colors.textMuted}
                multiline
                style={[styles.input, { backgroundColor: colors.bgWarm, color: colors.textPrimary }]}
              />
              <View style={{ alignItems: 'flex-end' }}>
                <CelestialButton
                  label="Guardar ✒️"
                  variant="radiant"
                  isDark={isDark}
                  onPress={handleSave}
                />
              </View>
            </View>
          </FadeInView>
        )}

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {FILTER_TABS.map(tab => {
            const active = activeFilter === tab.key;
            return (
              <SpringPressable
                key={tab.key}
                onPress={() => setActiveFilter(tab.key)}
                style={[
                  styles.filterChip,
                  { backgroundColor: active ? colors.brandPrimarySoft : colors.bgSurface },
                ]}
              >
                <Text
                  style={[
                    styles.filterTabText,
                    { color: active ? colors.brandPrimary : colors.textSecondary },
                  ]}
                >
                  {tab.label}
                </Text>
              </SpringPressable>
            );
          })}
        </ScrollView>

        {activeFilter === 'grifos' ? (
          highlightedVerses.length > 0 ? (
            highlightedVerses.map((v, idx) => (
              <FadeInView key={v.id} delay={idx * 50}>
                <View style={[styles.cleanCard, { backgroundColor: colors.bgSurface }]}>
                  <Text
                    style={[
                      styles.highlightText,
                      { color: colors.textPrimary, backgroundColor: colors.bibleHighlight },
                    ]}
                  >
                    {v.text}
                  </Text>
                  <View style={[styles.rowBetween, { marginTop: 10 }]}>
                    <Text style={[styles.noteTypeLabel, { color: colors.brandPrimary }]}>
                      {v.ref}
                    </Text>
                    <SpringPressable onPress={() => openVerseCard({ quote: v.text, refLabel: v.ref })}>
                      <Text style={[styles.linkText, { color: colors.brandPrimary }]}>
                        ✨ Criar Cartão
                      </Text>
                    </SpringPressable>
                  </View>
                </View>
              </FadeInView>
            ))
          ) : (
            <Text style={[styles.emptyHint, { color: colors.textMuted }]}>
              Toque em qualquer versículo na Palavra de Hoje ou no Cast para grifar em amarelo 💛
            </Text>
          )
        ) : filteredNotes.length > 0 ? (
          filteredNotes.map((n, idx) => (
            <FadeInView key={n.id} delay={idx * 45}>
              <View style={[styles.cleanCard, { backgroundColor: colors.bgSurface }]}>
                <View style={styles.rowBetween}>
                  <Text style={[styles.noteTypeLabel, { color: colors.brandPrimary }]}>
                    {n.type === 'Memória de Betel' ? '✨ ' : ''}
                    {n.type.toUpperCase()}
                  </Text>
                  <Text style={[styles.metaMuted, { color: colors.textMuted }]}>{n.date}</Text>
                </View>
                <Text style={[styles.noteBody, { color: colors.textPrimary, fontSize: 14 * fontScale }]}>
                  {n.text}
                </Text>
              </View>
            </FadeInView>
          ))
        ) : (
          <Text style={[styles.emptyHint, { color: colors.textMuted }]}>
            Nenhuma anotação nesta categoria ainda.
          </Text>
        )}

        <FadeInView delay={200}>
          <View style={[styles.cleanCard, { backgroundColor: colors.bgSurface, marginTop: 10 }]}>
            <View style={[styles.settingRow, { borderBottomColor: colors.borderSubtle }]}>
              <Text style={[styles.settingLabel, { color: colors.textPrimary }]}>Tamanho da letra</Text>
              <View style={styles.scaleGroup}>
                {[
                  { label: 'A-', val: 0.92 },
                  { label: 'A', val: 1 },
                  { label: 'A+', val: 1.16 },
                ].map(opt => {
                  const active = Math.abs(fontScale - opt.val) < 0.04;
                  return (
                    <SpringPressable
                      key={opt.label}
                      onPress={() => setFontScale(opt.val)}
                      style={[
                        styles.scaleBtn,
                        { backgroundColor: active ? colors.brandPrimarySoft : colors.bgWarm },
                      ]}
                    >
                      <Text
                        style={{
                          fontFamily: FONTS.uiSemi,
                          fontSize: 12,
                          color: active ? colors.brandPrimary : colors.textSecondary,
                        }}
                      >
                        {opt.label}
                      </Text>
                    </SpringPressable>
                  );
                })}
              </View>
            </View>

            <Pressable
              onPress={toggleTheme}
              style={[styles.settingRow, { borderBottomColor: colors.borderSubtle }]}
            >
              <Text style={[styles.settingLabel, { color: colors.textPrimary }]}>
                🌓 Tema Branco Celestial / Vigília
              </Text>
              <Text style={[styles.linkText, { color: colors.brandPrimary }]}>Trocar</Text>
            </Pressable>

            <Pressable
              onPress={() => {
                if (Platform.OS === 'web' && typeof window !== 'undefined') {
                  window.location.href = '/v2/';
                } else {
                  Linking.openURL('https://cartaaberta.76.13.174.70.sslip.io/v2/');
                }
              }}
              style={[styles.settingRow, { borderBottomColor: colors.borderSubtle }]}
            >
              <Text style={[styles.settingLabel, { color: colors.textPrimary }]}>
                ✨ Abrir Versão Studio v2 (Novo UI/UX)
              </Text>
              <Text style={[styles.linkText, { color: colors.brandPrimary }]}>Abrir ↗</Text>
            </Pressable>

            <Pressable
              onPress={replaySplash}
              style={[styles.settingRow, { borderBottomColor: colors.borderSubtle }]}
            >
              <Text style={[styles.settingLabel, { color: colors.textPrimary }]}>
                ✨ Rever abertura animada
              </Text>
              <Text style={[styles.linkText, { color: colors.brandPrimary }]}>Ver</Text>
            </Pressable>

            <Pressable
              onPress={reopenOnboarding}
              style={[styles.settingRow, { borderBottomColor: colors.borderSubtle }]}
            >
              <Text style={[styles.settingLabel, { color: colors.textPrimary }]}>
                🔄 Trocar jornada (Eles / Elas / Casal)
              </Text>
              <Text style={[styles.linkText, { color: colors.brandPrimary }]}>Abrir</Text>
            </Pressable>

            <Pressable
              onPress={logout}
              style={[styles.settingRow, { borderBottomWidth: 0, paddingBottom: 4 }]}
            >
              <Text style={[styles.settingLabel, { color: colors.liveRed }]}>
                Sair da conta{userEmail ? ` (${userEmail})` : userName ? ` (${userName})` : ''}
              </Text>
            </Pressable>
          </View>
        </FadeInView>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingHorizontal: 22, paddingTop: 18, paddingBottom: 34 },
  journalHero: {
    alignItems: 'center',
    paddingVertical: 26,
    paddingHorizontal: 20,
    overflow: 'hidden',
  },
  scriptTitle: { fontFamily: FONTS.script, fontSize: 36, lineHeight: 40 },
  subText: { fontFamily: FONTS.uiRegular, fontSize: 12.5, marginTop: 4 },
  cleanCard: {
    borderRadius: RADII.xl,
    padding: 18,
    marginBottom: 12,
    ...SOFT_SHADOW,
  },
  typeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  typeChip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: RADII.pill },
  typeText: { fontFamily: FONTS.uiSemi, fontSize: 12 },
  input: {
    borderRadius: RADII.md,
    padding: 14,
    minHeight: 74,
    textAlignVertical: 'top',
    fontFamily: FONTS.uiRegular,
    fontSize: 13.5,
    marginBottom: 10,
  },
  filterRow: { gap: 8, paddingBottom: 16 },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADII.pill,
    ...SOFT_SHADOW,
  },
  filterTabText: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
  highlightText: { fontFamily: FONTS.displayItalic, fontSize: 18.5, lineHeight: 26 },
  emptyHint: { fontFamily: FONTS.uiRegular, fontSize: 13, textAlign: 'center', marginVertical: 22 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  metaMuted: { fontFamily: FONTS.uiRegular, fontSize: 11.5 },
  noteTypeLabel: { fontFamily: FONTS.uiBold, fontSize: 9.5, letterSpacing: 1.2 },
  noteBody: { fontFamily: FONTS.uiRegular, lineHeight: 22, marginTop: 8 },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 13,
    borderBottomWidth: 1,
  },
  settingLabel: { fontFamily: FONTS.uiRegular, fontSize: 13.5 },
  linkText: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
  scaleGroup: { flexDirection: 'row', gap: 6 },
  scaleBtn: { paddingHorizontal: 11, paddingVertical: 6, borderRadius: RADII.pill },
});
