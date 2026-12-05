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
import { useTheme } from '../theme/ThemeContext';
import { FONTS, RADII, SOFT_SHADOW } from '../theme/tokens';
import { useApp } from '../context/AppContext';
import {
  AnimatedSegmentedControl,
  BreathingPrayerRing,
  CelestialLightRays,
  FadeInView,
  FloatingLightParticles,
  FloatView,
  SacredDivider,
  SacredHalo,
  ShimmerSweep,
  SpringPressable,
  ThreefoldCordEmblem,
} from '../components/SacredAtmosphere';

type AltarTab = 'casal' | 'vigilia' | 'mural';

const FASTING_PERIODS = ['12 horas', 'Madrugada', 'Jejum de Daniel', '24 horas'];

export const AltarScreen: React.FC = () => {
  const { colors } = useTheme();
  const {
    userId,
    coupleCode,
    coupleSpace,
    coupleGoals,
    coupleLetters,
    prayerRequests,
    fastingLogs,
    createCoupleCode,
    joinCoupleCode,
    sendCoupleLetter,
    addCoupleGoal,
    toggleCoupleGoalAnswered,
    addFastingLog,
    togglePrayedFor,
    addPrayerRequest,
    setCommunityModalTab,
  } = useApp();

  const [subTab, setSubTab] = useState<AltarTab>('casal');
  const [pairPanelOpen, setPairPanelOpen] = useState(false);
  const [joinCodeInput, setJoinCodeInput] = useState('');
  const [pairMessage, setPairMessage] = useState('');

  const [goalComposerOpen, setGoalComposerOpen] = useState(false);
  const [goalInput, setGoalInput] = useState('');
  const [composerOpen, setComposerOpen] = useState(false);
  const [letterTitle, setLetterTitle] = useState('');
  const [letterBody, setLetterBody] = useState('');

  const [fastingOpen, setFastingOpen] = useState(false);
  const [fastPurpose, setFastPurpose] = useState('');
  const [fastPeriod, setFastPeriod] = useState('12 horas');

  const [prayerComposerOpen, setPrayerComposerOpen] = useState(false);
  const [prayerText, setPrayerText] = useState('');
  const [prayerAnon, setPrayerAnon] = useState(false);

  const [presetMins, setPresetMins] = useState(20);
  const [remaining, setRemaining] = useState(20 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setRemaining(prev => {
        if (prev <= 1) {
          setRunning(false);
          Alert.alert('Vigília concluída', 'Que a paz de Cristo permaneça no seu lar ♥');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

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
      : 'Gratidão';

  const handleSelectPreset = (m: number) => {
    setRunning(false);
    setPresetMins(m);
    setRemaining(m * 60);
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

  const handleAddFasting = () => {
    if (!fastPurpose.trim()) return;
    addFastingLog(fastPurpose, fastPeriod);
    setFastPurpose('');
    setFastingOpen(false);
    Alert.alert('Propósito consagrado 🕊️', 'Registrado no Altar e na Minha Carta.');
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

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bgCanvas }]}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <FadeInView delay={0}>
          <Text style={[styles.screenTitle, { color: colors.textPrimary }]}>🕯️ Altar</Text>
          <Text style={[styles.screenSub, { color: colors.textSecondary }]}>
            Oração em família, madrugada no secreto e intercessão.
          </Text>
        </FadeInView>

        <FadeInView delay={60}>
          <AnimatedSegmentedControl
            options={[
              { key: 'casal', label: '💑 Casal' },
              { key: 'vigilia', label: '🕯️ Vigília' },
              { key: 'mural', label: '🙏 Oração' },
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

        {/* ================= ABA 1: CASAL CONECTADO ================= */}
        {subTab === 'casal' && (
          <FadeInView key="tab-casal">
            <LinearGradient
              colors={['#131821', '#231D16', '#362717']}
              style={styles.coupleHero}
            >
              <CelestialLightRays
                size={260}
                color="#EED194"
                opacity={0.14}
                style={{ top: -85, alignSelf: 'center' }}
              />
              <SacredHalo size={185} color="#E5C07B" style={{ top: -55, alignSelf: 'center' }} />
              <FloatingLightParticles color="#F5DFAC" />
              <FloatView distance={3.5} duration={3100}>
                <ThreefoldCordEmblem size={48} color="#EDD093" />
              </FloatView>
              <Text style={styles.coupleKicker}>CORDÃO DE TRÊS DOBRAS · PERGUNTA DA MESA</Text>
              <Text style={styles.coupleQuote}>
                “Em que área da nossa rotina posso te ouvir melhor esta semana?”
              </Text>

              <Pressable
                onPress={() => setPairPanelOpen(prev => !prev)}
                style={styles.pairPill}
              >
                <Text style={styles.pairPillText}>
                  {partnerName
                    ? partnerReadToday
                      ? `✨ ${partnerName} leu hoje · ${coupleCode}`
                      : `💑 Conectado com ${partnerName} · ${coupleCode}`
                    : `🔗 Conectar cônjuge · Código ${coupleCode}`}
                </Text>
              </Pressable>
            </LinearGradient>

            {/* Painel expansível de Pareamento */}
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
                    <SpringPressable
                      onPress={handleJoinCode}
                      style={[styles.primaryBtn, { backgroundColor: colors.textPrimary }]}
                    >
                      <Text style={[styles.primaryBtnText, { color: colors.bgCanvas }]}>Entrar</Text>
                    </SpringPressable>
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

            {/* ALVOS DE ORAÇÃO DA FAMÍLIA */}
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
                  <SpringPressable
                    onPress={handleAddGoal}
                    style={[styles.primaryBtn, { backgroundColor: colors.textPrimary, alignSelf: 'flex-end' }]}
                  >
                    <Text style={[styles.primaryBtnText, { color: colors.bgCanvas }]}>Salvar alvo</Text>
                  </SpringPressable>
                </View>
              </FadeInView>
            )}

            {coupleGoals.map(g => (
              <View
                key={g.id}
                style={[
                  styles.goalCard,
                  {
                    backgroundColor: g.answered ? colors.brandPrimarySoft : colors.bgSurface,
                  },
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
                    {
                      backgroundColor: g.answered ? colors.brandGoldSoft : colors.bgWarm,
                    },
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

            {/* CARTAS DO CASAL */}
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
                      { minHeight: 74, textAlignVertical: 'top', backgroundColor: colors.bgWarm, color: colors.textPrimary },
                    ]}
                  />
                  <SpringPressable
                    onPress={handleSendLetter}
                    style={[styles.primaryBtn, { backgroundColor: colors.textPrimary, alignSelf: 'flex-end' }]}
                  >
                    <Text style={[styles.primaryBtnText, { color: colors.bgCanvas }]}>Enviar ✉️</Text>
                  </SpringPressable>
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

        {/* ================= ABA 2: QUARTA VIGÍLIA & JEJUM ================= */}
        {subTab === 'vigilia' && (
          <FadeInView key="tab-vigilia">
            <LinearGradient
              colors={['#0D121A', '#161F2B', '#281F15']}
              style={styles.timerSurface}
            >
              <CelestialLightRays
                size={290}
                color="#EED194"
                opacity={0.12}
                style={{ top: 20, alignSelf: 'center' }}
              />
              <SacredHalo size={215} color="#DFB97B" style={{ top: 28 }} />
              <FloatingLightParticles color="#F5DFAC" />

              <Text style={styles.timerKicker}>🕯️ QUARTA VIGÍLIA · PAZ EM DEUS</Text>
              <Text style={styles.breathHint}>
                {running ? 'Inspire a paz de Deus · Expire a ansiedade' : 'Separe este momento no secreto'}
              </Text>

              <BreathingPrayerRing active={running}>
                <Text style={styles.timerDigits}>
                  {minsStr}:{secsStr}
                </Text>
                <Text style={styles.timerPhase}>{timerPhase}</Text>
              </BreathingPrayerRing>

              <View style={styles.presetRow}>
                {[10, 20, 30, 60].map(m => (
                  <SpringPressable
                    key={m}
                    onPress={() => handleSelectPreset(m)}
                    style={[
                      styles.presetBtn,
                      presetMins === m && {
                        borderColor: '#E8C582',
                        backgroundColor: 'rgba(232, 197, 130, 0.14)',
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.presetText,
                        { color: presetMins === m ? '#F4DAA4' : 'rgba(243,238,230,0.65)' },
                      ]}
                    >
                      {m} min
                    </Text>
                  </SpringPressable>
                ))}
              </View>

              <View style={styles.timerActions}>
                <SpringPressable onPress={() => setRunning(prev => !prev)} style={styles.goldBtn}>
                  <ShimmerSweep delay={2000} duration={1800} />
                  <Text style={styles.goldBtnText}>{running ? 'Pausar' : '▶ Iniciar Oração'}</Text>
                </SpringPressable>
                <SpringPressable
                  onPress={() => handleSelectPreset(presetMins)}
                  style={styles.ghostLightBtn}
                >
                  <Text style={styles.ghostLightText}>Reiniciar</Text>
                </SpringPressable>
              </View>
            </LinearGradient>

            <SacredDivider color={colors.brandGold} marginVertical={18} />
            <Text style={[styles.agendaNote, { color: colors.textSecondary, marginBottom: 18 }]}>
              📅 Quartas às 12h · Sextas às 03h (Quarta Vigília)
            </Text>

            {/* ENTREGA DE JEJUM */}
            <View style={[styles.cleanCard, { backgroundColor: colors.bgSurface }]}>
              <View style={styles.rowBetween}>
                <Text style={[styles.blockLabel, { color: colors.brandPrimary }]}>
                  🕊️ ENTREGA DE JEJUM
                </Text>
                <Pressable onPress={() => setFastingOpen(prev => !prev)}>
                  <Text style={[styles.linkText, { color: colors.brandPrimary }]}>
                    {fastingOpen ? 'Fechar' : '+ Consagrar'}
                  </Text>
                </Pressable>
              </View>

              {fastingOpen && (
                <View style={{ marginTop: 12 }}>
                  <View style={styles.periodRow}>
                    {FASTING_PERIODS.map(p => {
                      const active = fastPeriod === p;
                      return (
                        <SpringPressable
                          key={p}
                          onPress={() => setFastPeriod(p)}
                          style={[
                            styles.periodPill,
                            {
                              backgroundColor: active ? colors.brandPrimarySoft : colors.bgWarm,
                            },
                          ]}
                        >
                          <Text
                            style={[
                              styles.periodText,
                              { color: active ? colors.brandPrimary : colors.textSecondary },
                            ]}
                          >
                            {p}
                          </Text>
                        </SpringPressable>
                      );
                    })}
                  </View>
                  <TextInput
                    value={fastPurpose}
                    onChangeText={setFastPurpose}
                    placeholder="Propósito do seu jejum no secreto..."
                    placeholderTextColor={colors.textMuted}
                    style={[styles.input, { backgroundColor: colors.bgWarm, color: colors.textPrimary }]}
                  />
                  <SpringPressable
                    onPress={handleAddFasting}
                    style={[styles.primaryBtn, { backgroundColor: colors.textPrimary, alignSelf: 'flex-end' }]}
                  >
                    <Text style={[styles.primaryBtnText, { color: colors.bgCanvas }]}>
                      Consagrar 🕊️
                    </Text>
                  </SpringPressable>
                </View>
              )}

              {fastingLogs.length > 0 ? (
                fastingLogs.slice(0, 4).map(f => (
                  <View key={f.id} style={[styles.fastRow, { borderTopColor: colors.borderSubtle }]}>
                    <Text style={[styles.fastTitle, { color: colors.textPrimary }]}>
                      🕊️ {f.purpose}
                    </Text>
                    <Text style={[styles.metaMuted, { color: colors.textMuted }]}>
                      {f.period} · {f.date}
                    </Text>
                  </View>
                ))
              ) : (
                <Text style={[styles.metaMuted, { color: colors.textMuted, marginTop: 8 }]}>
                  “Teu Pai, que vê em secreto, te recompensará.” — Mateus 6:18
                </Text>
              )}
            </View>
          </FadeInView>
        )}

        {/* ================= ABA 3: MURAL DE INTERCESSÃO ================= */}
        {subTab === 'mural' && (
          <FadeInView key="tab-mural">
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
                      { minHeight: 68, textAlignVertical: 'top', backgroundColor: colors.bgWarm, color: colors.textPrimary },
                    ]}
                  />
                  <View style={styles.rowBetween}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                      <Switch value={prayerAnon} onValueChange={setPrayerAnon} />
                      <Text style={[styles.metaMuted, { color: colors.textSecondary }]}>Anônimo</Text>
                    </View>
                    <SpringPressable
                      onPress={handleAddPrayer}
                      style={[styles.primaryBtn, { backgroundColor: colors.textPrimary }]}
                    >
                      <Text style={[styles.primaryBtnText, { color: colors.bgCanvas }]}>
                        Enviar 🙏
                      </Text>
                    </SpringPressable>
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
                    {
                      backgroundColor: pr.prayed ? colors.brandPrimarySoft : colors.bgWarm,
                    },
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

            <View style={{ flexDirection: 'row', gap: 10, marginTop: 8 }}>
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
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingHorizontal: 22, paddingTop: 18, paddingBottom: 34 },
  screenTitle: { fontFamily: FONTS.display, fontSize: 32, lineHeight: 36, marginBottom: 4 },
  screenSub: { fontFamily: FONTS.uiRegular, fontSize: 13.5, marginBottom: 18 },
  coupleHero: {
    borderRadius: RADII.xxl,
    padding: 26,
    alignItems: 'center',
    overflow: 'hidden',
    marginBottom: 20,
    shadowColor: '#22180E',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.22,
    shadowRadius: 28,
    elevation: 7,
  },
  coupleKicker: {
    fontFamily: FONTS.uiBold,
    fontSize: 9.5,
    letterSpacing: 1.5,
    color: '#E9C887',
    marginTop: 10,
    marginBottom: 8,
  },
  coupleQuote: {
    fontFamily: FONTS.displayItalic,
    fontSize: 22,
    color: '#FBF7F0',
    textAlign: 'center',
    lineHeight: 30,
  },
  pairPill: {
    marginTop: 16,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: RADII.pill,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  pairPillText: { fontFamily: FONTS.uiSemi, fontSize: 11.5, color: '#F3DCAA' },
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
  primaryBtn: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: RADII.pill,
  },
  primaryBtnText: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
  letterTitle: { fontFamily: FONTS.script, fontSize: 25, marginBottom: 4 },
  letterBody: { fontFamily: FONTS.displaySemi, fontSize: 18.5, lineHeight: 25, marginBottom: 10 },
  metaMuted: { fontFamily: FONTS.uiRegular, fontSize: 11.5 },
  timerSurface: {
    borderRadius: RADII.xxl,
    paddingVertical: 28,
    paddingHorizontal: 20,
    alignItems: 'center',
    overflow: 'hidden',
    shadowColor: '#0C0F14',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.28,
    shadowRadius: 30,
    elevation: 8,
  },
  timerKicker: { fontFamily: FONTS.uiBold, fontSize: 10, color: '#E9C887', letterSpacing: 1.6 },
  breathHint: { fontFamily: FONTS.displayItalic, fontSize: 17, color: 'rgba(247,243,236,0.82)', marginTop: 6 },
  timerDigits: { fontFamily: FONTS.display, fontSize: 42, color: '#FBF7F0' },
  timerPhase: { fontFamily: FONTS.uiMedium, fontSize: 11.5, color: '#E8C582', marginTop: 4 },
  presetRow: { flexDirection: 'row', gap: 8, marginBottom: 20 },
  presetBtn: {
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: RADII.pill,
    borderWidth: 1,
    borderColor: 'rgba(247,243,236,0.16)',
  },
  presetText: { fontFamily: FONTS.uiMedium, fontSize: 12 },
  timerActions: { flexDirection: 'row', gap: 10 },
  goldBtn: {
    backgroundColor: '#E5BF79',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: RADII.pill,
    overflow: 'hidden',
  },
  goldBtnText: { fontFamily: FONTS.uiBold, fontSize: 13.5, color: '#16110B' },
  ghostLightBtn: {
    borderWidth: 1,
    borderColor: 'rgba(247,243,236,0.22)',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: RADII.pill,
  },
  ghostLightText: { fontFamily: FONTS.uiMedium, fontSize: 13, color: '#F6F0E7' },
  agendaNote: { fontFamily: FONTS.uiRegular, fontSize: 12.5, textAlign: 'center' },
  periodRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, marginBottom: 10 },
  periodPill: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: RADII.pill },
  periodText: { fontFamily: FONTS.uiSemi, fontSize: 11.5 },
  fastRow: { paddingTop: 12, marginTop: 12, borderTopWidth: 1 },
  fastTitle: { fontFamily: FONTS.uiMedium, fontSize: 13.5, marginBottom: 2 },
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
