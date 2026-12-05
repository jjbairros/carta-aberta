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
  CelestialButton,
  CelestialLightRays,
  FadeInView,
  FloatingLightParticles,
  FloatView,
  HeavenlySkyBackdrop,
  LuminousBorderCard,
  PulsingLiveDot,
  SacredBookRayIcon,
  SacredDivider,
  SacredHalo,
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
    dailyPillars,
    activeFast,
    voteInPoll,
    toggleVigiliaReminder,
    toggleDailyPillar,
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

  const pillarsDoneCount =
    (dailyPillars.word ? 1 : 0) +
    (dailyPillars.fast || activeFast ? 1 : 0) +
    (dailyPillars.prayer ? 1 : 0);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bgCanvas }]}>
      <HeavenlySkyBackdrop isDark={isDark} />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Cabeçalho celestial ultra-clean */}
        <FadeInView delay={0}>
          <View style={styles.header}>
            <SpringPressable onPress={() => setProfileModalOpen(true)} style={styles.brandRow}>
              <BrandLogo size={34} variant={isDark ? 'dark' : 'light'} />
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
                  <View
                    style={[
                      styles.avatarFallback,
                      {
                        backgroundColor: isDark ? '#1A2233' : '#FFFFFF',
                        borderColor: colors.brandGold,
                      },
                    ]}
                  >
                    <Text style={[styles.avatarInitials, { color: colors.brandPrimary }]}>
                      {initials || 'CA'}
                    </Text>
                  </View>
                )}
                {!profileCompleted && (
                  <View style={[styles.profileDot, { backgroundColor: colors.brandGold }]} />
                )}
              </SpringPressable>
            </View>
          </View>
        </FadeInView>

        {/* Convite discreto para completar perfil */}
        {!profileCompleted && (
          <FadeInView delay={40}>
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

        {/* Faixa pulsante quando estiver AO VIVO */}
        {isHostsLiveNow && (
          <FadeInView delay={50}>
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

        {/* BLOCO 1: HERO BRANCO CELESTIAL COM BORDA LUMINOSA ANIMADA */}
        <FadeInView delay={70}>
          <LuminousBorderCard
            isDark={isDark}
            borderRadius={RADII.xxl}
            borderWidth={1.8}
            speedMs={7200}
            style={{ marginBottom: 20 }}
          >
            <LinearGradient
              colors={
                isDark
                  ? ['#131926', '#1A2233', '#24201A']
                  : ['#FFFFFF', '#FFFCF4', '#F3F8FF']
              }
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.celestialHero}
            >
              <CelestialLightRays
                size={320}
                color={isDark ? '#F2D69A' : '#E6C27A'}
                opacity={isDark ? 0.16 : 0.24}
                style={{ top: -115, alignSelf: 'center' }}
              />
              <SacredHalo
                size={230}
                color={isDark ? '#E5C27D' : '#FFF1C9'}
                style={{ top: -70, alignSelf: 'center' }}
              />
              <FloatingLightParticles color={isDark ? '#F6DFAC' : '#DFB868'} />

              <Pressable
                onPress={() => openVerseCard({ quote: dev.verse, refLabel: dev.verseRef })}
                style={[
                  styles.cornerCardBtn,
                  {
                    backgroundColor: isDark
                      ? 'rgba(255,255,255,0.09)'
                      : 'rgba(165, 123, 53, 0.08)',
                  },
                ]}
                accessibilityLabel="Criar cartão do versículo"
              >
                <Ionicons name="share-outline" size={16} color={colors.brandPrimary} />
              </Pressable>

              <View style={styles.heroTopRow}>
                <FloatView distance={4} duration={3100}>
                  <SacredBookRayIcon size={44} color={colors.brandPrimary} />
                </FloatView>
                <Text style={[styles.heroKicker, { color: colors.brandPrimary }]}>
                  PALAVRA DE HOJE · {dev.hostLabel.toUpperCase()}
                </Text>
              </View>

              <Text
                style={[
                  styles.heroTitle,
                  { color: colors.textPrimary, fontSize: 30 * fontScale },
                ]}
              >
                {dev.title}
              </Text>

              <SacredDivider color={colors.brandGold} marginVertical={14} />

              <Text
                style={[
                  styles.heroVerse,
                  { color: colors.textPrimary, fontSize: 19.5 * fontScale },
                ]}
              >
                {dev.verse}
              </Text>
              <Text style={[styles.heroRef, { color: colors.brandPrimary }]}>{dev.verseRef}</Text>

              <View style={{ alignItems: 'center' }}>
                <CelestialButton
                  label="Ler e Meditar ✨"
                  variant="radiant"
                  isDark={isDark}
                  onPress={() => setDevotionalModalOpen(true)}
                />
              </View>
            </LinearGradient>
          </LuminousBorderCard>
        </FadeInView>

        {/* BLOCO 2: OS 3 PILARES DA BASE — LEITURA DA PALAVRA · JEJUM · ORAÇÃO */}
        <FadeInView delay={140}>
          <LuminousBorderCard
            isDark={isDark}
            borderRadius={RADII.xl}
            borderWidth={1.4}
            speedMs={9500}
            style={{ marginBottom: 18 }}
          >
            <View style={[styles.pillarsCard, { backgroundColor: colors.bgSurface }]}>
              <View style={styles.pillarsHead}>
                <View>
                  <Text style={[styles.kickerSmall, { color: colors.brandPrimary, marginBottom: 2 }]}>
                    ✦ BASE DO MINISTÉRIO · HOJE
                  </Text>
                  <Text style={[styles.pillarsSubtitle, { color: colors.textSecondary }]}>
                    Palavra, Jejum e Oração no secreto
                  </Text>
                </View>
                <View style={[styles.streakPill, { backgroundColor: colors.brandPrimarySoft }]}>
                  <Text style={[styles.streakText, { color: colors.brandPrimary }]}>
                    {pillarsDoneCount === 3
                      ? `✨ 3/3 · ${dailyPillars.streak}d`
                      : `${pillarsDoneCount}/3 hoje`}
                  </Text>
                </View>
              </View>

              <View style={styles.pillarsGrid}>
                {/* PILAR 1: LEITURA DA PALAVRA */}
                <SpringPressable
                  scaleTo={0.95}
                  onPress={() => navigation.navigate('Palavra')}
                  style={[
                    styles.pillarTile,
                    {
                      backgroundColor: dailyPillars.word
                        ? colors.brandPrimarySoft
                        : colors.bgWarm,
                      borderColor: dailyPillars.word ? colors.brandGold : 'transparent',
                    },
                  ]}
                >
                  <Text style={styles.pillarEmoji}>📖</Text>
                  <Text style={[styles.pillarName, { color: colors.textPrimary }]}>Palavra</Text>
                  <Pressable
                    onPress={e => {
                      e.stopPropagation();
                      toggleDailyPillar('word');
                    }}
                    hitSlop={6}
                  >
                    <Text
                      style={[
                        styles.pillarState,
                        { color: dailyPillars.word ? colors.brandPrimary : colors.textMuted },
                      ]}
                    >
                      {dailyPillars.word ? '✓ Lida' : 'Marcar'}
                    </Text>
                  </Pressable>
                </SpringPressable>

                {/* PILAR 2: JEJUM */}
                <SpringPressable
                  scaleTo={0.95}
                  onPress={() => navigation.navigate('Altar', { initialTab: 'jejum' })}
                  style={[
                    styles.pillarTile,
                    {
                      backgroundColor:
                        dailyPillars.fast || activeFast
                          ? colors.brandPrimarySoft
                          : colors.bgWarm,
                      borderColor:
                        dailyPillars.fast || activeFast ? colors.brandGold : 'transparent',
                    },
                  ]}
                >
                  <Text style={styles.pillarEmoji}>🕊️</Text>
                  <Text style={[styles.pillarName, { color: colors.textPrimary }]}>Jejum</Text>
                  <Text
                    style={[
                      styles.pillarState,
                      {
                        color:
                          dailyPillars.fast || activeFast
                            ? colors.brandPrimary
                            : colors.textMuted,
                      },
                    ]}
                  >
                    {activeFast ? '✨ Ativo' : dailyPillars.fast ? '✓ Feito' : 'Iniciar'}
                  </Text>
                </SpringPressable>

                {/* PILAR 3: ORAÇÃO */}
                <SpringPressable
                  scaleTo={0.95}
                  onPress={() => navigation.navigate('Altar', { initialTab: 'oracao' })}
                  style={[
                    styles.pillarTile,
                    {
                      backgroundColor: dailyPillars.prayer
                        ? colors.brandPrimarySoft
                        : colors.bgWarm,
                      borderColor: dailyPillars.prayer ? colors.brandGold : 'transparent',
                    },
                  ]}
                >
                  <Text style={styles.pillarEmoji}>🙏</Text>
                  <Text style={[styles.pillarName, { color: colors.textPrimary }]}>Oração</Text>
                  <Pressable
                    onPress={e => {
                      e.stopPropagation();
                      toggleDailyPillar('prayer');
                    }}
                    hitSlop={6}
                  >
                    <Text
                      style={[
                        styles.pillarState,
                        { color: dailyPillars.prayer ? colors.brandPrimary : colors.textMuted },
                      ]}
                    >
                      {dailyPillars.prayer ? '✓ Feita' : 'Orar'}
                    </Text>
                  </Pressable>
                </SpringPressable>
              </View>

              <View style={{ marginTop: 14 }}>
                <AnimatedProgressBar
                  progress={Math.round((pillarsDoneCount / 3) * 100)}
                  trackColor={colors.bgWarm}
                  fillColor={colors.brandGold}
                  height={4}
                />
              </View>
            </View>
          </LuminousBorderCard>
        </FadeInView>

        {/* BLOCO 3: ATALHOS LIMPOS EM LINHA ÚNICA */}
        <FadeInView delay={200}>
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
                },
              ]}
            >
              <Text style={styles.quickEmoji}>🕯️</Text>
              <View>
                <Text style={[styles.quickTitle, { color: colors.textPrimary }]}>Vigília 03h</Text>
                <Text
                  style={[
                    styles.quickSub,
                    { color: vigiliaReminded ? colors.brandPrimary : colors.textMuted },
                  ]}
                >
                  {vigiliaReminded ? '🔔 Ativo' : 'Lembrar'}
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
                <Text style={[styles.quickTitle, { color: colors.textPrimary }]}>Caixinha</Text>
                <Text style={[styles.quickSub, { color: colors.textMuted }]}>Rai &amp; Lu</Text>
              </View>
            </SpringPressable>
          </ScrollView>
        </FadeInView>

        {/* BLOCO 4: ENQUETE DO CANAL */}
        {activePoll && (
          <FadeInView delay={240}>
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

        {/* BLOCO 5: RECENTE NO YOUTUBE (@cartabertacast) */}
        <FadeInView delay={280}>
          <View style={styles.sectionHead}>
            <Text style={[styles.kickerSmall, { color: colors.textSecondary, marginBottom: 0 }]}>
              🎙️ RECENTE NO YOUTUBE
            </Text>
            <Pressable onPress={() => navigation.navigate('Cast')}>
              <Text style={[styles.sectionLink, { color: colors.brandPrimary }]}>Ver Cast →</Text>
            </Pressable>
          </View>

          {featuredEp && (
            <SpringPressable scaleTo={0.98} onPress={() => openEpisode(featuredEp)}>
              <LuminousBorderCard
                isDark={isDark}
                borderRadius={RADII.xl}
                borderWidth={1.3}
                speedMs={11000}
              >
                <View style={styles.thumbStage}>
                  {featuredEp.thumbnailUrl ? (
                    <Image
                      source={{ uri: featuredEp.thumbnailUrl }}
                      style={styles.thumbImg}
                      resizeMode="cover"
                    />
                  ) : (
                    <LinearGradient colors={['#141926', '#2A2319']} style={styles.thumbFallback}>
                      <SacredHalo size={140} color="#E5C27D" />
                      <Text style={styles.thumbFallbackCode}>{featuredEp.code}</Text>
                    </LinearGradient>
                  )}

                  <LinearGradient
                    colors={['rgba(12,15,24,0.04)', 'rgba(12,15,24,0.62)']}
                    style={StyleSheet.absoluteFill}
                  />

                  <View style={styles.playOverlay}>
                    <Ionicons name="play" size={22} color="#1A150D" style={{ marginLeft: 2 }} />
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

                <View style={[styles.videoCardBody, { backgroundColor: colors.bgSurface }]}>
                  <Text numberOfLines={2} style={[styles.videoTitle, { color: colors.textPrimary }]}>
                    {featuredEp.title}
                  </Text>
                  <Text style={[styles.videoSub, { color: colors.textMuted }]}>
                    {featuredEp.publishedLabel} · {featuredEp.seriesLabel}
                  </Text>
                </View>
              </LuminousBorderCard>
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
    marginBottom: 20,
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
  unreadPulseWrap: { position: 'absolute', top: 3, right: 3 },
  avatarBtn: { position: 'relative' },
  avatarThumb: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1.5,
    borderColor: '#D8B268',
  },
  avatarFallback: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1.4,
    alignItems: 'center',
    justifyContent: 'center',
    ...SOFT_SHADOW,
  },
  avatarInitials: { fontFamily: FONTS.display, fontSize: 14 },
  profileDot: {
    position: 'absolute',
    right: -1,
    bottom: -1,
    width: 9,
    height: 9,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  softNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: RADII.lg,
    marginBottom: 16,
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
    marginBottom: 16,
  },
  liveKicker: { fontFamily: FONTS.uiBold, fontSize: 10, letterSpacing: 0.9 },
  liveTitle: { fontFamily: FONTS.uiSemi, fontSize: 13, marginTop: 2 },
  celestialHero: {
    padding: 24,
    overflow: 'hidden',
    position: 'relative',
  },
  cornerCardBtn: {
    position: 'absolute',
    top: 15,
    right: 15,
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 5,
  },
  heroTopRow: { alignItems: 'center', marginBottom: 8 },
  heroKicker: {
    fontFamily: FONTS.uiBold,
    fontSize: 9.5,
    letterSpacing: 1.8,
    marginTop: 8,
  },
  heroTitle: {
    fontFamily: FONTS.display,
    textAlign: 'center',
    lineHeight: 36,
  },
  heroVerse: {
    fontFamily: FONTS.displayItalic,
    textAlign: 'center',
    lineHeight: 28,
  },
  heroRef: {
    fontFamily: FONTS.uiBold,
    fontSize: 11,
    letterSpacing: 1,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 20,
  },
  pillarsCard: { padding: 18 },
  pillarsHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  pillarsSubtitle: { fontFamily: FONTS.uiRegular, fontSize: 12 },
  streakPill: {
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: RADII.pill,
  },
  streakText: { fontFamily: FONTS.uiBold, fontSize: 11 },
  pillarsGrid: {
    flexDirection: 'row',
    gap: 9,
  },
  pillarTile: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 13,
    paddingHorizontal: 6,
    borderRadius: RADII.lg,
    borderWidth: 1,
  },
  pillarEmoji: { fontSize: 22, marginBottom: 5 },
  pillarName: { fontFamily: FONTS.uiSemi, fontSize: 12.5, marginBottom: 2 },
  pillarState: { fontFamily: FONTS.uiBold, fontSize: 10.5 },
  quickStrip: { gap: 10, paddingBottom: 6, marginBottom: 18 },
  quickChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: RADII.lg,
    ...SOFT_SHADOW,
  },
  quickEmoji: { fontSize: 19 },
  quickTitle: { fontFamily: FONTS.uiSemi, fontSize: 13 },
  quickSub: { fontFamily: FONTS.uiRegular, fontSize: 11, marginTop: 1 },
  cleanCard: {
    borderRadius: RADII.xl,
    padding: 20,
    marginBottom: 20,
    ...SOFT_SHADOW,
  },
  kickerSmall: { fontFamily: FONTS.uiBold, fontSize: 10, letterSpacing: 1.3, marginBottom: 6 },
  pollQuestion: { fontFamily: FONTS.display, fontSize: 21, lineHeight: 25, marginBottom: 14 },
  pollOpt: { paddingHorizontal: 14, paddingVertical: 12, borderRadius: RADII.md, marginBottom: 8 },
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
  thumbStage: {
    width: '100%',
    height: 194,
    backgroundColor: '#131926',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  thumbImg: { width: '100%', height: '100%' },
  thumbFallback: { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' },
  thumbFallbackCode: { fontFamily: FONTS.display, fontSize: 34, color: '#E5C27D' },
  playOverlay: {
    position: 'absolute',
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: 'rgba(255, 252, 244, 0.94)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 14,
  },
  ytPill: {
    position: 'absolute',
    left: 14,
    bottom: 14,
    backgroundColor: 'rgba(11, 15, 23, 0.72)',
    paddingHorizontal: 11,
    paddingVertical: 4,
    borderRadius: RADII.pill,
  },
  statusPillTop: {
    position: 'absolute',
    right: 14,
    top: 14,
    backgroundColor: 'rgba(11, 15, 23, 0.76)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADII.pill,
  },
  ytPillText: { fontFamily: FONTS.uiSemi, fontSize: 10.5, color: '#F8F9FC' },
  videoCardBody: { padding: 18 },
  videoTitle: { fontFamily: FONTS.uiSemi, fontSize: 15.5, lineHeight: 21, marginBottom: 4 },
  videoSub: { fontFamily: FONTS.uiRegular, fontSize: 12 },
});
