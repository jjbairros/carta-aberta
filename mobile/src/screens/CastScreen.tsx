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
import { FONTS, RADII, SOFT_SHADOW } from '../theme/tokens';
import { useApp } from '../context/AppContext';
import { EpisodeItem, SERIES_CATALOG, SeriesKey } from '../data/ministryContent';
import { sortEpisodesChronologically } from '../services/youtubeService';
import {
  AnimatedSegmentedControl,
  FadeInView,
  HeavenlySkyBackdrop,
  SpringPressable,
} from '../components/SacredAtmosphere';

type ViewMode = 'chronological' | 'series' | 'saved';
type SortDirection = 'newest' | 'oldest';

export const CastScreen: React.FC = () => {
  const { colors, isDark } = useTheme();
  const {
    channelEpisodes,
    watchedEpisodeIds,
    favoriteEpisodeIds,
    toggleFavoriteEpisode,
    openEpisode,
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

  const renderEpisodeRow = (ep: EpisodeItem, idx: number) => {
    const isWatched = watchedEpisodeIds.includes(ep.id);
    const isFav = favoriteEpisodeIds.includes(ep.id);
    return (
      <FadeInView key={ep.id} delay={Math.min(idx * 45, 260)}>
        <SpringPressable
          scaleTo={0.98}
          onPress={() => openEpisode(ep)}
          style={[styles.epCard, { backgroundColor: colors.bgSurface }]}
        >
          <View style={styles.thumbWrap}>
            {ep.thumbnailUrl ? (
              <Image source={{ uri: ep.thumbnailUrl }} style={styles.thumbImg} resizeMode="cover" />
            ) : (
              <LinearGradient colors={['#151A22', '#342517']} style={styles.thumbGrad}>
                <Text style={styles.thumbCode}>{ep.code}</Text>
              </LinearGradient>
            )}
            <View style={styles.miniPlay}>
              <Ionicons name="play" size={11} color="#16120D" style={{ marginLeft: 1 }} />
            </View>
            {isWatched && (
              <View style={styles.watchedBadge}>
                <Text style={styles.watchedBadgeText}>✓</Text>
              </View>
            )}
          </View>

          <View style={{ flex: 1 }}>
            <Text numberOfLines={2} style={[styles.epTitle, { color: colors.textPrimary }]}>
              {ep.title}
            </Text>
            <Text style={[styles.epSub, { color: colors.textMuted }]}>
              {ep.isScheduled ? '📅 Programada · ' : ''}
              {ep.publishedLabel} · {ep.duration}
            </Text>
          </View>

          <Pressable
            onPress={e => {
              e.stopPropagation();
              toggleFavoriteEpisode(ep.id);
            }}
            hitSlop={10}
            style={styles.favBtn}
            accessibilityLabel="Favoritar episódio"
          >
            <Ionicons
              name={isFav ? 'star' : 'star-outline'}
              size={18}
              color={isFav ? colors.brandGold : colors.textMuted}
            />
          </Pressable>
        </SpringPressable>
      </FadeInView>
    );
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bgCanvas }]}>
      <HeavenlySkyBackdrop isDark={isDark} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <FadeInView delay={0}>
          <View style={styles.topRow}>
            <View>
              <Text style={[styles.screenTitle, { color: colors.textPrimary }]}>🎙️ Cast</Text>
              <Text style={[styles.screenSub, { color: colors.textSecondary }]}>
                Vídeos oficiais do canal @cartabertacast
              </Text>
            </View>
            {viewMode === 'chronological' && (
              <SpringPressable
                onPress={() => setSortDir(prev => (prev === 'newest' ? 'oldest' : 'newest'))}
                style={[styles.sortPill, { backgroundColor: colors.bgSurface }]}
              >
                <Text style={[styles.sortText, { color: colors.brandPrimary }]}>
                  {sortDir === 'newest' ? '↓ Recentes' : '↑ Antigos'}
                </Text>
              </SpringPressable>
            )}
          </View>
        </FadeInView>

        <FadeInView delay={50}>
          <AnimatedSegmentedControl
            options={[
              { key: 'chronological', label: '🕒 Recentes' },
              { key: 'series', label: '📚 Séries' },
              { key: 'saved', label: `⭐ Salvos (${favoriteEpisodeIds.length})` },
            ]}
            value={viewMode}
            onChange={setViewMode}
            bgColor={colors.bgWarm}
            thumbColor={colors.bgSurface}
            activeTextColor={colors.brandPrimary}
            inactiveTextColor={colors.textSecondary}
            style={{ marginBottom: 14 }}
          />
        </FadeInView>

        <FadeInView delay={90}>
          <View style={[styles.searchBox, { backgroundColor: colors.bgSurface }]}>
            <Ionicons name="search-outline" size={16} color={colors.textMuted} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Buscar vídeo ou versículo..."
              placeholderTextColor={colors.textMuted}
              style={[styles.searchInput, { color: colors.textPrimary }]}
            />
            {query.length > 0 && (
              <Pressable onPress={() => setQuery('')}>
                <Ionicons name="close-circle" size={18} color={colors.textMuted} />
              </Pressable>
            )}
          </View>
        </FadeInView>

        {(viewMode === 'chronological' || viewMode === 'saved') &&
          (filteredEpisodes.length > 0 ? (
            filteredEpisodes.map(renderEpisodeRow)
          ) : (
            <Text style={[styles.emptyMsg, { color: colors.textMuted }]}>
              {viewMode === 'saved'
                ? 'Toque na estrelinha ☆ de qualquer vídeo para montar sua lista salva.'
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
                  style={styles.seriesHead}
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
                    color={colors.brandPrimary}
                  />
                </Pressable>
                {!isCollapsed && items.map(renderEpisodeRow)}
              </View>
            );
          })}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingHorizontal: 22, paddingTop: 18, paddingBottom: 34 },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  screenTitle: { fontFamily: FONTS.display, fontSize: 32, lineHeight: 36 },
  screenSub: { fontFamily: FONTS.uiRegular, fontSize: 12.5, marginTop: 2 },
  sortPill: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: RADII.pill,
    ...SOFT_SHADOW,
  },
  sortText: { fontFamily: FONTS.uiSemi, fontSize: 12 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: RADII.pill,
    paddingHorizontal: 16,
    paddingVertical: 11,
    marginBottom: 16,
    ...SOFT_SHADOW,
  },
  searchInput: { flex: 1, fontFamily: FONTS.uiRegular, fontSize: 13.5 },
  seriesBlock: { marginTop: 10, marginBottom: 10 },
  seriesHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 8,
    marginBottom: 8,
  },
  seriesTitle: { fontFamily: FONTS.display, fontSize: 22, lineHeight: 25 },
  seriesSub: { fontFamily: FONTS.uiRegular, fontSize: 11.5, marginTop: 2 },
  epCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    padding: 11,
    borderRadius: RADII.lg,
    marginBottom: 11,
    ...SOFT_SHADOW,
  },
  thumbWrap: {
    width: 100,
    height: 62,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#131821',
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
    backgroundColor: 'rgba(236, 203, 137, 0.94)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  watchedBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: 'rgba(154, 111, 52, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  watchedBadgeText: { fontFamily: FONTS.uiBold, fontSize: 10, color: '#FFFFFF' },
  epTitle: { fontFamily: FONTS.uiSemi, fontSize: 13.5, lineHeight: 18.5, marginBottom: 4 },
  epSub: { fontFamily: FONTS.uiRegular, fontSize: 11 },
  favBtn: { padding: 6 },
  emptyMsg: { fontFamily: FONTS.uiRegular, fontSize: 13, textAlign: 'center', marginTop: 28 },
});
