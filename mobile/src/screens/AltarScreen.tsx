import React, { useEffect, useState } from 'react';
import {
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRoute } from '@react-navigation/native';
import { useTheme } from '../theme/ThemeContext';
import { FONTS, RADII, SOFT_SHADOW } from '../theme/tokens';
import { useApp } from '../context/AppContext';
import { FASTING_PRESETS } from '../data/ministryContent';
import {
  AnimatedProgressBar,
  AnimatedSegmentedControl,
  BreathingPrayerRing,
  CelestialButton,
  CelestialLightRays,
  FadeInView,
  FloatingLightParticles,
  FloatView,
  HeavenlySkyBackdrop,
  LuminousBorderCard,
  SacredDivider,
  SacredHalo,
  SpringPressable,
  ThreefoldCordEmblem,
} from '../components/SacredAtmosphere';

type AltarTab = 'oracao' | 'jejum' | 'casal';

function formatElapsed(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const AltarScreen: React.FC = () => {
  const route = useRoute<any>();
  const { colors, isDark } = useTheme();
  const {
    userId,
    coupleCode,
    coupleSpace,
    coupleGoals,
    coupleLetters,
    prayerRequests,
    fastingLogs,
    activeFast,
    createCoupleCode,
    joinCoupleCode,
    sendCoupleLetter,
    addCoupleGoal,
    toggleCoupleGoalAnswered,
    startActiveFast,
    finishActiveFast,
    cancelActiveFast,
    markDailyPillar,
    togglePrayedFor,
    addPrayerRequest,
    setCommunityModalTab,
  } = useApp();

  const [subTab, setSubTab] = useState<AltarTab>('oracao');
  const [nowTick, setNowTick] = useState<number>(Date.now());

  // Oração timer
  const [presetMins, setPresetMins] = useState(20);
  const [remaining, setRemaining] = useState(20 * 60);
  const [running, setRunning] = useState(false);

  // Jejum setup
  const [selectedFastPresetId, setSelectedFastPresetId] = useState(FASTING_PRESETS[0].id);
  const [fastPurpose, setFastPurpose] = useState('');

  // Mural Oração
  const [prayerComposerOpen, setPrayerComposerOpen] = useState(false);
  const [prayerText, setPrayerText] = useState('');
  const [prayerAnon, setPrayerAnon] = useState(false);

  // Casal
  const [pairPanelOpen, setPairPanelOpen] = useState(false);
  const [joinCodeInput, setJoinCodeInput] = useState('');
  const [pairMessage, setPairMessage] = useState('');
  const [goalComposerOpen, setGoalComposerOpen] = useState(false);
  const [goalInput, setGoalInput] = useState('');
  const [composerOpen, setComposerOpen] = useState(false);
  const [letterTitle, setLetterTitle] = useState('');
  const [letterBody, setLetterBody] = useState('');

  useEffect(() => {
    const requested = route.params?.initialTab;
    if (requested === 'oracao' || requested === 'jejum' || requested === 'casal') {
      setSubTab(requested);
    }
  }, [route.params?.initialTab]);

  // Tick ao vivo para o cronômetro de jejum ativo
  useEffect(() => {
    if (!activeFast) return;
    const id = setInterval(() => setNowTick(Date.now()), 1000);
    return () => clearInterval(id);
  }, [activeFast]);

  // Tick do Relógio de Oração
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setRemaining(prev => {
        if (prev <= 1) {
          setRunning(false);
          markDailyPillar('prayer');
          Alert.alert('Oração concluída ✨', 'Que a paz de Cristo permaneça no seu lar ♥');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, markDailyPillar]);

  const minsStr = String(Math.floor(remaining / 60)).padStart(2, '0');
  const secsStr = String(remaining % 60).padStart(2, '0');
  const ratio = remaining / (presetMins * 60);
  const timerPhase =
    ratio > 0.75
      ? 'Silêncio e Adoração'
      : ratio > 0.48
      ? 'Palavra · Lucas 4'
      : ratio > 0.2
      ? 'Intercessão pelo Lar'
      : 'Ações de Graças';

  const handleSelectPreset = (m: number) => {
    setRunning(false);
    setPresetMins(m);
    setRemaining(m * 60);
  };

  const handleTogglePrayerTimer = () => {
    if (!running) markDailyPillar('prayer');
    setRunning(prev => !prev);
  };

  const selectedFastPreset =
    FASTING_PRESETS.find(p => p.id === selectedFastPresetId) || FASTING_PRESETS[0];

  const handleStartFast = () => {
    startActiveFast(selectedFastPreset.label, fastPurpose, selectedFastPreset.hours);
    setFastPurpose('');
    Alert.alert('Jejum consagrado 🕊️', 'Seu propósito está diante do Pai que vê em secreto.');
  };

  const handleFinishFast = () => {
    finishActiveFast();
    Alert.alert('Jejum entregue! ✨', 'Salvo no seu histórico e na Minha Carta.');
  };

  const handleGenerateCode = async () => {
    try {
      await createCoupleCode();
      setPairMessage('Código gerado! Compartilhe com seu cônjuge.');
    } catch (e: any) {
      setPairMessage(e?.message || 'Não foi possível gerar o código.');
    }
  };

  const handleJoinCode = async () => {
    if (!joinCodeInput.trim()) return;
    try {
      await joinCoupleCode(joinCodeInput.trim());
      setJoinCodeInput('');
      setPairMessage('✨ Casal conectado! Cordão de três dobras ativo.');
    } catch (e: any) {
      setPairMessage(e?.message || 'Código não encontrado.');
    }
  };

  const handleAddGoal = () => {
    if (!goalInput.trim()) return;
    addCoupleGoal(goalInput);
    setGoalInput('');
    setGoalComposerOpen(false);
  };

  const handleSendLetter = () => {
    if (!letterBody.trim()) return;
    sendCoupleLetter(letterTitle, letterBody);
    setLetterTitle('');
    setLetterBody('');
    setComposerOpen(false);
    Alert.alert('Carta enviada ♥', 'Sua Carta Aberta foi entregue ao seu cônjuge.');
  };

  const handleAddPrayer = () => {
    if (!prayerText.trim()) return;
    addPrayerRequest(prayerText, prayerAnon);
    setPrayerText('');
    setPrayerComposerOpen(false);
    Alert.alert('Pedido enviado 🙏', 'A comunidade já pode orar por você.');
  };

  const todayIso = new Date().toISOString().slice(0, 10);
  const partnerId = coupleSpace?.memberIds?.find(id => id !== userId);
  const partnerName = partnerId ? coupleSpace?.memberNames?.[partnerId] || 'Seu cônjuge' : '';
  const partnerReadToday = Boolean(
    partnerId && coupleSpace?.lastDevotionalDateByUser?.[partnerId] === todayIso
  );

  const fastElapsedMs = activeFast ? Math.max(0, nowTick - activeFast.startedAt) : 0;
  const fastTargetMs = activeFast ? activeFast.targetHours * 3600 * 1000 : 1;
  const fastPct = activeFast ? Math.min(100, Math.round((fastElapsedMs / fastTargetMs) * 100)) : 0;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bgCanvas }]}>
      <HeavenlySkyBackdrop isDark={isDark} />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <FadeInView delay={0}>
          <Text style={[styles.kickerTop, { color: colors.brandPrimary }]}>
            ✦ PILARES 2 &amp; 3 DA BASE
          </Text>
          <Text style={[styles.screenTitle, { color: colors.textPrimary }]}>🕯️ Altar</Text>
          <Text style={[styles.screenSub, { color: colors.textSecondary }]}>
            Oração no secreto, consagração em jejum e aliança no lar.
          </Text>
        </FadeInView>

        <FadeInView delay={60}>
          <AnimatedSegmentedControl
            options={[
              { key: 'oracao', label: '🙏 Oração' },
              { key: 'jejum', label: activeFast ? '🕊️ Jejum ✨' : '🕊️ Jejum' },
              { key: 'casal', label: '💑 Casal' },
            ]}
            value={subTab}
            onChange={setSubTab}
            bgColor={colors.bgWarm}
            thumbColor={colors.bgSurface}
            activeTextColor={colors.brandPrimary}
            inactiveTextColor={colors.textSecondary}
            style={{ marginBottom: 20 }}
          />
        </FadeInView>

        {/* ================= ABA 1: ORAÇÃO NO SECRETO & INTERCESSÃO ================= */}
        {subTab === 'oracao' && (
          <FadeInView key="tab-oracao">
            <LuminousBorderCard
              isDark={isDark}
              borderRadius={RADII.xxl}
              borderWidth={1.8}
              speedMs={7500}
              style={{ marginBottom: 20 }}
            >
              <LinearGradient
                colors={
                  isDark
                    ? ['#0F1523', '#172033', '#231F18']
                    : ['#FFFFFF', '#FFFCF4', '#F1F7FF']
                }
                style={styles.sanctuaryCard}
              >
                <CelestialLightRays
                  size={300}
                  color={isDark ? '#F2D69A' : '#E6C27A'}
                  opacity={isDark ? 0.14 : 0.22}
                  style={{ top: 10, alignSelf: 'center' }}
                />
                <SacredHalo
                  size={215}
                  color={isDark ? '#E5C27D' : '#FFF1C9'}
                  style={{ top: 28 }}
                />
                <FloatingLightParticles color={isDark ? '#F6DFAC' : '#DFB868'} />

                <Text style={[styles.cardKicker, { color: colors.brandPrimary }]}>
                  🙏 RELÓGIO DO SECRETO · QUARTA VIGÍLIA
                </Text>
                <Text style={[styles.breathHint, { color: colors.textSecondary }]}>
                  {running
                    ? 'Inspire a paz do Espírito · Entregue sua casa'
                    : 'Feche a porta e ore ao Pai em secreto (Mt 6:6)'}
                </Text>

                <BreathingPrayerRing active={running} isDark={isDark}>
                  <Text style={[styles.timerDigits, { color: colors.textPrimary }]}>
                    {minsStr}:{secsStr}
                  </Text>
                  <Text style={[styles.timerPhase, { color: colors.brandPrimary }]}>
                    {timerPhase}
                  </Text>
                </BreathingPrayerRing>

                <View style={styles.presetRow}>
                  {[10, 20, 30, 60].map(m => {
                    const active = presetMins === m;
                    return (
                      <SpringPressable
                        key={m}
                        onPress={() => handleSelectPreset(m)}
                        style={[
                          styles.presetBtn,
                          {
                            backgroundColor: active ? colors.brandPrimarySoft : colors.bgWarm,
                            borderColor: active ? colors.brandGold : 'transparent',
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.presetText,
                            { color: active ? colors.brandPrimary : colors.textSecondary },
                          ]}
                        >
                          {m} min
                        </Text>
                      </SpringPressable>
                    );
                  })}
                </View>

                <View style={styles.timerActions}>
                  <CelestialButton
                    label={running ? 'Pausar Oração' : '▶ Iniciar Oração ✨'}
                    variant="radiant"
                    isDark={isDark}
                    onPress={handleTogglePrayerTimer}
                  />
                  <SpringPressable
                    onPress={() => handleSelectPreset(presetMins)}
                    style={[styles.ghostBtn, { backgroundColor: colors.bgWarm }]}
                  >
                    <Text style={[styles.ghostBtnText, { color: colors.textSecondary }]}>↺</Text>
                  </SpringPressable>
                </View>
              </LinearGradient>
            </LuminousBorderCard>

            <Text style={[styles.agendaNote, { color: colors.textSecondary, marginBottom: 20 }]}>
              📅 Quartas às 12h · Sextas às 03h (Quarta Vigília no YouTube)
            </Text>

            {/* MURAL DE INTERCESSÃO */}
            <View style={styles.sectionHead}>
              <Text style={[styles.blockLabel, { color: colors.textSecondary }]}>
                🙏 MURAL DE INTERCESSÃO
              </Text>
              <SpringPressable
                onPress={() => setPrayerComposerOpen(prev => !prev)}
                style={[styles.pillAction, { backgroundColor: colors.brandPrimarySoft }]}
              >
                <Text style={[styles.pillActionText, { color: colors.brandPrimary }]}>
                  {prayerComposerOpen ? 'Fechar' : '+ Pedir oração'}
                </Text>
              </SpringPressable>
            </View>

            {prayerComposerOpen && (
              <FadeInView>
                <View style={[styles.cleanCard, { backgroundColor: colors.bgSurface }]}>
                  <TextInput
                    value={prayerText}
                    onChangeText={setPrayerText}
                    placeholder="Compartilhe seu pedido para a comunidade orar..."
                    placeholderTextColor={colors.textMuted}
                    multiline
                    style={[
                      styles.input,
                      {
                        minHeight: 68,
                        textAlignVertical: 'top',
                        backgroundColor: colors.bgWarm,
                        color: colors.textPrimary,
                      },
                    ]}
                  />
                  <View style={styles.rowBetween}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                      <Switch value={prayerAnon} onValueChange={setPrayerAnon} />
                      <Text style={[styles.metaMuted, { color: colors.textSecondary }]}>Anônimo</Text>
                    </View>
                    <CelestialButton
                      label="Enviar 🙏"
                      variant="radiant"
                      isDark={isDark}
                      onPress={handleAddPrayer}
                    />
                  </View>
                </View>
              </FadeInView>
            )}

            {prayerRequests.map(pr => (
              <View key={pr.id} style={[styles.cleanCard, { backgroundColor: colors.bgSurface }]}>
                <View style={styles.rowBetween}>
                  <Text style={[styles.prayerAuthor, { color: colors.textPrimary }]}>{pr.author}</Text>
                  {pr.createdAtLabel ? (
                    <Text style={[styles.metaMuted, { color: colors.textMuted }]}>
                      {pr.createdAtLabel}
                    </Text>
                  ) : null}
                </View>
                {pr.prayedByHosts && (
                  <Text style={[styles.hostsSeal, { color: colors.brandPrimary }]}>
                    ♥ Rai &amp; Lu oraram por você
                  </Text>
                )}
                <Text style={[styles.prayerText, { color: colors.textSecondary }]}>{pr.text}</Text>
                <SpringPressable
                  onPress={() => togglePrayedFor(pr.id)}
                  style={[
                    styles.pillAction,
                    { backgroundColor: pr.prayed ? colors.brandPrimarySoft : colors.bgWarm },
                  ]}
                >
                  <Text
                    style={[
                      styles.pillActionText,
                      { color: pr.prayed ? colors.brandPrimary : colors.textSecondary },
                    ]}
                  >
                    🙏 {pr.prayed ? 'Orei por você' : 'Orar'} · {pr.count}
                  </Text>
                </SpringPressable>
              </View>
            ))}

            <View style={{ flexDirection: 'row', gap: 10, marginTop: 6 }}>
              <SpringPressable
                onPress={() => setCommunityModalTab('testimonies')}
                style={[styles.communityBtn, { backgroundColor: colors.bgSurface }]}
              >
                <Text style={[styles.communityBtnText, { color: colors.textPrimary }]}>
                  ✨ Testemunhos
                </Text>
              </SpringPressable>
              <SpringPressable
                onPress={() => setCommunityModalTab('questions')}
                style={[styles.communityBtn, { backgroundColor: colors.bgSurface }]}
              >
                <Text style={[styles.communityBtnText, { color: colors.textPrimary }]}>
                  💬 Caixinha Rai &amp; Lu
                </Text>
              </SpringPressable>
            </View>
          </FadeInView>
        )}

        {/* ================= ABA 2: CONSAGRAÇÃO & JEJUM AO VIVO ================= */}
        {subTab === 'jejum' && (
          <FadeInView key="tab-jejum">
            <LuminousBorderCard
              isDark={isDark}
              borderRadius={RADII.xxl}
              borderWidth={1.8}
              speedMs={6800}
              style={{ marginBottom: 20 }}
            >
              <LinearGradient
                colors={
                  isDark
                    ? ['#0F1523', '#182235', '#242019']
                    : ['#FFFFFF', '#FFFCF4', '#F1F7FF']
                }
                style={styles.sanctuaryCard}
              >
                <CelestialLightRays
                  size={290}
                  color={isDark ? '#F2D69A' : '#E6C27A'}
                  opacity={isDark ? 0.14 : 0.24}
                  style={{ top: -30, alignSelf: 'center' }}
                />
                <FloatingLightParticles color={isDark ? '#F6DFAC' : '#DFB868'} />

                {activeFast ? (
                  <>
                    <Text style={[styles.cardKicker, { color: colors.brandPrimary }]}>
                      🕊️ JEJUM EM ANDAMENTO · {activeFast.typeLabel.toUpperCase()}
                    </Text>

                    <BreathingPrayerRing active={true} isDark={isDark}>
                      <Text style={[styles.fastDigits, { color: colors.textPrimary }]}>
                        {formatElapsed(fastElapsedMs)}
                      </Text>
                      <Text style={[styles.timerPhase, { color: colors.brandPrimary }]}>
                        Meta: {activeFast.targetHours}h · {fastPct}%
                      </Text>
                    </BreathingPrayerRing>

                    <Text style={[styles.fastPurposeQuote, { color: colors.textPrimary }]}>
                      “{activeFast.purpose}”
                    </Text>

                    <View style={{ width: '100%', marginVertical: 14 }}>
                      <AnimatedProgressBar
                        progress={fastPct}
                        trackColor={colors.bgWarm}
                        fillColor={colors.brandGold}
                        height={6}
                      />
                    </View>

                    <View style={styles.timerActions}>
                      <CelestialButton
                        label="✨ Entregar e Concluir"
                        variant="radiant"
                        isDark={isDark}
                        onPress={handleFinishFast}
                      />
                      <SpringPressable
                        onPress={cancelActiveFast}
                        style={[styles.ghostBtn, { backgroundColor: colors.bgWarm }]}
                      >
                        <Text style={[styles.ghostBtnText, { color: colors.textMuted }]}>✕</Text>
                      </SpringPressable>
                    </View>
                  </>
                ) : (
                  <>
                    <Text style={[styles.cardKicker, { color: colors.brandPrimary }]}>
                      🕊️ PILAR DO JEJUM · CONSAGRAÇÃO NO SECRETO
                    </Text>
                    <Text style={[styles.fastHeroTitle, { color: colors.textPrimary }]}>
                      Escolha seu propósito de jejum
                    </Text>
                    <Text style={[styles.fastHeroSub, { color: colors.textSecondary }]}>
                      “Teu Pai, que vê em secreto, te recompensará.” — Mateus 6:18
                    </Text>

                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      contentContainerStyle={styles.fastChipsRow}
                    >
                      {FASTING_PRESETS.map(p => {
                        const active = p.id === selectedFastPreset.id;
                        return (
                          <SpringPressable
                            key={p.id}
                            onPress={() => setSelectedFastPresetId(p.id)}
                            style={[
                              styles.fastChip,
                              {
                                backgroundColor: active
                                  ? colors.brandPrimarySoft
                                  : colors.bgWarm,
                                borderColor: active ? colors.brandGold : 'transparent',
                              },
                            ]}
                          >
                            <Text
                              style={[
                                styles.fastChipText,
                                { color: active ? colors.brandPrimary : colors.textSecondary },
                              ]}
                            >
                              {p.label}
                            </Text>
                          </SpringPressable>
                        );
                      })}
                    </ScrollView>

                    <View
                      style={[
                        styles.fastDetailBox,
                        { backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : colors.bgWarm },
                      ]}
                    >
                      <Text style={[styles.fastDetailRef, { color: colors.brandPrimary }]}>
                        📖 {selectedFastPreset.verseRef}
                      </Text>
                      <Text style={[styles.fastDetailDesc, { color: colors.textPrimary }]}>
                        {selectedFastPreset.description}
                      </Text>
                      <SacredDivider color={colors.brandGold} marginVertical={10} />
                      <Text style={[styles.fastPrayerText, { color: colors.textSecondary }]}>
                        {selectedFastPreset.openingPrayer}
                      </Text>
                    </View>

                    <TextInput
                      value={fastPurpose}
                      onChangeText={setFastPurpose}
                      placeholder="Escreva seu propósito diante de Deus (ex.: direção, família...)"
                      placeholderTextColor={colors.textMuted}
                      style={[
                        styles.input,
                        {
                          width: '100%',
                          backgroundColor: colors.bgWarm,
                          color: colors.textPrimary,
                          marginBottom: 16,
                        },
                      ]}
                    />

                    <CelestialButton
                      label={`🕊️ Iniciar ${selectedFastPreset.label}`}
                      variant="radiant"
                      isDark={isDark}
                      onPress={handleStartFast}
                    />
                  </>
                )}
              </LinearGradient>
            </LuminousBorderCard>

            {/* Histórico de Jejuns */}
            <Text style={[styles.blockLabel, { color: colors.textSecondary, marginBottom: 12 }]}>
              ✨ MEMÓRIAS DE CONSAGRAÇÃO
            </Text>
            {fastingLogs.length > 0 ? (
              fastingLogs.map(f => (
                <View key={f.id} style={[styles.cleanCard, { backgroundColor: colors.bgSurface }]}>
                  <Text style={[styles.fastTitle, { color: colors.textPrimary }]}>
                    🕊️ {f.purpose}
                  </Text>
                  <Text style={[styles.metaMuted, { color: colors.brandPrimary, marginTop: 4 }]}>
                    {f.period} · {f.date}
                  </Text>
                </View>
              ))
            ) : (
              <View style={[styles.cleanCard, { backgroundColor: colors.bgSurface }]}>
                <Text style={[styles.metaMuted, { color: colors.textMuted, textAlign: 'center' }]}>
                  Seus jejuns concluídos ficarão registrados aqui e na sua Minha Carta como marcos de fé.
                </Text>
              </View>
            )}
          </FadeInView>
        )}

        {/* ================= ABA 3: CASAL CONECTADO ================= */}
        {subTab === 'casal' && (
          <FadeInView key="tab-casal">
            <LuminousBorderCard
              isDark={isDark}
              borderRadius={RADII.xxl}
              borderWidth={1.8}
              speedMs={8000}
              style={{ marginBottom: 20 }}
            >
              <LinearGradient
                colors={
                  isDark
                    ? ['#131926', '#1B2334', '#241F18']
                    : ['#FFFFFF', '#FFFCF4', '#F3F8FF']
                }
                style={styles.sanctuaryCard}
              >
                <CelestialLightRays
                  size={270}
                  color={isDark ? '#F2D69A' : '#E6C27A'}
                  opacity={isDark ? 0.14 : 0.24}
                  style={{ top: -80, alignSelf: 'center' }}
                />
                <FloatingLightParticles color={isDark ? '#F6DFAC' : '#DFB868'} />
                <FloatView distance={3.5} duration={3100}>
                  <ThreefoldCordEmblem size={48} color={colors.brandPrimary} />
                </FloatView>
                <Text style={[styles.cardKicker, { color: colors.brandPrimary, marginTop: 10 }]}>
                  CORDÃO DE TRÊS DOBRAS · PERGUNTA DA MESA
                </Text>
                <Text style={[styles.coupleQuote, { color: colors.textPrimary }]}>
                  “Em que área da nossa rotina posso te ouvir melhor esta semana?”
                </Text>

                <SpringPressable
                  onPress={() => setPairPanelOpen(prev => !prev)}
                  style={[styles.pairPill, { backgroundColor: colors.brandPrimarySoft }]}
                >
                  <Text style={[styles.pairPillText, { color: colors.brandPrimary }]}>
                    {partnerName
                      ? partnerReadToday
                        ? `✨ ${partnerName} leu hoje · ${coupleCode}`
                        : `💑 Conectado com ${partnerName} · ${coupleCode}`
                      : `🔗 Conectar cônjuge · Código ${coupleCode}`}
                  </Text>
                </SpringPressable>
              </LinearGradient>
            </LuminousBorderCard>

            {pairPanelOpen && (
              <FadeInView>
                <View style={[styles.cleanCard, { backgroundColor: colors.bgSurface }]}>
                  <Text style={[styles.blockLabel, { color: colors.brandPrimary, marginBottom: 10 }]}>
                    🔗 PAREAMENTO DO CASAL
                  </Text>
                  <View style={{ flexDirection: 'row', gap: 8, marginBottom: 10 }}>
                    <TextInput
                      value={joinCodeInput}
                      onChangeText={setJoinCodeInput}
                      placeholder="Código do cônjuge (ex.: CARTA-412)"
                      placeholderTextColor={colors.textMuted}
                      autoCapitalize="characters"
                      style={[
                        styles.input,
                        { flex: 1, marginBottom: 0, backgroundColor: colors.bgWarm, color: colors.textPrimary },
                      ]}
                    />
                    <CelestialButton
                      label="Entrar"
                      variant="radiant"
                      isDark={isDark}
                      onPress={handleJoinCode}
                    />
                  </View>
                  <Pressable onPress={handleGenerateCode}>
                    <Text style={[styles.linkText, { color: colors.brandPrimary }]}>
                      ✦ Gerar meu código exclusivo
                    </Text>
                  </Pressable>
                  {pairMessage.length > 0 && (
                    <Text style={[styles.metaMuted, { color: colors.brandPrimary, marginTop: 8 }]}>
                      {pairMessage}
                    </Text>
                  )}
                </View>
              </FadeInView>
            )}

            <View style={styles.sectionHead}>
              <Text style={[styles.blockLabel, { color: colors.textSecondary }]}>
                🎯 ALVOS DA FAMÍLIA
              </Text>
              <Pressable onPress={() => setGoalComposerOpen(prev => !prev)}>
                <Text style={[styles.linkText, { color: colors.brandPrimary }]}>
                  {goalComposerOpen ? 'Fechar' : '+ Novo alvo'}
                </Text>
              </Pressable>
            </View>

            {goalComposerOpen && (
              <FadeInView>
                <View style={[styles.cleanCard, { backgroundColor: colors.bgSurface }]}>
                  <TextInput
                    value={goalInput}
                    onChangeText={setGoalInput}
                    placeholder="Escreva um alvo de oração da sua casa..."
                    placeholderTextColor={colors.textMuted}
                    style={[styles.input, { backgroundColor: colors.bgWarm, color: colors.textPrimary }]}
                  />
                  <View style={{ alignItems: 'flex-end' }}>
                    <CelestialButton
                      label="Salvar alvo ✨"
                      variant="radiant"
                      isDark={isDark}
                      onPress={handleAddGoal}
                    />
                  </View>
                </View>
              </FadeInView>
            )}

            {coupleGoals.map(g => (
              <View
                key={g.id}
                style={[
                  styles.goalCard,
                  { backgroundColor: g.answered ? colors.brandPrimarySoft : colors.bgSurface },
                ]}
              >
                <Text
                  style={[
                    styles.goalText,
                    {
                      color: colors.textPrimary,
                      textDecorationLine: g.answered ? 'line-through' : 'none',
                    },
                  ]}
                >
                  {g.answered ? '✨ ' : '🙏 '}
                  {g.text}
                </Text>
                <SpringPressable
                  onPress={() => toggleCoupleGoalAnswered(g.id)}
                  style={[
                    styles.pillAction,
                    { backgroundColor: g.answered ? colors.brandGoldSoft : colors.bgWarm },
                  ]}
                >
                  <Text
                    style={[
                      styles.pillActionText,
                      { color: g.answered ? colors.brandPrimary : colors.textSecondary },
                    ]}
                  >
                    {g.answered ? '✓ Guardado em Betel' : 'Deus respondeu! ✨'}
                  </Text>
                </SpringPressable>
              </View>
            ))}

            <View style={[styles.sectionHead, { marginTop: 22 }]}>
              <Text style={[styles.blockLabel, { color: colors.textSecondary }]}>
                ✉️ CARTAS DO CASAL
              </Text>
              <Pressable onPress={() => setComposerOpen(prev => !prev)}>
                <Text style={[styles.linkText, { color: colors.brandPrimary }]}>
                  {composerOpen ? 'Fechar' : '+ Escrever'}
                </Text>
              </Pressable>
            </View>

            {composerOpen && (
              <FadeInView>
                <View style={[styles.cleanCard, { backgroundColor: colors.bgSurface }]}>
                  <TextInput
                    value={letterTitle}
                    onChangeText={setLetterTitle}
                    placeholder="Título da carta"
                    placeholderTextColor={colors.textMuted}
                    style={[styles.input, { backgroundColor: colors.bgWarm, color: colors.textPrimary }]}
                  />
                  <TextInput
                    value={letterBody}
                    onChangeText={setLetterBody}
                    placeholder="Escreva uma carta de honra, perdão ou oração..."
                    placeholderTextColor={colors.textMuted}
                    multiline
                    style={[
                      styles.input,
                      {
                        minHeight: 74,
                        textAlignVertical: 'top',
                        backgroundColor: colors.bgWarm,
                        color: colors.textPrimary,
                      },
                    ]}
                  />
                  <View style={{ alignItems: 'flex-end' }}>
                    <CelestialButton
                      label="Enviar Carta ✉️"
                      variant="radiant"
                      isDark={isDark}
                      onPress={handleSendLetter}
                    />
                  </View>
                </View>
              </FadeInView>
            )}

            {coupleLetters.map(l => (
              <View key={l.id} style={[styles.cleanCard, { backgroundColor: colors.bgSurface }]}>
                <Text style={[styles.letterTitle, { color: colors.brandPrimary }]}>{l.title}</Text>
                <Text style={[styles.letterBody, { color: colors.textPrimary }]}>{l.body}</Text>
                <Text style={[styles.metaMuted, { color: colors.textMuted }]}>
                  {l.from} · {l.date}
                </Text>
              </View>
            ))}
          </FadeInView>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingHorizontal: 22, paddingTop: 18, paddingBottom: 34 },
  kickerTop: { fontFamily: FONTS.uiBold, fontSize: 10, letterSpacing: 1.5, marginBottom: 3 },
  screenTitle: { fontFamily: FONTS.display, fontSize: 32, lineHeight: 36, marginBottom: 4 },
  screenSub: { fontFamily: FONTS.uiRegular, fontSize: 13.5, marginBottom: 18 },
  sanctuaryCard: {
    paddingVertical: 26,
    paddingHorizontal: 20,
    alignItems: 'center',
    overflow: 'hidden',
  },
  cardKicker: {
    fontFamily: FONTS.uiBold,
    fontSize: 10,
    letterSpacing: 1.5,
    textAlign: 'center',
    marginBottom: 6,
  },
  breathHint: { fontFamily: FONTS.displayItalic, fontSize: 17, textAlign: 'center' },
  timerDigits: { fontFamily: FONTS.display, fontSize: 42 },
  fastDigits: { fontFamily: FONTS.display, fontSize: 32 },
  timerPhase: { fontFamily: FONTS.uiSemi, fontSize: 11.5, marginTop: 4 },
  presetRow: { flexDirection: 'row', gap: 8, marginBottom: 18 },
  presetBtn: {
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: RADII.pill,
    borderWidth: 1,
  },
  presetText: { fontFamily: FONTS.uiSemi, fontSize: 12 },
  timerActions: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  ghostBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghostBtnText: { fontFamily: FONTS.uiBold, fontSize: 16 },
  agendaNote: { fontFamily: FONTS.uiRegular, fontSize: 12.5, textAlign: 'center' },
  fastHeroTitle: { fontFamily: FONTS.display, fontSize: 25, textAlign: 'center', marginTop: 4 },
  fastHeroSub: { fontFamily: FONTS.displayItalic, fontSize: 15.5, textAlign: 'center', marginTop: 4, marginBottom: 16 },
  fastChipsRow: { gap: 8, paddingBottom: 14 },
  fastChip: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: RADII.pill,
    borderWidth: 1,
  },
  fastChipText: { fontFamily: FONTS.uiSemi, fontSize: 12 },
  fastDetailBox: {
    width: '100%',
    borderRadius: RADII.lg,
    padding: 15,
    marginBottom: 14,
  },
  fastDetailRef: { fontFamily: FONTS.uiBold, fontSize: 11, marginBottom: 4 },
  fastDetailDesc: { fontFamily: FONTS.uiMedium, fontSize: 13, lineHeight: 19 },
  fastPrayerText: { fontFamily: FONTS.displayItalic, fontSize: 16.5, lineHeight: 23, textAlign: 'center' },
  fastPurposeQuote: { fontFamily: FONTS.displayItalic, fontSize: 19, textAlign: 'center', marginTop: 4 },
  fastTitle: { fontFamily: FONTS.uiSemi, fontSize: 14 },
  coupleQuote: {
    fontFamily: FONTS.displayItalic,
    fontSize: 22,
    textAlign: 'center',
    lineHeight: 30,
    marginTop: 4,
  },
  pairPill: {
    marginTop: 16,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADII.pill,
  },
  pairPillText: { fontFamily: FONTS.uiSemi, fontSize: 11.5 },
  sectionHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  blockLabel: { fontFamily: FONTS.uiBold, fontSize: 10.5, letterSpacing: 1.2 },
  linkText: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
  cleanCard: {
    borderRadius: RADII.xl,
    padding: 18,
    marginBottom: 12,
    ...SOFT_SHADOW,
  },
  goalCard: {
    borderRadius: RADII.lg,
    padding: 16,
    marginBottom: 10,
    gap: 10,
    ...SOFT_SHADOW,
  },
  goalText: { fontFamily: FONTS.uiRegular, fontSize: 14, lineHeight: 20 },
  pillAction: {
    alignSelf: 'flex-start',
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: RADII.pill,
  },
  pillActionText: { fontFamily: FONTS.uiSemi, fontSize: 12 },
  input: {
    borderRadius: RADII.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontFamily: FONTS.uiRegular,
    fontSize: 13.5,
    marginBottom: 10,
  },
  letterTitle: { fontFamily: FONTS.script, fontSize: 25, marginBottom: 4 },
  letterBody: { fontFamily: FONTS.displaySemi, fontSize: 18.5, lineHeight: 25, marginBottom: 10 },
  metaMuted: { fontFamily: FONTS.uiRegular, fontSize: 11.5 },
  prayerAuthor: { fontFamily: FONTS.uiSemi, fontSize: 14 },
  hostsSeal: { fontFamily: FONTS.uiSemi, fontSize: 11.5, marginTop: 3 },
  prayerText: { fontFamily: FONTS.uiRegular, fontSize: 13.5, lineHeight: 21, marginVertical: 9 },
  communityBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: RADII.lg,
    alignItems: 'center',
    ...SOFT_SHADOW,
  },
  communityBtnText: { fontFamily: FONTS.uiSemi, fontSize: 13 },
});
