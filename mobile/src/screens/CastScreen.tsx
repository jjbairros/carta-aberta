import React, { useMemo, useState } from 'react';
import {
  Image,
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
import { FONTS, RADII } from '../theme/tokens';
import { useApp } from '../context/AppContext';
import { EpisodeItem, SERIES_CATALOG, SeriesKey } from '../data/ministryContent';
import { sortEpisodesChronologically } from '../services/youtubeService';
import { FadeInView } from '../components/SacredAtmosphere';

type ViewMode = 'chronological' | 'series' | 'saved';
type SortDirection = 'newest' | 'oldest';

export const CastScreen: React.FC = () => {
  const { colors } = useTheme();
  const {
    channelEpisodes,
    watchedEpisodeIds,
    favoriteEpisodeIds,
    toggleWatchedEpisode,
    toggleFavoriteEpisode,
    openEpisode,
    toggleVigiliaReminder,
    vigiliaReminded,
  } = useApp();

  const [viewMode, setViewMode] = useState<ViewMode>('chronological');
  const [sortDir, setSortDir] = useState<SortDirection>('newest');
  const [query, setQuery] = useState('');
  const [collapsedSeries, setCollapsedSeries] = useState<Record<string, boolean>>({});

  const filteredEpisodes = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = channelEpisodes.filter(ep => {
      if (viewMode === 'saved' && !favoriteEpisodeIds.includes(ep.id)) return false;
      if (!q) return true;
      return (
        ep.title.toLowerCase().includes(q) ||
        ep.scripture.toLowerCase().includes(q) ||
        ep.seriesLabel.toLowerCase().includes(q)
      );
    });
    return sortEpisodesChronologically(base, sortDir);
  }, [channelEpisodes, query, sortDir, viewMode, favoriteEpisodeIds]);

  const groupedBySeries = useMemo(() => {
    return SERIES_CATALOG.map(series => ({
      series,
      items: filteredEpisodes.filter(ep => ep.series === series.key),
    })).filter(group => group.items.length > 0);
  }, [filteredEpisodes]);

  const toggleSeriesCollapse = (key: SeriesKey) => {
    setCollapsedSeries(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const renderEpisodeRow = (ep: EpisodeItem) => {
    const isWatched = watchedEpisodeIds.includes(ep.id);
    const isFav = favoriteEpisodeIds.includes(ep.id);
    return (
      <Pressable
        key={ep.id}
        onPress={() => openEpisode(ep)}
        style={[
          styles.epCard,
          {
            backgroundColor: colors.bgSurface,
            borderColor: isWatched ? 'rgba(207, 165, 98, 0.5)' : 'rgba(207, 165, 98, 0.25)',
          },
        ]}
      >
        <View style={styles.thumbWrap}>
          {ep.thumbnailUrl ? (
            <Image source={{ uri: ep.thumbnailUrl }} style={styles.thumbImg} resizeMode="cover" />
          ) : (
            <LinearGradient colors={['#161B24', '#332518']} style={styles.thumbGrad}>
              <Text style={styles.thumbCode}>{ep.code}</Text>
            </LinearGradient>
          )}
          <View style={styles.miniPlay}>
            <Ionicons name="play" size={11} color="#16120D" style={{ marginLeft: 1 }} />
          </View>
        </View>

        <View style={{ flex: 1 }}>
          <Text numberOfLines={2} style={[styles.epTitle, { color: colors.textPrimary }]}>
            {ep.title}
          </Text>
          <Text style={[styles.epSub, { color: colors.textMuted }]}>
            {ep.isScheduled ? '📅 Programada · ' : ''}
            {ep.publishedLabel} · {ep.duration}
          </Text>

          <View style={styles.epMetaActions}>
            <Pressable
              onPress={e => {
                e.stopPropagation();
                toggleWatchedEpisode(ep.id);
              }}
              hitSlop={6}
            >
              <Text
                style={[
                  styles.microAction,
                  { color: isWatched ? colors.brandPrimary : colors.textMuted },
                ]}
              >
                {isWatched ? '✓ Assistido' : '○ Marcar visto'}
              </Text>
            </Pressable>

            <Pressable
              onPress={e => {
                e.stopPropagation();
                toggleFavoriteEpisode(ep.id);
              }}
              hitSlop={6}
            >
              <Text
                style={[
                  styles.microAction,
                  { color: isFav ? colors.brandPrimary : colors.textMuted },
                ]}
              >
                {isFav ? '⭐ Salvo' : '☆ Salvar'}
              </Text>
            </Pressable>

            {ep.isScheduled && (
              <Pressable
                onPress={e => {
                  e.stopPropagation();
                  toggleVigiliaReminder();
                }}
              >
                <Text style={[styles.microAction, { color: colors.brandPrimary }]}>
                  {vigiliaReminded ? '🔔 Ativo' : '🔔 Lembrar'}
                </Text>
              </Pressable>
            )}
          </View>
        </View>
      </Pressable>
    );
  };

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

        {/* Alternador: Cronológico | Por Séries | Salvos */}
        <View style={[styles.modeTabs, { borderBottomColor: colors.borderSubtle }]}>
          {(
            [
              { key: 'chronological', label: '🕒 Cronológico' },
              { key: 'series', label: '📚 Séries' },
              { key: 'saved', label: `⭐ Salvos (${favoriteEpisodeIds.length})` },
            ] as { key: ViewMode; label: string }[]
          ).map(tab => {
            const active = viewMode === tab.key;
            return (
              <Pressable
                key={tab.key}
                onPress={() => setViewMode(tab.key)}
                style={[
                  styles.modeTab,
                  active && {
                    borderBottomColor: colors.brandPrimary,
                    borderBottomWidth: 2,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.modeTabText,
                    { color: active ? colors.textPrimary : colors.textMuted },
                  ]}
                >
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={[styles.searchBox, { backgroundColor: colors.bgWarm }]}>
          <Ionicons name="search-outline" size={16} color={colors.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Buscar vídeo do canal..."
            placeholderTextColor={colors.textMuted}
            style={[styles.searchInput, { color: colors.textPrimary }]}
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery('')}>
              <Ionicons name="close-outline" size={18} color={colors.textMuted} />
            </Pressable>
          )}
        </View>

        <FadeInView>
          {(viewMode === 'chronological' || viewMode === 'saved') &&
            (filteredEpisodes.length > 0 ? (
              filteredEpisodes.map(renderEpisodeRow)
            ) : (
              <Text style={[styles.emptyMsg, { color: colors.textMuted }]}>
                {viewMode === 'saved'
                  ? 'Toque em “☆ Salvar” em qualquer vídeo para montar sua lista favorita.'
                  : 'Nenhum vídeo encontrado para esta busca.'}
              </Text>
            ))}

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
        </FadeInView>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 18, paddingBottom: 38 },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  screenTitle: { fontFamily: FONTS.display, fontSize: 30, lineHeight: 34 },
  sortBtn: { paddingVertical: 4 },
  sortText: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
  modeTabs: { flexDirection: 'row', borderBottomWidth: 1, marginBottom: 14, gap: 18 },
  modeTab: { paddingBottom: 10 },
  modeTabText: { fontFamily: FONTS.uiSemi, fontSize: 13 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: RADII.md,
    paddingHorizontal: 13,
    paddingVertical: 10,
    marginBottom: 14,
  },
  searchInput: { flex: 1, fontFamily: FONTS.uiRegular, fontSize: 13.5 },
  seriesBlock: { marginTop: 12, marginBottom: 8 },
  seriesHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingBottom: 9,
    marginBottom: 10,
    borderBottomWidth: 1,
  },
  seriesTitle: { fontFamily: FONTS.display, fontSize: 21, lineHeight: 24 },
  seriesSub: { fontFamily: FONTS.uiRegular, fontSize: 11.5, marginTop: 2 },
  epCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 10,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 10,
    shadowColor: '#231A14',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  thumbWrap: {
    width: 96,
    height: 60,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#151922',
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbImg: { width: '100%', height: '100%' },
  thumbGrad: { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' },
  thumbCode: { fontFamily: FONTS.display, fontSize: 16, color: '#E5C07B' },
  miniPlay: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(231, 197, 130, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  epTitle: { fontFamily: FONTS.uiSemi, fontSize: 13.5, lineHeight: 18, marginBottom: 3 },
  epSub: { fontFamily: FONTS.uiRegular, fontSize: 11 },
  epMetaActions: { flexDirection: 'row', gap: 12, marginTop: 5, flexWrap: 'wrap' },
  microAction: { fontFamily: FONTS.uiSemi, fontSize: 11 },
  emptyMsg: { fontFamily: FONTS.uiRegular, fontSize: 13, textAlign: 'center', marginTop: 26 },
});
