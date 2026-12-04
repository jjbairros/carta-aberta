import React, { useMemo, useState } from 'react';
import {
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
import { EPISODES, EpisodeItem, SERIES_CATALOG, SeriesKey } from '../data/ministryContent';
import { sortEpisodesChronologically } from '../services/youtubeService';

type ViewMode = 'chronological' | 'series';
type SortDirection = 'newest' | 'oldest';

export const CastScreen: React.FC = () => {
  const { colors } = useTheme();
  const { openEpisode, toggleVigiliaReminder, vigiliaReminded } = useApp();

  const [viewMode, setViewMode] = useState<ViewMode>('chronological');
  const [sortDir, setSortDir] = useState<SortDirection>('newest');
  const [query, setQuery] = useState('');
  const [collapsedSeries, setCollapsedSeries] = useState<Record<string, boolean>>({});

  const filteredEpisodes = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = EPISODES.filter(ep => {
      if (!q) return true;
      return (
        ep.title.toLowerCase().includes(q) ||
        ep.scripture.toLowerCase().includes(q) ||
        ep.seriesLabel.toLowerCase().includes(q)
      );
    });
    return sortEpisodesChronologically(base, sortDir);
  }, [query, sortDir]);

  const groupedBySeries = useMemo(() => {
    return SERIES_CATALOG.map(series => ({
      series,
      items: filteredEpisodes.filter(ep => ep.series === series.key),
    })).filter(group => group.items.length > 0);
  }, [filteredEpisodes]);

  const toggleSeriesCollapse = (key: SeriesKey) => {
    setCollapsedSeries(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const renderEpisodeRow = (ep: EpisodeItem) => (
    <Pressable
      key={ep.id}
      onPress={() => openEpisode(ep)}
      style={[styles.epRow, { borderBottomColor: colors.borderSubtle }]}
    >
      <View
        style={[
          styles.epThumb,
          {
            backgroundColor: ep.isScheduled ? '#171A1F' : colors.bgWarm,
            borderColor: colors.borderSubtle,
          },
        ]}
      >
        <Text
          style={[
            styles.epThumbCode,
            { color: ep.isScheduled ? '#DFB97B' : colors.textPrimary },
          ]}
        >
          {ep.code}
        </Text>
      </View>

      <View style={{ flex: 1 }}>
        <Text numberOfLines={2} style={[styles.epTitle, { color: colors.textPrimary }]}>
          {ep.title}
        </Text>
        <Text style={[styles.epSub, { color: colors.textMuted }]}>
          {ep.isScheduled ? '📅 Programada · ' : ''}
          {ep.publishedLabel} · {ep.duration}
        </Text>

        {ep.isScheduled && (
          <Pressable
            onPress={e => {
              e.stopPropagation();
              toggleVigiliaReminder();
            }}
            style={styles.remindInline}
          >
            <Text style={[styles.remindInlineText, { color: colors.brandPrimary }]}>
              {vigiliaReminded ? '🔔 Lembrete ativado' : '🔔 Avisar ao vivo'}
            </Text>
          </Pressable>
        )}
      </View>

      <Ionicons
        name={ep.isScheduled ? 'time-outline' : 'play-circle-outline'}
        size={26}
        color={colors.textMuted}
      />
    </Pressable>
  );

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bgCanvas }]}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.topRow}>
          <Text style={[styles.screenTitle, { color: colors.textPrimary }]}>🎙️ Cast</Text>
          {viewMode === 'chronological' && (
            <Pressable
              onPress={() => setSortDir(prev => (prev === 'newest' ? 'oldest' : 'newest'))}
              style={styles.sortBtn}
            >
              <Text style={[styles.sortText, { color: colors.brandPrimary }]}>
                {sortDir === 'newest' ? '↓ Recentes' : '↑ Antigos'}
              </Text>
            </Pressable>
          )}
        </View>

        {/* Alternador limpo: Cronológico | Por Séries */}
        <View style={[styles.modeTabs, { borderBottomColor: colors.borderSubtle }]}>
          <Pressable
            onPress={() => setViewMode('chronological')}
            style={[
              styles.modeTab,
              viewMode === 'chronological' && {
                borderBottomColor: colors.brandPrimary,
                borderBottomWidth: 2,
              },
            ]}
          >
            <Text
              style={[
                styles.modeTabText,
                { color: viewMode === 'chronological' ? colors.textPrimary : colors.textMuted },
              ]}
            >
              🕒 Cronológico
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setViewMode('series')}
            style={[
              styles.modeTab,
              viewMode === 'series' && {
                borderBottomColor: colors.brandPrimary,
                borderBottomWidth: 2,
              },
            ]}
          >
            <Text
              style={[
                styles.modeTabText,
                { color: viewMode === 'series' ? colors.textPrimary : colors.textMuted },
              ]}
            >
              📚 Por Séries
            </Text>
          </Pressable>
        </View>

        {/* Busca enxuta */}
        <View style={[styles.searchBox, { backgroundColor: colors.bgWarm }]}>
          <Ionicons name="search-outline" size={16} color={colors.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Buscar vídeo ou série..."
            placeholderTextColor={colors.textMuted}
            style={[styles.searchInput, { color: colors.textPrimary }]}
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery('')}>
              <Ionicons name="close-outline" size={18} color={colors.textMuted} />
            </Pressable>
          )}
        </View>

        {viewMode === 'chronological' && filteredEpisodes.map(renderEpisodeRow)}

        {viewMode === 'series' &&
          groupedBySeries.map(({ series, items }) => {
            const isCollapsed = !!collapsedSeries[series.key];
            return (
              <View key={series.key} style={styles.seriesBlock}>
                <Pressable
                  onPress={() => toggleSeriesCollapse(series.key)}
                  style={[styles.seriesHead, { borderBottomColor: colors.borderSubtle }]}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.seriesTitle, { color: colors.textPrimary }]}>
                      {series.title}
                    </Text>
                    <Text style={[styles.seriesSub, { color: colors.textMuted }]}>
                      {items.length} {items.length === 1 ? 'vídeo' : 'vídeos'}
                    </Text>
                  </View>
                  <Ionicons
                    name={isCollapsed ? 'chevron-down' : 'chevron-up'}
                    size={18}
                    color={colors.textMuted}
                  />
                </Pressable>
                {!isCollapsed && items.map(renderEpisodeRow)}
              </View>
            );
          })}

        {filteredEpisodes.length === 0 && (
          <Text style={[styles.empty, { color: colors.textMuted }]}>
            Nenhum vídeo encontrado.
          </Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingHorizontal: 24, paddingTop: 18, paddingBottom: 36 },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  screenTitle: { fontFamily: FONTS.display, fontSize: 30, lineHeight: 34 },
  sortBtn: { paddingVertical: 4 },
  sortText: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
  modeTabs: { flexDirection: 'row', borderBottomWidth: 1, marginBottom: 14, gap: 24 },
  modeTab: { paddingBottom: 10 },
  modeTabText: { fontFamily: FONTS.uiSemi, fontSize: 13.5 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: RADII.md,
    paddingHorizontal: 13,
    paddingVertical: 10,
    marginBottom: 10,
  },
  searchInput: { flex: 1, fontFamily: FONTS.uiRegular, fontSize: 13.5 },
  seriesBlock: { marginTop: 14, marginBottom: 6 },
  seriesHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingBottom: 9,
    borderBottomWidth: 1,
  },
  seriesTitle: { fontFamily: FONTS.display, fontSize: 21, lineHeight: 24 },
  seriesSub: { fontFamily: FONTS.uiRegular, fontSize: 11.5, marginTop: 2 },
  epRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  epThumb: {
    width: 44,
    height: 44,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  epThumbCode: { fontFamily: FONTS.display, fontSize: 14 },
  epTitle: { fontFamily: FONTS.uiSemi, fontSize: 14, lineHeight: 19, marginBottom: 3 },
  epSub: { fontFamily: FONTS.uiRegular, fontSize: 11.5 },
  remindInline: { marginTop: 5 },
  remindInlineText: { fontFamily: FONTS.uiSemi, fontSize: 11.5 },
  empty: { fontFamily: FONTS.uiRegular, fontSize: 13.5, textAlign: 'center', marginTop: 30 },
});
