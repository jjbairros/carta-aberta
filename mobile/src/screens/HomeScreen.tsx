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
import { FONTS, RADII, SOFT_SHADOW } from '../theme/tokens';
import { useApp } from '../context/AppContext';
import { BrandLogo } from '../components/BrandLogo';
import {
  AnimatedProgressBar,
  CelestialLightRays,
  FadeInView,
  FloatingLightParticles,
  FloatView,
  PulsingLiveDot,
  SacredBookRayIcon,
  SacredDivider,
  SacredHalo,
  ShimmerSweep,
  SpringPressable,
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
    liveNowUrl,
    unreadNotificationsCount,
    channelEpisodes,
    watchedEpisodeIds,
    favoriteEpisodeIds,
    activePoll,
    voteInPoll,
    toggleVigiliaReminder,
    setProfileModalOpen,
    setDevotionalModalOpen,
    setNotificationsModalOpen,
    openVerseCard,
    setCommunityModalTab,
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
        {/* Cabeçalho ultra-clean e sereno */}
        <FadeInView delay={0}>
          <View style={styles.header}>
            <SpringPressable onPress={() => setProfileModalOpen(true)} style={styles.brandRow}>
              <BrandLogo size={34} variant="dark" />
              <View>
                <Text style={[styles.scriptMini, { color: colors.brandPrimary }]}>
                  Deus nosso centro ♥
                </Text>
                <Text style={[styles.greeting, { color: colors.textPrimary }]}>
                  Paz, {greetingName}
                </Text>
              </View>
            </SpringPressable>

            <View style={styles.headerActions}>
              <SpringPressable
                onPress={toggleTheme}
                style={[styles.iconCircle, { backgroundColor: colors.bgSurface }]}
                accessibilityLabel="Alternar tema"
              >
                <Text style={{ fontSize: 15 }}>{isDark ? '☀️' : '🌙'}</Text>
              </SpringPressable>

              <SpringPressable
                onPress={() => setNotificationsModalOpen(true)}
                style={[styles.iconCircle, { backgroundColor: colors.bgSurface }]}
                accessibilityLabel="Notificações"
              >
                <Text style={{ fontSize: 15 }}>🔔</Text>
                {unreadNotificationsCount > 0 && (
                  <View style={styles.unreadPulseWrap}>
                    <PulsingLiveDot color={colors.liveRed} size={6} />
                  </View>
                )}
              </SpringPressable>

              <SpringPressable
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
              </SpringPressable>
            </View>
          </View>
        </FadeInView>

        {/* Banner discreto se o perfil estiver incompleto */}
        {!profileCompleted && (
          <FadeInView delay={50}>
            <SpringPressable
              onPress={() => setProfileModalOpen(true)}
              style={[styles.softNotice, { backgroundColor: colors.bgSurface }]}
            >
              <Text style={[styles.softNoticeText, { color: colors.textSecondary }]}>
                ✨ Complete seu perfil (foto, sexo e WhatsApp)
              </Text>
              <Ionicons name="chevron-forward" size={15} color={colors.brandPrimary} />
            </SpringPressable>
          </FadeInView>
        )}

        {/* Faixa pulsante automática quando Rai & Lu estiverem AO VIVO */}
        {isHostsLiveNow && (
          <FadeInView delay={60}>
            <SpringPressable
              onPress={() =>
                Linking.openURL(liveNowUrl || 'https://www.youtube.com/@cartabertacast/streams')
              }
              style={[styles.liveStrip, { backgroundColor: colors.liveRedBg }]}
            >
              <PulsingLiveDot color={colors.liveRed} size={8} />
              <View style={{ flex: 1 }}>
                <Text style={[styles.liveKicker, { color: colors.liveRed }]}>
                  AO VIVO AGORA · RAI &amp; LU
                </Text>
                <Text numberOfLines={1} style={[styles.liveTitle, { color: colors.textPrimary }]}>
                  {liveNowTitle}
                </Text>
              </View>
              <Ionicons name="arrow-forward" size={16} color={colors.liveRed} />
            </SpringPressable>
          </FadeInView>
        )}

        {/* BLOCO 1: SANTUÁRIO DA PALAVRA DE HOJE (Luz Celestial + Raios + Brilho Shimmer) */}
        <FadeInView delay={80}>
          <SpringPressable scaleTo={0.98} onPress={() => setDevotionalModalOpen(true)}>
            <LinearGradient
              colors={['#131821', '#221C16', '#382817']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.sacredHero}
            >
              <CelestialLightRays
                size={310}
                color="#EED194"
                opacity={0.14}
                style={{ top: -110, alignSelf: 'center' }}
              />
              <SacredHalo
                size={230}
                color="#E5C07B"
                style={{ top: -72, alignSelf: 'center' }}
              />
              <FloatingLightParticles color="#F6DFAC" />

              {/* Botão discreto de gerar cartão no canto superior direito */}
              <Pressable
                onPress={e => {
                  e.stopPropagation();
                  openVerseCard({ quote: dev.verse, refLabel: dev.verseRef });
                }}
                style={styles.cornerCardBtn}
                accessibilityLabel="Criar cartão do versículo"
              >
                <Ionicons name="share-outline" size={16} color="#F2D79B" />
              </Pressable>

              <View style={styles.heroTopRow}>
                <FloatView distance={3.5} duration={3200}>
                  <SacredBookRayIcon size={42} color="#EDD093" />
                </FloatView>
                <Text style={styles.heroKicker}>
                  PALAVRA DE HOJE · {dev.hostLabel.toUpperCase()}
                </Text>
              </View>

              <Text style={[styles.heroTitle, { fontSize: 31 * fontScale }]}>{dev.title}</Text>

              <SacredDivider color="#E5C07B" marginVertical={14} />

              <Text style={[styles.heroVerse, { fontSize: 19.5 * fontScale }]}>{dev.verse}</Text>
              <Text style={styles.heroRef}>{dev.verseRef}</Text>

              <View style={styles.heroCtaWrap}>
                <LinearGradient
                  colors={['#ECCB89', '#CA9C52']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.goldCta}
                >
                  <ShimmerSweep delay={2200} duration={1900} />
                  <Text style={styles.goldCtaText}>Ler e Meditar ✨</Text>
                </LinearGradient>
              </View>
            </LinearGradient>
          </SpringPressable>
        </FadeInView>

        {/* BLOCO 2: ATALHOS SERENOS EM LINHA ÚNICA (Zero Poluição Visual) */}
        <FadeInView delay={150}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.quickStrip}
          >
            <SpringPressable
              onPress={toggleVigiliaReminder}
              style={[
                styles.quickChip,
                {
                  backgroundColor: vigiliaReminded ? colors.brandPrimarySoft : colors.bgSurface,
                  borderColor: vigiliaReminded ? colors.brandGold : 'transparent',
                },
              ]}
            >
              <Text style={styles.quickEmoji}>🕯️</Text>
              <View>
                <Text style={[styles.quickTitle, { color: colors.textPrimary }]}>
                  Vigília 03h
                </Text>
                <Text
                  style={[
                    styles.quickSub,
                    { color: vigiliaReminded ? colors.brandPrimary : colors.textMuted },
                  ]}
                >
                  {vigiliaReminded ? '🔔 Lembrete ativo' : 'Tocar p/ lembrar'}
                </Text>
              </View>
            </SpringPressable>

            <SpringPressable
              onPress={() => setCommunityModalTab('testimonies')}
              style={[styles.quickChip, { backgroundColor: colors.bgSurface }]}
            >
              <Text style={styles.quickEmoji}>✨</Text>
              <View>
                <Text style={[styles.quickTitle, { color: colors.textPrimary }]}>
                  O que Deus fez
                </Text>
                <Text style={[styles.quickSub, { color: colors.textMuted }]}>Testemunhos</Text>
              </View>
            </SpringPressable>

            <SpringPressable
              onPress={() => setCommunityModalTab('questions')}
              style={[styles.quickChip, { backgroundColor: colors.bgSurface }]}
            >
              <Text style={styles.quickEmoji}>💬</Text>
              <View>
                <Text style={[styles.quickTitle, { color: colors.textPrimary }]}>
                  Caixinha
                </Text>
                <Text style={[styles.quickSub, { color: colors.textMuted }]}>Rai &amp; Lu</Text>
              </View>
            </SpringPressable>

            <SpringPressable
              onPress={() => navigation.navigate('Palavra')}
              style={[styles.quickChip, { backgroundColor: colors.bgSurface }]}
            >
              <Text style={styles.quickEmoji}>🗓️</Text>
              <View>
                <Text style={[styles.quickTitle, { color: colors.textPrimary }]}>
                  Planos 21d
                </Text>
                <Text style={[styles.quickSub, { color: colors.textMuted }]}>Check-in diário</Text>
              </View>
            </SpringPressable>
          </ScrollView>
        </FadeInView>

        {/* BLOCO 3: ENQUETE RÁPIDA COM BARRAS ANIMADAS */}
        {activePoll && (
          <FadeInView delay={210}>
            <View style={[styles.cleanCard, { backgroundColor: colors.bgSurface }]}>
              <Text style={[styles.kickerSmall, { color: colors.brandPrimary }]}>
                📊 ENQUETE DO CANAL
              </Text>
              <Text style={[styles.pollQuestion, { color: colors.textPrimary }]}>
                {activePoll.question}
              </Text>

              {activePoll.options.map(opt => {
                const pct =
                  activePoll.totalVotes > 0
                    ? Math.round((opt.votes / activePoll.totalVotes) * 100)
                    : 0;
                return (
                  <SpringPressable
                    key={opt.id}
                    scaleTo={0.985}
                    disabled={activePoll.hasVoted}
                    onPress={() => voteInPoll(opt.id)}
                    style={[styles.pollOpt, { backgroundColor: colors.bgWarm }]}
                  >
                    <View style={styles.pollOptTop}>
                      <Text style={[styles.pollOptLabel, { color: colors.textPrimary }]}>
                        {opt.label}
                      </Text>
                      {activePoll.hasVoted && (
                        <Text style={[styles.pollPct, { color: colors.brandPrimary }]}>{pct}%</Text>
                      )}
                    </View>
                    {activePoll.hasVoted && (
                      <View style={{ marginTop: 7 }}>
                        <AnimatedProgressBar
                          progress={pct}
                          trackColor={colors.borderSubtle}
                          fillColor={colors.brandGold}
                          height={4}
                        />
                      </View>
                    )}
                  </SpringPressable>
                );
              })}

              <Text style={[styles.pollFoot, { color: colors.textMuted }]}>
                {activePoll.hasVoted
                  ? `✓ Obrigado por participar · ${activePoll.totalVotes} votos`
                  : 'Toque para votar no próximo tema'}
              </Text>
            </View>
          </FadeInView>
        )}

        {/* BLOCO 4: VÍDEO RECENTE DO YOUTUBE (CAPA HD SEM BORDAS PESADAS) */}
        <FadeInView delay={270}>
          <View style={styles.sectionHead}>
            <Text style={[styles.kickerSmall, { color: colors.textSecondary, marginBottom: 0 }]}>
              🎙️ RECENTE NO YOUTUBE
            </Text>
            <Pressable onPress={() => navigation.navigate('Cast')}>
              <Text style={[styles.sectionLink, { color: colors.brandPrimary }]}>Ver Cast →</Text>
            </Pressable>
          </View>

          {featuredEp && (
            <SpringPressable
              scaleTo={0.98}
              onPress={() => openEpisode(featuredEp)}
              style={[styles.videoCard, { backgroundColor: colors.bgSurface }]}
            >
              <View style={styles.thumbStage}>
                {featuredEp.thumbnailUrl ? (
                  <Image
                    source={{ uri: featuredEp.thumbnailUrl }}
                    style={styles.thumbImg}
                    resizeMode="cover"
                  />
                ) : (
                  <LinearGradient colors={['#141922', '#352617']} style={styles.thumbFallback}>
                    <SacredHalo size={140} color="#DFB97B" />
                    <Text style={styles.thumbFallbackCode}>{featuredEp.code}</Text>
                  </LinearGradient>
                )}

                <LinearGradient
                  colors={['rgba(12,15,20,0.04)', 'rgba(12,15,20,0.68)']}
                  style={StyleSheet.absoluteFill}
                />

                <View style={styles.playOverlay}>
                  <Ionicons name="play" size={22} color="#16120D" style={{ marginLeft: 2 }} />
                </View>

                <View style={styles.ytPill}>
                  <Text style={styles.ytPillText}>@cartabertacast</Text>
                </View>

                {(watchedEpisodeIds.includes(featuredEp.id) ||
                  favoriteEpisodeIds.includes(featuredEp.id)) && (
                  <View style={styles.statusPillTop}>
                    <Text style={styles.ytPillText}>
                      {watchedEpisodeIds.includes(featuredEp.id) ? '✓ Visto' : ''}
                      {favoriteEpisodeIds.includes(featuredEp.id) ? ' ⭐' : ''}
                    </Text>
                  </View>
                )}
              </View>

              <View style={styles.videoCardBody}>
                <Text numberOfLines={2} style={[styles.videoTitle, { color: colors.textPrimary }]}>
                  {featuredEp.title}
                </Text>
                <Text style={[styles.videoSub, { color: colors.textMuted }]}>
                  {featuredEp.publishedLabel} · {featuredEp.seriesLabel}
                </Text>
              </View>
            </SpringPressable>
          )}
        </FadeInView>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingHorizontal: 22, paddingTop: 16, paddingBottom: 30 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 22,
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  scriptMini: { fontFamily: FONTS.script, fontSize: 17, lineHeight: 18 },
  greeting: { fontFamily: FONTS.display, fontSize: 24, lineHeight: 26 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    ...SOFT_SHADOW,
  },
  unreadPulseWrap: {
    position: 'absolute',
    top: 3,
    right: 3,
  },
  avatarBtn: { position: 'relative' },
  avatarThumb: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1.5,
    borderColor: '#D6AC67',
  },
  avatarFallback: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#151A22',
    borderWidth: 1.2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: { fontFamily: FONTS.display, fontSize: 14, color: '#E6C282' },
  profileDot: {
    position: 'absolute',
    right: -1,
    bottom: -1,
    width: 9,
    height: 9,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: '#FCFBF8',
  },
  softNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: RADII.lg,
    marginBottom: 18,
    ...SOFT_SHADOW,
  },
  softNoticeText: { fontFamily: FONTS.uiMedium, fontSize: 12.5 },
  liveStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: RADII.lg,
    marginBottom: 18,
  },
  liveKicker: { fontFamily: FONTS.uiBold, fontSize: 10, letterSpacing: 0.9 },
  liveTitle: { fontFamily: FONTS.uiSemi, fontSize: 13, marginTop: 2 },
  sacredHero: {
    borderRadius: RADII.xxl,
    padding: 26,
    overflow: 'hidden',
    marginBottom: 20,
    shadowColor: '#22180E',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.24,
    shadowRadius: 30,
    elevation: 8,
  },
  cornerCardBtn: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,0.09)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 5,
  },
  heroTopRow: { alignItems: 'center', marginBottom: 10 },
  heroKicker: {
    fontFamily: FONTS.uiBold,
    fontSize: 9.5,
    letterSpacing: 1.8,
    color: '#E9C887',
    marginTop: 8,
  },
  heroTitle: {
    fontFamily: FONTS.display,
    color: '#FBF7F0',
    textAlign: 'center',
    lineHeight: 36,
  },
  heroVerse: {
    fontFamily: FONTS.displayItalic,
    color: '#F6F0E7',
    textAlign: 'center',
    lineHeight: 28,
  },
  heroRef: {
    fontFamily: FONTS.uiMedium,
    fontSize: 11.5,
    color: '#E5C07B',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 22,
  },
  heroCtaWrap: { alignItems: 'center' },
  goldCta: {
    paddingHorizontal: 28,
    paddingVertical: 13,
    borderRadius: RADII.pill,
    overflow: 'hidden',
  },
  goldCtaText: { fontFamily: FONTS.uiBold, fontSize: 13.5, color: '#18130D' },
  quickStrip: { gap: 10, paddingBottom: 6, marginBottom: 18 },
  quickChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: RADII.lg,
    borderWidth: 1,
    borderColor: 'transparent',
    ...SOFT_SHADOW,
  },
  quickEmoji: { fontSize: 19 },
  quickTitle: { fontFamily: FONTS.uiSemi, fontSize: 13 },
  quickSub: { fontFamily: FONTS.uiRegular, fontSize: 11, marginTop: 1 },
  cleanCard: {
    borderRadius: RADII.xl,
    padding: 20,
    marginBottom: 22,
    ...SOFT_SHADOW,
  },
  kickerSmall: { fontFamily: FONTS.uiBold, fontSize: 10, letterSpacing: 1.3, marginBottom: 6 },
  pollQuestion: { fontFamily: FONTS.display, fontSize: 21, lineHeight: 25, marginBottom: 14 },
  pollOpt: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: RADII.md,
    marginBottom: 8,
  },
  pollOptTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  pollOptLabel: { fontFamily: FONTS.uiMedium, fontSize: 13, flex: 1 },
  pollPct: { fontFamily: FONTS.uiBold, fontSize: 12.5, marginLeft: 10 },
  pollFoot: { fontFamily: FONTS.uiRegular, fontSize: 11, marginTop: 4 },
  sectionHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionLink: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
  videoCard: {
    borderRadius: RADII.xl,
    overflow: 'hidden',
    ...SOFT_SHADOW,
  },
  thumbStage: {
    width: '100%',
    height: 196,
    backgroundColor: '#131821',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  thumbImg: { width: '100%', height: '100%' },
  thumbFallback: { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' },
  thumbFallbackCode: { fontFamily: FONTS.display, fontSize: 34, color: '#E5C07B' },
  playOverlay: {
    position: 'absolute',
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: 'rgba(236, 203, 137, 0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
  },
  ytPill: {
    position: 'absolute',
    left: 14,
    bottom: 14,
    backgroundColor: 'rgba(12, 15, 20, 0.72)',
    paddingHorizontal: 11,
    paddingVertical: 4,
    borderRadius: RADII.pill,
  },
  statusPillTop: {
    position: 'absolute',
    right: 14,
    top: 14,
    backgroundColor: 'rgba(12, 15, 20, 0.76)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADII.pill,
  },
  ytPillText: { fontFamily: FONTS.uiSemi, fontSize: 10.5, color: '#F6F0E7' },
  videoCardBody: { padding: 18 },
  videoTitle: { fontFamily: FONTS.uiSemi, fontSize: 15.5, lineHeight: 21, marginBottom: 4 },
  videoSub: { fontFamily: FONTS.uiRegular, fontSize: 12 },
});
