import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { FONTS, RADII } from '../theme/tokens';
import { useApp } from '../context/AppContext';
import { EPISODES, TRILHAS, TrilhaItem } from '../data/ministryContent';
import { FadeInView } from '../components/SacredAtmosphere';

const FILTERS: { key: 'all' | 'eles' | 'elas' | 'casal' | 'biblia'; label: string }[] = [
  { key: 'all', label: 'Todas' },
  { key: 'eles', label: '👨 Eles' },
  { key: 'elas', label: '👩 Elas' },
  { key: 'casal', label: '💑 Casais' },
  { key: 'biblia', label: '📖 Bíblia' },
];

export const PalavraScreen: React.FC = () => {
  const { colors } = useTheme();
  const { openEpisode, setSosModalOpen } = useApp();
  const [filter, setFilter] = useState<'all' | 'eles' | 'elas' | 'casal' | 'biblia'>('all');
  const [selectedTrilha, setSelectedTrilha] = useState<TrilhaItem | null>(null);

  const visibleTrilhas =
    filter === 'all' ? TRILHAS : TRILHAS.filter(t => t.category === filter);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bgCanvas }]}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={[styles.screenTitle, { color: colors.textPrimary }]}>📖 Trilhas</Text>

        {/* Abas limpas */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={[styles.tabsRow, { borderBottomColor: colors.borderSubtle }]}
        >
          {FILTERS.map(f => {
            const active = filter === f.key;
            return (
              <Pressable
                key={f.key}
                onPress={() => setFilter(f.key)}
                style={[
                  styles.tabItem,
                  active && { borderBottomColor: colors.brandPrimary, borderBottomWidth: 2 },
                ]}
              >
                <Text
                  style={[
                    styles.tabText,
                    { color: active ? colors.textPrimary : colors.textMuted },
                  ]}
                >
                  {f.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Cartões luminosos de trilhas */}
        {visibleTrilhas.map((t, idx) => (
          <FadeInView key={t.id} delay={idx * 70}>
            <Pressable
              onPress={() => setSelectedTrilha(t)}
              style={[
                styles.trilhaCard,
                {
                  backgroundColor: colors.bgSurface,
                  borderColor: 'rgba(207, 165, 98, 0.32)',
                },
              ]}
            >
              <Text style={[styles.trilhaBadge, { color: colors.brandPrimary }]}>
                ✦ {t.badge}
              </Text>
              <Text style={[styles.trilhaTitle, { color: colors.textPrimary }]}>{t.title}</Text>
              <Text numberOfLines={2} style={[styles.trilhaDesc, { color: colors.textSecondary }]}>
                {t.description}
              </Text>

              <View style={styles.footRow}>
                <View style={[styles.progressTrack, { backgroundColor: colors.bgWarm }]}>
                  <View
                    style={[
                      styles.progressFill,
                      { backgroundColor: colors.brandGold, width: `${t.progress}%` },
                    ]}
                  />
                </View>
                <Text style={[styles.pctText, { color: colors.brandPrimary }]}>{t.progress}%</Text>
              </View>
            </Pressable>
          </FadeInView>
        ))}

        {/* Botão limpo Oração SOS */}
        <Pressable
          onPress={() => setSosModalOpen(true)}
          style={[styles.sosRow, { backgroundColor: colors.bgWarm }]}
        >
          <Text style={[styles.sosTitle, { color: colors.textPrimary }]}>
            🕊️ Oração SOS &amp; Batalhas em Secreto
          </Text>
          <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
        </Pressable>
      </ScrollView>

      {/* Modal Detalhe da Trilha */}
      <Modal
        visible={!!selectedTrilha}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setSelectedTrilha(null)}
      >
        {selectedTrilha && (
          <SafeAreaView style={[styles.safe, { backgroundColor: colors.bgCanvas }]}>
            <View style={[styles.modalHead, { borderBottomColor: colors.borderSubtle }]}>
              <Pressable onPress={() => setSelectedTrilha(null)} style={styles.backBtn}>
                <Ionicons name="arrow-back" size={18} color={colors.textPrimary} />
                <Text style={[styles.backText, { color: colors.textPrimary }]}>Voltar</Text>
              </Pressable>
              <Text style={[styles.modalLabel, { color: colors.textMuted }]}>TRILHA</Text>
              <View style={{ width: 60 }} />
            </View>
            <ScrollView contentContainerStyle={styles.scroll}>
              <Text style={[styles.screenTitle, { color: colors.textPrimary, marginBottom: 8 }]}>
                {selectedTrilha.title}
              </Text>
              <Text style={[styles.trilhaDesc, { color: colors.textSecondary, marginBottom: 20 }]}>
                {selectedTrilha.description}
              </Text>

              {selectedTrilha.episodes.map((ep, idx) => (
                <Pressable
                  key={idx}
                  onPress={() => {
                    setSelectedTrilha(null);
                    openEpisode(EPISODES[idx % EPISODES.length]);
                  }}
                  style={[styles.epRow, { borderBottomColor: colors.borderSubtle }]}
                >
                  <Text style={[styles.epIdx, { color: colors.brandPrimary }]}>
                    {String(idx + 1).padStart(2, '0')}
                  </Text>
                  <Text style={[styles.epRowText, { color: colors.textPrimary }]}>{ep}</Text>
                  <Ionicons name="play-outline" size={17} color={colors.brandPrimary} />
                </Pressable>
              ))}
            </ScrollView>
          </SafeAreaView>
        )}
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingHorizontal: 24, paddingTop: 18, paddingBottom: 36 },
  screenTitle: { fontFamily: FONTS.display, fontSize: 30, lineHeight: 34, marginBottom: 16 },
  tabsRow: { borderBottomWidth: 1, marginBottom: 14 },
  tabItem: { paddingBottom: 11, marginRight: 20 },
  tabText: { fontFamily: FONTS.uiSemi, fontSize: 13 },
  trilhaCard: {
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 12,
    shadowColor: '#231A14',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.055,
    shadowRadius: 14,
    elevation: 2,
  },
  trilhaBadge: { fontFamily: FONTS.uiSemi, fontSize: 11, marginBottom: 4 },
  trilhaTitle: { fontFamily: FONTS.display, fontSize: 22, lineHeight: 26, marginBottom: 5 },
  trilhaDesc: { fontFamily: FONTS.uiRegular, fontSize: 13, lineHeight: 19, marginBottom: 12 },
  footRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  progressTrack: { flex: 1, height: 2.5, borderRadius: 2, overflow: 'hidden' },
  progressFill: { height: '100%' },
  pctText: { fontFamily: FONTS.uiMedium, fontSize: 11 },
  sosRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: RADII.lg,
    marginTop: 24,
  },
  sosTitle: { fontFamily: FONTS.uiSemi, fontSize: 13.5 },
  modalHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  backText: { fontFamily: FONTS.uiMedium, fontSize: 13.5 },
  modalLabel: { fontFamily: FONTS.uiBold, fontSize: 10.5, letterSpacing: 1.5 },
  epRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  epIdx: { fontFamily: FONTS.display, fontSize: 18, width: 24 },
  epRowText: { fontFamily: FONTS.uiRegular, fontSize: 13.5, flex: 1, lineHeight: 19 },
});
