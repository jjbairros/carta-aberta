import React from 'react';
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
import { SacredDivider, SacredHalo } from './SacredAtmosphere';

export const PlayerModal: React.FC = () => {
  const { colors } = useTheme();
  const {
    currentEpisode,
    playerModalOpen,
    setPlayerModalOpen,
    addJournalNote,
  } = useApp();

  const handleSaveMoment = () => {
    addJournalNote(
      'Reflexão',
      `${currentEpisode.code} · YouTube`,
      `Palavra assistida: “${currentEpisode.title}” (${currentEpisode.scripture}).`
    );
    Alert.alert('Guardado ✒️', 'Salvo na sua Minha Carta.');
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
          <Text style={[styles.headerLabel, { color: colors.textMuted }]}>YOUTUBE · CAST</Text>
          <Pressable onPress={handleSaveMoment} hitSlop={10}>
            <Ionicons name="bookmark-outline" size={20} color={colors.brandPrimary} />
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {/* Player Oficial Embutido do YouTube (Zero hospedagem na VPS!) */}
          <View style={styles.playerFrame}>
            {Platform.OS === 'web' && currentEpisode.youtubeId ? (
              <iframe
                src={`https://www.youtube.com/embed/${currentEpisode.youtubeId}?rel=0`}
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

          <View style={styles.actionsRow}>
            <Pressable
              onPress={() => Linking.openURL(currentEpisode.youtubeUrl)}
              style={[styles.primaryBtn, { backgroundColor: colors.textPrimary }]}
            >
              <Ionicons name="logo-youtube" size={16} color="#E06C62" />
              <Text style={[styles.primaryBtnText, { color: colors.bgCanvas }]}>
                Abrir no YouTube
              </Text>
            </Pressable>

            <Pressable
              onPress={handleSaveMoment}
              style={[styles.secondaryBtn, { borderColor: colors.borderStrong }]}
            >
              <Text style={[styles.secondaryBtnText, { color: colors.textPrimary }]}>
                ✒️ Anotar
              </Text>
            </Pressable>
          </View>

          <SacredDivider color={colors.brandGold} marginVertical={20} />

          <Text style={[styles.blockLabel, { color: colors.textSecondary }]}>
            📖 PALAVRA &amp; VERSÍCULOS
          </Text>
          {currentEpisode.verses.map((v, idx) => (
            <View
              key={idx}
              style={[
                styles.verseCard,
                { backgroundColor: colors.bgSurface, borderColor: 'rgba(207, 165, 98, 0.3)' },
              ]}
            >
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
  content: { paddingHorizontal: 22, paddingTop: 18, paddingBottom: 46 },
  playerFrame: {
    width: '100%',
    height: 215,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#101215',
    borderWidth: 1,
    borderColor: 'rgba(229, 192, 123, 0.35)',
    marginBottom: 18,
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
  title: { fontFamily: FONTS.display, fontSize: 26, lineHeight: 30, marginBottom: 6 },
  sub: { fontFamily: FONTS.uiRegular, fontSize: 12.5, marginBottom: 16 },
  actionsRow: { flexDirection: 'row', gap: 10 },
  primaryBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: RADII.pill,
  },
  primaryBtnText: { fontFamily: FONTS.uiSemi, fontSize: 13 },
  secondaryBtn: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: RADII.pill,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: { fontFamily: FONTS.uiSemi, fontSize: 13 },
  blockLabel: { fontFamily: FONTS.uiBold, fontSize: 10.5, letterSpacing: 1.3, marginBottom: 12 },
  verseCard: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 10,
  },
  verseText: { fontFamily: FONTS.displayItalic, fontSize: 18.5, lineHeight: 26 },
  verseRef: { fontFamily: FONTS.uiBold, fontSize: 10.5, letterSpacing: 0.8, marginTop: 6 },
});
