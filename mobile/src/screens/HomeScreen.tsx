import React from 'react';
import {
  Image,
  Linking,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../theme/ThemeContext';
import { FONTS, RADII } from '../theme/tokens';
import { useApp } from '../context/AppContext';
import { BrandLogo } from '../components/BrandLogo';
import {
  FadeInView,
  FloatingLightParticles,
  SacredBookRayIcon,
  SacredDivider,
  SacredHalo,
} from '../components/SacredAtmosphere';
import { DEVOTIONALS_BY_PERSONA } from '../data/ministryContent';

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { colors, isDark, fontScale, toggleTheme } = useTheme();
  const {
    persona,
    userName,
    userAvatarUrl,
    profileCompleted,
    vigiliaReminded,
    isHostsLiveNow,
    liveNowTitle,
    unreadNotificationsCount,
    channelEpisodes,
    toggleVigiliaReminder,
    setProfileModalOpen,
    setDevotionalModalOpen,
    setNotificationsModalOpen,
    openEpisode,
  } = useApp();

  const dev = DEVOTIONALS_BY_PERSONA[persona];
  const featuredEp =
    channelEpisodes.find(e => Boolean(e.thumbnailUrl)) ||
    channelEpisodes.find(e => e.id === 'ep-22') ||
    channelEpisodes[0];

  const greetingName = userName || dev.greetingName;
  const initials = greetingName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0]?.toUpperCase())
    .join('');

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bgCanvas }]}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Cabeçalho luminoso com Fotinha de Perfil */}
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <BrandLogo size={34} variant="dark" />
            <Pressable onPress={() => setProfileModalOpen(true)}>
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

            <Pressable
              onPress={() => setProfileModalOpen(true)}
              style={styles.avatarBtn}
              accessibilityLabel="Abrir perfil e configurações"
            >
              {userAvatarUrl ? (
                <Image source={{ uri: userAvatarUrl }} style={styles.avatarThumb} />
              ) : (
                <View style={[styles.avatarFallback, { borderColor: colors.brandGold }]}>
                  <Text style={styles.avatarInitials}>{initials || 'CA'}</Text>
                </View>
              )}
              {!profileCompleted && (
                <View style={[styles.profileDot, { backgroundColor: colors.brandGold }]} />
              )}
            </Pressable>
          </View>
        </View>

        {/* Convite discreto para completar perfil */}
        {!profileCompleted && (
          <FadeInView delay={40}>
            <Pressable
              onPress={() => setProfileModalOpen(true)}
              style={[
                styles.completeStrip,
                { backgroundColor: colors.bgSurface, borderColor: 'rgba(207, 165, 98, 0.45)' },
              ]}
            >
              <Text style={[styles.completeText, { color: colors.textPrimary }]}>
                ✨ Complete seu perfil (foto, sexo e WhatsApp)
              </Text>
              <Ionicons name="chevron-forward" size={16} color={colors.brandPrimary} />
            </Pressable>
          </FadeInView>
        )}

        {/* Faixa pulsante quando estiver AO VIVO */}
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

        {/* BLOCO 1: HERO SAGRADO "PALAVRA DE HOJE" COM BRILHO, HALO E PARTÍCULAS DE LUZ */}
        <FadeInView delay={70}>
          <Pressable onPress={() => setDevotionalModalOpen(true)}>
            <LinearGradient
              colors={['#141922', '#231D16', '#3A2A18']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.sacredHero}
            >
              <SacredHalo
                size={230}
                color="#E5C07B"
                style={{ top: -70, alignSelf: 'center' }}
              />
              <FloatingLightParticles color="#F3D89B" />

              <View style={styles.heroTopRow}>
                <SacredBookRayIcon size={40} color="#E9CA8A" />
                <Text style={styles.heroKicker}>PALAVRA DE HOJE · {dev.hostLabel.toUpperCase()}</Text>
              </View>

              <Text style={[styles.heroTitle, { fontSize: 30 * fontScale }]}>{dev.title}</Text>

              <SacredDivider color="#E5C07B" marginVertical={14} />

              <Text style={[styles.heroVerse, { fontSize: 19.5 * fontScale }]}>{dev.verse}</Text>
              <Text style={styles.heroRef}>{dev.verseRef}</Text>

              <View style={styles.heroCtaWrap}>
                <LinearGradient
                  colors={['#E7C582', '#C99B51']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.goldCta}
                >
                  <Text style={styles.goldCtaText}>Ler e Meditar ✨</Text>
                </LinearGradient>
              </View>
            </LinearGradient>
          </Pressable>
        </FadeInView>

        {/* BLOCO 2: CARD SERENO QUARTA VIGÍLIA */}
        <FadeInView delay={160}>
          <View
            style={[
              styles.vigiliaCard,
              {
                backgroundColor: colors.bgSurface,
                borderColor: 'rgba(207, 165, 98, 0.35)',
              },
            ]}
          >
            <Pressable style={{ flex: 1 }} onPress={() => navigation.navigate('Altar')}>
              <Text style={[styles.cardKicker, { color: colors.brandPrimary }]}>
                🕯️ ORAÇÃO &amp; VIGÍLIA
              </Text>
              <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>
                Quarta Vigília · Sexta 03:00
              </Text>
              <Text style={[styles.cardSub, { color: colors.textSecondary }]}>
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
        </FadeInView>

        {/* BLOCO 3: ÚLTIMO DO CANAL COM CAPA REAL DO YOUTUBE */}
        <FadeInView delay={240}>
          <View style={styles.sectionHead}>
            <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>
              🎙️ RECENTE NO CANAL
            </Text>
            <Pressable onPress={() => navigation.navigate('Cast')}>
              <Text style={[styles.sectionLink, { color: colors.brandPrimary }]}>Ver Cast →</Text>
            </Pressable>
          </View>

          {featuredEp && (
            <Pressable
              onPress={() => openEpisode(featuredEp)}
              style={[
                styles.videoCard,
                {
                  backgroundColor: colors.bgSurface,
                  borderColor: 'rgba(207, 165, 98, 0.32)',
                },
              ]}
            >
              <View style={styles.thumbStage}>
                {featuredEp.thumbnailUrl ? (
                  <Image
                    source={{ uri: featuredEp.thumbnailUrl }}
                    style={styles.thumbImg}
                    resizeMode="cover"
                  />
                ) : (
                  <LinearGradient
                    colors={['#151A22', '#352617']}
                    style={styles.thumbFallback}
                  >
                    <SacredHalo size={140} color="#DFB97B" />
                    <Text style={styles.thumbFallbackCode}>{featuredEp.code}</Text>
                  </LinearGradient>
                )}

                <LinearGradient
                  colors={['rgba(16,18,21,0.08)', 'rgba(16,18,21,0.72)']}
                  style={StyleSheet.absoluteFill}
                />

                <View style={styles.playOverlay}>
                  <Ionicons name="play" size={22} color="#16120D" style={{ marginLeft: 2 }} />
                </View>

                <View style={styles.ytPill}>
                  <Text style={styles.ytPillText}>YouTube · @cartabertacast</Text>
                </View>
              </View>

              <View style={styles.videoCardBody}>
                <Text numberOfLines={2} style={[styles.videoTitle, { color: colors.textPrimary }]}>
                  {featuredEp.title}
                </Text>
                <Text style={[styles.cardSub, { color: colors.textMuted }]}>
                  {featuredEp.publishedLabel} · {featuredEp.seriesLabel}
                </Text>
              </View>
            </Pressable>
          )}
        </FadeInView>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 14, paddingBottom: 38 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  scriptMini: { fontFamily: FONTS.script, fontSize: 17, lineHeight: 18 },
  greeting: { fontFamily: FONTS.display, fontSize: 23, lineHeight: 25 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 5 },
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
  avatarBtn: { marginLeft: 4, position: 'relative' },
  avatarThumb: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: '#CFA562',
  },
  avatarFallback: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#16191D',
    borderWidth: 1.2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: { fontFamily: FONTS.display, fontSize: 14, color: '#DFB97B' },
  profileDot: {
    position: 'absolute',
    right: -1,
    bottom: -1,
    width: 9,
    height: 9,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: '#FBF8F3',
  },
  completeStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: RADII.lg,
    borderWidth: 1,
    marginBottom: 16,
  },
  completeText: { fontFamily: FONTS.uiMedium, fontSize: 12.5 },
  liveStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: RADII.lg,
    borderWidth: 1,
    marginBottom: 16,
  },
  liveKicker: { fontFamily: FONTS.uiBold, fontSize: 10, letterSpacing: 0.8 },
  liveTitle: { fontFamily: FONTS.uiSemi, fontSize: 13, marginTop: 2 },
  sacredHero: {
    borderRadius: 24,
    padding: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(229, 192, 123, 0.35)',
    marginBottom: 18,
    shadowColor: '#2B1F11',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.22,
    shadowRadius: 24,
    elevation: 6,
  },
  heroTopRow: { alignItems: 'center', marginBottom: 10 },
  heroKicker: {
    fontFamily: FONTS.uiBold,
    fontSize: 9.5,
    letterSpacing: 1.6,
    color: '#E5C07B',
    marginTop: 6,
  },
  heroTitle: {
    fontFamily: FONTS.display,
    color: '#FAF4EB',
    textAlign: 'center',
    lineHeight: 35,
  },
  heroVerse: {
    fontFamily: FONTS.displayItalic,
    color: '#F5EFE6',
    textAlign: 'center',
    lineHeight: 28,
  },
  heroRef: {
    fontFamily: FONTS.uiMedium,
    fontSize: 11.5,
    color: '#DFB97B',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 20,
  },
  heroCtaWrap: { alignItems: 'center' },
  goldCta: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: RADII.pill,
  },
  goldCtaText: {
    fontFamily: FONTS.uiBold,
    fontSize: 13.5,
    color: '#19130D',
  },
  vigiliaCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 22,
    shadowColor: '#231A14',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 2,
  },
  cardKicker: { fontFamily: FONTS.uiBold, fontSize: 9.5, letterSpacing: 1.1, marginBottom: 3 },
  cardTitle: { fontFamily: FONTS.uiSemi, fontSize: 15 },
  cardSub: { fontFamily: FONTS.uiRegular, fontSize: 12, marginTop: 2 },
  remindBtn: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: RADII.pill,
    borderWidth: 1,
  },
  remindBtnText: { fontFamily: FONTS.uiSemi, fontSize: 12 },
  sectionHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionLabel: { fontFamily: FONTS.uiBold, fontSize: 10.5, letterSpacing: 1.2 },
  sectionLink: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
  videoCard: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: '#231A14',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 3,
  },
  thumbStage: {
    width: '100%',
    height: 192,
    backgroundColor: '#14171D',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  thumbImg: { width: '100%', height: '100%' },
  thumbFallback: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbFallbackCode: {
    fontFamily: FONTS.display,
    fontSize: 34,
    color: '#E5C07B',
  },
  playOverlay: {
    position: 'absolute',
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: 'rgba(231, 197, 130, 0.94)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
  },
  ytPill: {
    position: 'absolute',
    left: 12,
    bottom: 12,
    backgroundColor: 'rgba(16, 18, 21, 0.72)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADII.pill,
  },
  ytPillText: { fontFamily: FONTS.uiSemi, fontSize: 10.5, color: '#F3EEE6' },
  videoCardBody: { padding: 15 },
  videoTitle: { fontFamily: FONTS.uiSemi, fontSize: 15, lineHeight: 20, marginBottom: 4 },
});
