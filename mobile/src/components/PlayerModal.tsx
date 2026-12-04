import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  Linking,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../theme/ThemeContext';
import { FONTS, RADII } from '../theme/tokens';
import { useApp } from '../context/AppContext';
import { getStudyGuideForEpisode, parseChapterSeconds } from '../data/ministryContent';
import { SacredDivider, SacredHalo } from './SacredAtmosphere';

export const PlayerModal: React.FC = () => {
  const { colors } = useTheme();
  const {
    currentEpisode,
    playerModalOpen,
    setPlayerModalOpen,
    watchedEpisodeIds,
    favoriteEpisodeIds,
    highlightedVerses,
    toggleWatchedEpisode,
    toggleFavoriteEpisode,
    toggleHighlightVerse,
    openVerseCard,
    addJournalNote,
  } = useApp();

  const [startSeconds, setStartSeconds] = useState<number>(0);

  useEffect(() => {
    setStartSeconds(0);
  }, [currentEpisode.id]);

  const isWatched = watchedEpisodeIds.includes(currentEpisode.id);
  const isFav = favoriteEpisodeIds.includes(currentEpisode.id);
  const guide = getStudyGuideForEpisode(currentEpisode);

  const handleSaveMoment = () => {
    addJournalNote(
      'Reflexão',
      `${currentEpisode.code} · YouTube`,
      `Palavra assistida: “${currentEpisode.title}” (${currentEpisode.scripture}).`
    );
    Alert.alert('Guardado ✒️', 'Salvo na sua Minha Carta.');
  };

  const handleOpenChapter = (time: string) => {
    const secs = parseChapterSeconds(time);
    setStartSeconds(secs);
    if (Platform.OS !== 'web') {
      const sep = currentEpisode.youtubeUrl.includes('?') ? '&' : '?';
      Linking.openURL(`${currentEpisode.youtubeUrl}${sep}t=${secs}s`);
    }
  };

  const embedSrc = currentEpisode.youtubeId
    ? `https://www.youtube.com/embed/${currentEpisode.youtubeId}?rel=0${
        startSeconds > 0 ? `&start=${startSeconds}&autoplay=1` : ''
      }`
    : '';

  return (
    <Modal
      visible={playerModalOpen}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={() => setPlayerModalOpen(false)}
    >
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.bgCanvas }]}>
        <View style={[styles.header, { borderBottomColor: colors.borderSubtle }]}>
          <Pressable onPress={() => setPlayerModalOpen(false)} style={styles.backBtn}>
            <Ionicons name="chevron-down" size={20} color={colors.textPrimary} />
            <Text style={[styles.backText, { color: colors.textPrimary }]}>Fechar</Text>
          </Pressable>
          <Text style={[styles.headerLabel, { color: colors.textMuted }]}>YOUTUBE · ESTUDO</Text>
          <Pressable onPress={() => toggleFavoriteEpisode(currentEpisode.id)} hitSlop={10}>
            <Text style={{ fontSize: 18 }}>{isFav ? '⭐' : '☆'}</Text>
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {/* Player Oficial Embutido do YouTube (Zero hospedagem na VPS!) */}
          <View style={styles.playerFrame}>
            {Platform.OS === 'web' && currentEpisode.youtubeId ? (
              <iframe
                key={`${currentEpisode.youtubeId}-${startSeconds}`}
                src={embedSrc}
                title={currentEpisode.title}
                style={{ width: '100%', height: '100%', border: 0 }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <Pressable
                style={styles.nativeThumbWrap}
                onPress={() => Linking.openURL(currentEpisode.youtubeUrl)}
              >
                {currentEpisode.thumbnailUrl ? (
                  <Image
                    source={{ uri: currentEpisode.thumbnailUrl }}
                    style={styles.thumbImg}
                    resizeMode="cover"
                  />
                ) : (
                  <LinearGradient colors={['#141922', '#352617']} style={styles.thumbGrad}>
                    <SacredHalo size={160} color="#E5C07B" />
                    <Text style={styles.thumbCode}>{currentEpisode.code}</Text>
                  </LinearGradient>
                )}
                <View style={styles.playOverlay}>
                  <Ionicons name="play" size={24} color="#16120D" style={{ marginLeft: 2 }} />
                </View>
              </Pressable>
            )}
          </View>

          <Text style={[styles.kicker, { color: colors.brandPrimary }]}>
            {currentEpisode.seriesLabel.toUpperCase()}
          </Text>
          <Text style={[styles.title, { color: colors.textPrimary }]}>{currentEpisode.title}</Text>
          <Text style={[styles.sub, { color: colors.textSecondary }]}>
            {currentEpisode.host} · {currentEpisode.publishedLabel}
          </Text>

          {/* Ações rápidas: Assistido, Favorito, Cartão, Anotar */}
          <View style={styles.quickChips}>
            <Pressable
              onPress={() => toggleWatchedEpisode(currentEpisode.id)}
              style={[
                styles.chipBtn,
                {
                  borderColor: isWatched ? colors.brandPrimary : colors.borderStrong,
                  backgroundColor: isWatched ? colors.brandPrimarySoft : colors.bgSurface,
                },
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  { color: isWatched ? colors.brandPrimary : colors.textSecondary },
                ]}
              >
                {isWatched ? '✓ Já assisti' : '○ Marcar assistido'}
              </Text>
            </Pressable>

            <Pressable
              onPress={() => toggleFavoriteEpisode(currentEpisode.id)}
              style={[
                styles.chipBtn,
                {
                  borderColor: isFav ? colors.brandPrimary : colors.borderStrong,
                  backgroundColor: isFav ? colors.brandPrimarySoft : colors.bgSurface,
                },
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  { color: isFav ? colors.brandPrimary : colors.textSecondary },
                ]}
              >
                {isFav ? '⭐ Salvo' : '☆ Favoritar'}
              </Text>
            </Pressable>

            <Pressable
              onPress={handleSaveMoment}
              style={[styles.chipBtn, { borderColor: colors.borderStrong, backgroundColor: colors.bgSurface }]}
            >
              <Text style={[styles.chipText, { color: colors.textSecondary }]}>✒️ Anotar</Text>
            </Pressable>

            <Pressable
              onPress={() => {
                const v = currentEpisode.verses[0];
                setPlayerModalOpen(false);
                openVerseCard({
                  quote: v?.text || `“${currentEpisode.title}”`,
                  refLabel: v?.ref || currentEpisode.scripture,
                });
              }}
              style={[styles.chipBtn, { borderColor: colors.brandGold, backgroundColor: colors.brandGoldSoft }]}
            >
              <Text style={[styles.chipText, { color: colors.brandPrimary }]}>✨ Cartão</Text>
            </Pressable>
          </View>

          <Pressable
            onPress={() => Linking.openURL(currentEpisode.youtubeUrl)}
            style={[styles.primaryBtn, { backgroundColor: colors.textPrimary }]}
          >
            <Ionicons name="logo-youtube" size={16} color="#E06C62" />
            <Text style={[styles.primaryBtnText, { color: colors.bgCanvas }]}>
              Assistir direto no YouTube (@cartabertacast)
            </Text>
          </Pressable>

          {/* Capítulos clicáveis */}
          {currentEpisode.chapters.length > 0 && (
            <>
              <SacredDivider color={colors.brandGold} marginVertical={18} />
              <Text style={[styles.blockLabel, { color: colors.textSecondary }]}>
                ⏱️ CAPÍTULOS DO EPISÓDIO
              </Text>
              {currentEpisode.chapters.map((ch, idx) => (
                <Pressable
                  key={idx}
                  onPress={() => handleOpenChapter(ch.time)}
                  style={[styles.chapterRow, { borderBottomColor: colors.borderSubtle }]}
                >
                  <Text style={[styles.chapterTime, { color: colors.brandPrimary }]}>{ch.time}</Text>
                  <Text style={[styles.chapterLabel, { color: colors.textPrimary }]}>{ch.label}</Text>
                  <Ionicons name="play-circle-outline" size={18} color={colors.brandPrimary} />
                </Pressable>
              ))}
            </>
          )}

          {/* Guia de Estudo do Episódio */}
          <SacredDivider color={colors.brandGold} marginVertical={18} />
          <Text style={[styles.blockLabel, { color: colors.textSecondary }]}>
            ✨ GUIA DE ESTUDO · RESUMO EM 3 PONTOS
          </Text>
          <View
            style={[
              styles.guideCard,
              { backgroundColor: colors.bgSurface, borderColor: 'rgba(207, 165, 98, 0.28)' },
            ]}
          >
            {guide.summaryPoints.map((pt, idx) => (
              <View key={idx} style={styles.pointRow}>
                <Text style={[styles.pointNum, { color: colors.brandPrimary }]}>{idx + 1}.</Text>
                <Text style={[styles.pointText, { color: colors.textPrimary }]}>{pt}</Text>
              </View>
            ))}
          </View>

          {/* Versículos ARA clicáveis (Marca-texto amarelo + Cartão) */}
          <Text style={[styles.blockLabel, { color: colors.textSecondary, marginTop: 18 }]}>
            📖 VERSÍCULOS CITADOS (TOQUE PARA GRIFAR 💛)
          </Text>
          {currentEpisode.verses.map((v, idx) => {
            const isHighlighted = highlightedVerses.some(
              h => h.ref === v.ref && h.text === v.text
            );
            return (
              <View
                key={idx}
                style={[
                  styles.verseCard,
                  {
                    backgroundColor: colors.bgSurface,
                    borderColor: isHighlighted ? colors.brandGold : 'rgba(207, 165, 98, 0.3)',
                  },
                ]}
              >
                <Pressable onPress={() => toggleHighlightVerse(v.ref, v.text)}>
                  <Text
                    style={[
                      styles.verseText,
                      {
                        color: colors.textPrimary,
                        backgroundColor: isHighlighted ? colors.bibleHighlight : 'transparent',
                      },
                    ]}
                  >
                    {v.text}
                  </Text>
                </Pressable>
                <View style={styles.verseFooter}>
                  <Text style={[styles.verseRef, { color: colors.brandPrimary }]}>{v.ref}</Text>
                  <View style={{ flexDirection: 'row', gap: 12 }}>
                    <Pressable onPress={() => toggleHighlightVerse(v.ref, v.text)}>
                      <Text style={[styles.miniLink, { color: colors.brandPrimary }]}>
                        {isHighlighted ? '💛 Grifado' : '🖍️ Grifar'}
                      </Text>
                    </Pressable>
                    <Pressable
                      onPress={() => {
                        setPlayerModalOpen(false);
                        openVerseCard({ quote: v.text, refLabel: v.ref });
                      }}
                    >
                      <Text style={[styles.miniLink, { color: colors.brandPrimary }]}>
                        ✨ Cartão
                      </Text>
                    </Pressable>
                  </View>
                </View>
              </View>
            );
          })}

          {/* 2 Perguntas Práticas */}
          <Text style={[styles.blockLabel, { color: colors.textSecondary, marginTop: 18 }]}>
            💬 2 PERGUNTAS PRÁTICAS PARA APLICAR HOJE
          </Text>
          {guide.reflectionQuestions.map((q, idx) => (
            <View
              key={idx}
              style={[styles.questionCard, { backgroundColor: colors.bgWarm }]}
            >
              <Text style={[styles.questionText, { color: colors.textPrimary }]}>• {q}</Text>
            </View>
          ))}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  backText: { fontFamily: FONTS.uiMedium, fontSize: 13.5 },
  headerLabel: { fontFamily: FONTS.uiBold, fontSize: 10.5, letterSpacing: 1.5 },
  content: { paddingHorizontal: 22, paddingTop: 18, paddingBottom: 46 },
  playerFrame: {
    width: '100%',
    height: 215,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#101215',
    borderWidth: 1,
    borderColor: 'rgba(229, 192, 123, 0.35)',
    marginBottom: 16,
  },
  nativeThumbWrap: { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' },
  thumbImg: { width: '100%', height: '100%' },
  thumbGrad: { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' },
  thumbCode: { fontFamily: FONTS.display, fontSize: 34, color: '#E5C07B' },
  playOverlay: {
    position: 'absolute',
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(231, 197, 130, 0.94)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  kicker: { fontFamily: FONTS.uiBold, fontSize: 10, letterSpacing: 1.2, marginBottom: 4 },
  title: { fontFamily: FONTS.display, fontSize: 25, lineHeight: 29, marginBottom: 6 },
  sub: { fontFamily: FONTS.uiRegular, fontSize: 12.5, marginBottom: 14 },
  quickChips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
  chipBtn: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: RADII.pill,
    borderWidth: 1,
  },
  chipText: { fontFamily: FONTS.uiSemi, fontSize: 12 },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: RADII.pill,
  },
  primaryBtnText: { fontFamily: FONTS.uiSemi, fontSize: 13 },
  blockLabel: { fontFamily: FONTS.uiBold, fontSize: 10.5, letterSpacing: 1.2, marginBottom: 10 },
  chapterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 11,
    borderBottomWidth: 1,
  },
  chapterTime: { fontFamily: FONTS.uiBold, fontSize: 12, width: 44 },
  chapterLabel: { fontFamily: FONTS.uiRegular, fontSize: 13, flex: 1 },
  guideCard: { padding: 15, borderRadius: 16, borderWidth: 1, gap: 10 },
  pointRow: { flexDirection: 'row', gap: 8 },
  pointNum: { fontFamily: FONTS.uiBold, fontSize: 13 },
  pointText: { fontFamily: FONTS.uiRegular, fontSize: 13.5, lineHeight: 20, flex: 1 },
  verseCard: { padding: 15, borderRadius: 16, borderWidth: 1, marginBottom: 10 },
  verseText: { fontFamily: FONTS.displayItalic, fontSize: 18.5, lineHeight: 26 },
  verseFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  verseRef: { fontFamily: FONTS.uiBold, fontSize: 10.5, letterSpacing: 0.8 },
  miniLink: { fontFamily: FONTS.uiSemi, fontSize: 11.5 },
  questionCard: { padding: 13, borderRadius: 14, marginBottom: 8 },
  questionText: { fontFamily: FONTS.uiRegular, fontSize: 13.5, lineHeight: 20 },
});
