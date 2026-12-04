import React from 'react';
import {
  Alert,
  Linking,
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

export const PlayerModal: React.FC = () => {
  const { colors } = useTheme();
  const {
    currentEpisode,
    isPlaying,
    playerMode,
    playbackSpeed,
    offlineIds,
    playerModalOpen,
    setPlayerModalOpen,
    togglePlay,
    setPlayerMode,
    cycleSpeed,
    toggleOffline,
    addJournalNote,
  } = useApp();

  const isOffline = offlineIds.includes(currentEpisode.id);

  const handleSaveMoment = () => {
    addJournalNote(
      'Reflexão',
      `${currentEpisode.code} · 28:14`,
      `Trecho marcado em “${currentEpisode.title}” (${currentEpisode.scripture}).`
    );
    Alert.alert('Trecho guardado', 'Salvo com o minuto exato na sua Minha Carta.');
  };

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
          <Text style={[styles.headerLabel, { color: colors.textMuted }]}>CARTA ABERTA CAST</Text>
          <Pressable onPress={() => toggleOffline(currentEpisode.id)}>
            <Ionicons
              name={isOffline ? 'checkmark-circle' : 'download-outline'}
              size={20}
              color={colors.brandPrimary}
            />
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {/* Palco minimalista estilo estúdio preto do YouTube */}
          <View style={styles.stage}>
            <View style={styles.modeToggle}>
              <Pressable
                onPress={() => setPlayerMode('audio')}
                style={[styles.modeBtn, playerMode === 'audio' && styles.modeBtnActive]}
              >
                <Text style={[styles.modeText, playerMode === 'audio' && styles.modeTextActive]}>
                  Áudio
                </Text>
              </Pressable>
              <Pressable
                onPress={() => setPlayerMode('video')}
                style={[styles.modeBtn, playerMode === 'video' && styles.modeBtnActive]}
              >
                <Text style={[styles.modeText, playerMode === 'video' && styles.modeTextActive]}>
                  Vídeo
                </Text>
              </Pressable>
            </View>

            <View>
              <Text style={styles.stageKicker}>
                {playerMode === 'video' ? 'VÍDEO DO CANAL' : 'ÁUDIO EM SEGUNDO PLANO'}
              </Text>
              <Text style={styles.stageTitle}>{currentEpisode.title}</Text>
              <Text style={styles.stageSub}>
                {currentEpisode.host} · {currentEpisode.scripture}
              </Text>
            </View>
          </View>

          {/* Barra de progresso fina */}
          <View style={styles.progressWrap}>
            <View style={[styles.progressTrack, { backgroundColor: colors.borderSubtle }]}>
              <View
                style={[styles.progressFill, { backgroundColor: colors.brandPrimary, width: '42%' }]}
              />
            </View>
            <View style={styles.timesRow}>
              <Text style={[styles.timeText, { color: colors.textMuted }]}>28:14</Text>
              <Text style={[styles.timeText, { color: colors.textMuted }]}>
                {currentEpisode.duration}
              </Text>
            </View>
          </View>

          {/* Controles serenos */}
          <View style={styles.controlsRow}>
            <Pressable onPress={cycleSpeed}>
              <Text style={[styles.speedText, { color: colors.textSecondary }]}>
                {playbackSpeed}x
              </Text>
            </Pressable>
            <Pressable hitSlop={10}>
              <Ionicons name="play-back-outline" size={22} color={colors.textPrimary} />
            </Pressable>
            <Pressable
              onPress={togglePlay}
              style={[styles.playBig, { backgroundColor: colors.textPrimary }]}
            >
              <Ionicons
                name={isPlaying ? 'pause' : 'play'}
                size={24}
                color={colors.bgCanvas}
              />
            </Pressable>
            <Pressable hitSlop={10}>
              <Ionicons name="play-forward-outline" size={22} color={colors.textPrimary} />
            </Pressable>
            <Pressable onPress={handleSaveMoment} hitSlop={10}>
              <Ionicons name="bookmark-outline" size={21} color={colors.brandPrimary} />
            </Pressable>
          </View>

          <Pressable
            onPress={() => Linking.openURL(currentEpisode.youtubeUrl)}
            style={[styles.ytRow, { borderColor: colors.borderSubtle }]}
          >
            <Ionicons name="logo-youtube" size={16} color={colors.textSecondary} />
            <Text style={[styles.ytText, { color: colors.textSecondary }]}>
              Assistir original no YouTube (@cartabertacast)
            </Text>
          </Pressable>

          <Text style={[styles.blockLabel, { color: colors.textSecondary }]}>CAPÍTULOS</Text>
          {currentEpisode.chapters.map((ch, idx) => (
            <View
              key={idx}
              style={[styles.chapterRow, { borderBottomColor: colors.borderSubtle }]}
            >
              <Text style={[styles.chapterLabel, { color: colors.textPrimary }]}>{ch.label}</Text>
              <Text style={[styles.chapterTime, { color: colors.brandPrimary }]}>{ch.time}</Text>
            </View>
          ))}

          <Text style={[styles.blockLabel, { color: colors.textSecondary, marginTop: 22 }]}>
            VERSÍCULOS CITADOS (ARA)
          </Text>
          {currentEpisode.verses.map((v, idx) => (
            <View key={idx} style={[styles.verseRow, { borderLeftColor: colors.brandGold }]}>
              <Text style={[styles.verseText, { color: colors.textPrimary }]}>{v.text}</Text>
              <Text style={[styles.verseRef, { color: colors.brandPrimary }]}>{v.ref}</Text>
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
  content: { paddingHorizontal: 24, paddingTop: 20, paddingBottom: 46 },
  stage: {
    backgroundColor: '#13161B',
    borderRadius: RADII.xl,
    padding: 22,
    minHeight: 190,
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  modeToggle: {
    alignSelf: 'flex-end',
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: 'rgba(243,238,230,0.18)',
    borderRadius: RADII.pill,
    padding: 2,
  },
  modeBtn: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: RADII.pill },
  modeBtnActive: { backgroundColor: '#CFA562' },
  modeText: { fontFamily: FONTS.uiMedium, fontSize: 11, color: 'rgba(243,238,230,0.72)' },
  modeTextActive: { color: '#14110D', fontFamily: FONTS.uiBold },
  stageKicker: { fontFamily: FONTS.uiBold, fontSize: 9.5, letterSpacing: 1.4, color: '#CFA562', marginBottom: 6 },
  stageTitle: { fontFamily: FONTS.display, fontSize: 26, color: '#F3EEE6', lineHeight: 30 },
  stageSub: { fontFamily: FONTS.uiRegular, fontSize: 12.5, color: 'rgba(243,238,230,0.75)', marginTop: 6 },
  progressWrap: { marginBottom: 18 },
  progressTrack: { height: 2.5, borderRadius: 2, overflow: 'hidden' },
  progressFill: { height: '100%' },
  timesRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 7 },
  timeText: { fontFamily: FONTS.uiMedium, fontSize: 11 },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginBottom: 22,
  },
  speedText: { fontFamily: FONTS.uiSemi, fontSize: 13 },
  playBig: { width: 58, height: 58, borderRadius: 29, alignItems: 'center', justifyContent: 'center' },
  ytRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    marginBottom: 22,
  },
  ytText: { fontFamily: FONTS.uiMedium, fontSize: 12.5 },
  blockLabel: { fontFamily: FONTS.uiBold, fontSize: 10.5, letterSpacing: 1.4, marginBottom: 8 },
  chapterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  chapterLabel: { fontFamily: FONTS.uiRegular, fontSize: 13.5, flex: 1, paddingRight: 10 },
  chapterTime: { fontFamily: FONTS.uiSemi, fontSize: 12 },
  verseRow: { paddingLeft: 14, borderLeftWidth: 2, marginBottom: 14 },
  verseText: { fontFamily: FONTS.displayItalic, fontSize: 18.5, lineHeight: 26 },
  verseRef: { fontFamily: FONTS.uiBold, fontSize: 10.5, letterSpacing: 0.8, marginTop: 6 },
});
