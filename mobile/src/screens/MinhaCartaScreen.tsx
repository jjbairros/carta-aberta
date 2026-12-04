import React, { useMemo, useState } from 'react';
import {
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { FONTS, RADII } from '../theme/tokens';
import { useApp } from '../context/AppContext';
import { JournalNote } from '../data/ministryContent';
import { LinearGradient } from 'expo-linear-gradient';
import { FadeInView, FloatingLightParticles, SacredHalo } from '../components/SacredAtmosphere';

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
  const { colors, fontScale, setFontScale, toggleTheme } = useTheme();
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
    Alert.alert('Guardado ✒️', 'Sua anotação foi salva na Minha Carta.');
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bgCanvas }]}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <FadeInView>
          <LinearGradient
            colors={['#151922', '#261E16', '#342617']}
            style={styles.journalHero}
          >
            <SacredHalo size={170} color="#E5C07B" style={{ top: -45 }} />
            <FloatingLightParticles color="#F2D79B" />
            <Text style={styles.scriptTitle}>Deus nosso centro ♥</Text>
            <Text style={styles.subText}>Caderno Espiritual · Memórias de Betel ✉️</Text>
          </LinearGradient>
        </FadeInView>

        {/* Nova Anotação enxuta */}
        <View style={styles.composerWrap}>
          <View style={styles.typeRow}>
            {NOTE_TYPES.map(t => {
              const active = noteType === t;
              return (
                <Pressable key={t} onPress={() => setNoteType(t)}>
                  <Text
                    style={[
                      styles.typeText,
                      {
                        color: active ? colors.brandPrimary : colors.textMuted,
                        fontFamily: active ? FONTS.uiBold : FONTS.uiMedium,
                      },
                    ]}
                  >
                    {t}
                  </Text>
                </Pressable>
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
          <Pressable
            onPress={handleSave}
            style={[styles.primaryBtn, { backgroundColor: colors.textPrimary }]}
          >
            <Text style={[styles.primaryBtnText, { color: colors.bgCanvas }]}>Guardar ✒️</Text>
          </Pressable>
        </View>

        {/* Filtros de abas do Caderno */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={[styles.filterTabs, { borderBottomColor: colors.borderSubtle }]}
        >
          {FILTER_TABS.map(tab => {
            const active = activeFilter === tab.key;
            return (
              <Pressable
                key={tab.key}
                onPress={() => setActiveFilter(tab.key)}
                style={[
                  styles.filterTab,
                  active && { borderBottomColor: colors.brandPrimary, borderBottomWidth: 2 },
                ]}
              >
                <Text
                  style={[
                    styles.filterTabText,
                    { color: active ? colors.textPrimary : colors.textMuted },
                  ]}
                >
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Lista de Versículos Grifados em Amarelo */}
        {activeFilter === 'grifos' ? (
          highlightedVerses.length > 0 ? (
            highlightedVerses.map(v => (
              <View
                key={v.id}
                style={[
                  styles.highlightCard,
                  { backgroundColor: colors.bgSurface, borderColor: 'rgba(207,165,98,0.35)' },
                ]}
              >
                <Text
                  style={[
                    styles.highlightText,
                    { color: colors.textPrimary, backgroundColor: colors.bibleHighlight },
                  ]}
                >
                  {v.text}
                </Text>
                <View style={[styles.rowBetween, { marginTop: 8 }]}>
                  <Text style={[styles.noteTypeLabel, { color: colors.brandPrimary }]}>{v.ref}</Text>
                  <Pressable onPress={() => openVerseCard({ quote: v.text, refLabel: v.ref })}>
                    <Text style={[styles.linkText, { color: colors.brandPrimary }]}>
                      ✨ Criar Cartão
                    </Text>
                  </Pressable>
                </View>
              </View>
            ))
          ) : (
            <Text style={[styles.emptyHint, { color: colors.textMuted }]}>
              Toque em qualquer versículo na Palavra de Hoje ou no Cast para grifar em amarelo 💛
            </Text>
          )
        ) : filteredNotes.length > 0 ? (
          filteredNotes.map(n => (
            <View key={n.id} style={[styles.noteRow, { borderBottomColor: colors.borderSubtle }]}>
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
          ))
        ) : (
          <Text style={[styles.emptyHint, { color: colors.textMuted }]}>
            Nenhuma anotação nesta categoria ainda.
          </Text>
        )}

        {/* Preferências essenciais */}
        <View style={styles.prefsBlock}>
          <View style={[styles.settingRow, { borderBottomColor: colors.borderSubtle }]}>
            <Text style={[styles.settingLabel, { color: colors.textPrimary }]}>Letra</Text>
            <View style={styles.scaleGroup}>
              {[
                { label: 'A-', val: 0.92 },
                { label: 'A', val: 1 },
                { label: 'A+', val: 1.16 },
              ].map(opt => {
                const active = Math.abs(fontScale - opt.val) < 0.04;
                return (
                  <Pressable
                    key={opt.label}
                    onPress={() => setFontScale(opt.val)}
                    style={[
                      styles.scaleBtn,
                      { borderColor: active ? colors.brandPrimary : colors.borderSubtle },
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
                  </Pressable>
                );
              })}
            </View>
          </View>

          <Pressable
            onPress={toggleTheme}
            style={[styles.settingRow, { borderBottomColor: colors.borderSubtle }]}
          >
            <Text style={[styles.settingLabel, { color: colors.textPrimary }]}>
              🌓 Tema Claro / Madrugada
            </Text>
            <Text style={[styles.linkText, { color: colors.brandPrimary }]}>Trocar</Text>
          </Pressable>

          <Pressable
            onPress={replaySplash}
            style={[styles.settingRow, { borderBottomColor: colors.borderSubtle }]}
          >
            <Text style={[styles.settingLabel, { color: colors.textPrimary }]}>
              ✨ Rever animação de abertura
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

          <Pressable onPress={logout} style={[styles.settingRow, { borderBottomWidth: 0 }]}>
            <Text style={[styles.settingLabel, { color: colors.liveRed }]}>
              Sair da conta{userEmail ? ` (${userEmail})` : userName ? ` (${userName})` : ''}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingHorizontal: 22, paddingTop: 18, paddingBottom: 40 },
  journalHero: {
    alignItems: 'center',
    borderRadius: 22,
    paddingVertical: 24,
    paddingHorizontal: 18,
    marginBottom: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(229, 192, 123, 0.35)',
  },
  scriptTitle: { fontFamily: FONTS.script, fontSize: 34, lineHeight: 38, color: '#F0CF8E' },
  subText: { fontFamily: FONTS.uiRegular, fontSize: 12.5, color: 'rgba(243, 238, 230, 0.78)', marginTop: 4 },
  composerWrap: {},
  typeRow: { flexDirection: 'row', gap: 18, marginBottom: 10 },
  typeText: { fontSize: 12.5 },
  input: {
    borderRadius: RADII.md,
    padding: 13,
    minHeight: 70,
    textAlignVertical: 'top',
    fontFamily: FONTS.uiRegular,
    fontSize: 13.5,
    marginBottom: 10,
  },
  primaryBtn: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: RADII.pill,
    alignSelf: 'flex-end',
  },
  primaryBtnText: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
  filterTabs: { borderBottomWidth: 1, marginTop: 18, marginBottom: 12 },
  filterTab: { paddingBottom: 10, marginRight: 18 },
  filterTabText: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
  highlightCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    marginBottom: 10,
  },
  highlightText: { fontFamily: FONTS.displayItalic, fontSize: 18, lineHeight: 25 },
  emptyHint: { fontFamily: FONTS.uiRegular, fontSize: 13, textAlign: 'center', marginVertical: 20 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  metaMuted: { fontFamily: FONTS.uiRegular, fontSize: 11.5 },
  noteRow: { paddingVertical: 14, borderBottomWidth: 1 },
  noteTypeLabel: { fontFamily: FONTS.uiBold, fontSize: 9.5, letterSpacing: 1.1 },
  noteBody: { fontFamily: FONTS.uiRegular, lineHeight: 21, marginTop: 6 },
  prefsBlock: { marginTop: 22 },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  settingLabel: { fontFamily: FONTS.uiRegular, fontSize: 13.5 },
  linkText: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
  scaleGroup: { flexDirection: 'row', gap: 6 },
  scaleBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADII.pill,
    borderWidth: 1,
  },
});
