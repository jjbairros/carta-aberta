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
import { FONTS, RADII } from '../theme/tokens';
import { useApp } from '../context/AppContext';
import {
  BreathingPrayerRing,
  FadeInView,
  FloatingLightParticles,
  SacredDivider,
  SacredHalo,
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

  const [goalInput, setGoalInput] = useState('');
  const [composerOpen, setComposerOpen] = useState(false);
  const [letterTitle, setLetterTitle] = useState('');
  const [letterBody, setLetterBody] = useState('');

  const [fastingOpen, setFastingOpen] = useState(false);
  const [fastPurpose, setFastPurpose] = useState('');
  const [fastPeriod, setFastPeriod] = useState('12 horas');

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
      setPairMessage('Código gerado! Compartilhe com seu cônjuge para conectar.');
    } catch (e: any) {
      setPairMessage(e?.message || 'Não foi possível gerar o código.');
    }
  };

  const handleJoinCode = async () => {
    if (!joinCodeInput.trim()) return;
    try {
      await joinCoupleCode(joinCodeInput.trim());
      setJoinCodeInput('');
      setPairMessage('✨ Casal conectado com sucesso! Cordão de três dobras ativo.');
    } catch (e: any) {
      setPairMessage(e?.message || 'Código não encontrado.');
    }
  };

  const handleAddGoal = () => {
    if (!goalInput.trim()) return;
    addCoupleGoal(goalInput);
    setGoalInput('');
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
    Alert.alert('Propósito consagrado 🕊️', 'Seu jejum foi registrado no Altar e na Minha Carta.');
  };

  const handleAddPrayer = () => {
    if (!prayerText.trim()) return;
    addPrayerRequest(prayerText, prayerAnon);
    setPrayerText('');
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
        <Text style={[styles.screenTitle, { color: colors.textPrimary }]}>🕯️ Altar</Text>

        <View style={[styles.tabsRow, { borderBottomColor: colors.borderSubtle }]}>
          {(
            [
              { key: 'casal', label: '💑 Casal' },
              { key: 'vigilia', label: '🕯️ Vigília' },
              { key: 'mural', label: '🙏 Oração' },
            ] as { key: AltarTab; label: string }[]
          ).map(item => {
            const active = subTab === item.key;
            return (
              <Pressable
                key={item.key}
                onPress={() => setSubTab(item.key)}
                style={[
                  styles.tabBtn,
                  active && { borderBottomColor: colors.brandPrimary, borderBottomWidth: 2 },
                ]}
              >
                <Text
                  style={[
                    styles.tabText,
                    { color: active ? colors.textPrimary : colors.textMuted },
                  ]}
                >
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* ================= CASAL CONECTADO ================= */}
        {subTab === 'casal' && (
          <FadeInView>
            <LinearGradient
              colors={['#171C24', '#271F17', '#352617']}
              style={styles.coupleHero}
            >
              <SacredHalo size={180} color="#E5C07B" style={{ top: -50, alignSelf: 'center' }} />
              <FloatingLightParticles color="#F2D79B" />
              <ThreefoldCordEmblem size={46} color="#E5C07B" />
              <Text style={styles.coupleKicker}>CORDÃO DE TRÊS DOBRAS · PERGUNTA DA MESA</Text>
              <Text style={styles.coupleQuote}>
                “Em que área da nossa rotina posso te ouvir melhor esta semana?”
              </Text>

              {partnerName ? (
                <Text style={styles.partnerSyncNote}>
                  {partnerReadToday
                    ? `✨ ${partnerName} já concluiu a Palavra de Hoje!`
                    : `💑 Conectado com ${partnerName} · Código ${coupleCode}`}
                </Text>
              ) : null}
            </LinearGradient>

            {/* Barra discreta de Pareamento de Casal */}
            <View
              style={[
                styles.pairCard,
                { backgroundColor: colors.bgSurface, borderColor: 'rgba(207,165,98,0.3)' },
              ]}
            >
              <View style={styles.rowBetween}>
                <View>
                  <Text style={[styles.blockLabel, { color: colors.brandPrimary }]}>
                    🔗 MODO CASAL CONECTADO
                  </Text>
                  <Text style={[styles.metaMuted, { color: colors.textSecondary, marginTop: 2 }]}>
                    Código do lar: <Text style={{ fontFamily: FONTS.uiBold }}>{coupleCode}</Text>
                  </Text>
                </View>
                <Pressable onPress={() => setPairPanelOpen(prev => !prev)}>
                  <Text style={[styles.linkText, { color: colors.brandPrimary }]}>
                    {pairPanelOpen ? 'Fechar' : partnerName ? 'Gerenciar' : 'Conectar'}
                  </Text>
                </Pressable>
              </View>

              {pairPanelOpen && (
                <View style={{ marginTop: 10 }}>
                  <View style={{ flexDirection: 'row', gap: 8, marginBottom: 8 }}>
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
                    <Pressable
                      onPress={handleJoinCode}
                      style={[styles.primaryBtn, { backgroundColor: colors.textPrimary, alignSelf: 'center' }]}
                    >
                      <Text style={[styles.primaryBtnText, { color: colors.bgCanvas }]}>Entrar</Text>
                    </Pressable>
                  </View>
                  <Pressable onPress={handleGenerateCode}>
                    <Text style={[styles.linkText, { color: colors.brandPrimary }]}>
                      ✦ Gerar meu código exclusivo de casal
                    </Text>
                  </Pressable>
                  {pairMessage.length > 0 && (
                    <Text style={[styles.metaMuted, { color: colors.brandPrimary, marginTop: 6 }]}>
                      {pairMessage}
                    </Text>
                  )}
                </View>
              )}
            </View>

            {/* ALVOS DE ORAÇÃO DA FAMÍLIA */}
            <View style={[styles.rowBetween, { marginTop: 18 }]}>
              <Text style={[styles.blockLabel, { color: colors.textSecondary }]}>
                🎯 ALVOS DE ORAÇÃO DA FAMÍLIA
              </Text>
            </View>

            <View style={{ flexDirection: 'row', gap: 8, marginBottom: 12 }}>
              <TextInput
                value={goalInput}
                onChangeText={setGoalInput}
                placeholder="Novo alvo de oração da família..."
                placeholderTextColor={colors.textMuted}
                style={[
                  styles.input,
                  { flex: 1, marginBottom: 0, backgroundColor: colors.bgWarm, color: colors.textPrimary },
                ]}
              />
              <Pressable
                onPress={handleAddGoal}
                style={[styles.primaryBtn, { backgroundColor: colors.textPrimary, alignSelf: 'center' }]}
              >
                <Text style={[styles.primaryBtnText, { color: colors.bgCanvas }]}>+ Alvo</Text>
              </Pressable>
            </View>

            {coupleGoals.map(g => (
              <View
                key={g.id}
                style={[
                  styles.goalRow,
                  {
                    backgroundColor: g.answered ? colors.brandPrimarySoft : colors.bgSurface,
                    borderColor: g.answered ? colors.brandGold : 'rgba(207,165,98,0.25)',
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
                <Pressable
                  onPress={() => toggleCoupleGoalAnswered(g.id)}
                  style={[
                    styles.answerBtn,
                    {
                      borderColor: g.answered ? colors.brandPrimary : colors.borderStrong,
                      backgroundColor: g.answered ? colors.brandGoldSoft : 'transparent',
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.answerBtnText,
                      { color: g.answered ? colors.brandPrimary : colors.textSecondary },
                    ]}
                  >
                    {g.answered ? '✓ Em Betel' : 'Deus respondeu! ✨'}
                  </Text>
                </Pressable>
              </View>
            ))}

            {/* CARTAS DO CASAL */}
            <View style={[styles.rowBetween, { marginTop: 22 }]}>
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
              <View
                style={[
                  styles.composerCard,
                  { backgroundColor: colors.bgSurface, borderColor: 'rgba(207,165,98,0.35)' },
                ]}
              >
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
                      minHeight: 72,
                      textAlignVertical: 'top',
                      backgroundColor: colors.bgWarm,
                      color: colors.textPrimary,
                    },
                  ]}
                />
                <Pressable
                  onPress={handleSendLetter}
                  style={[styles.primaryBtn, { backgroundColor: colors.textPrimary }]}
                >
                  <Text style={[styles.primaryBtnText, { color: colors.bgCanvas }]}>
                    Enviar ✉️
                  </Text>
                </Pressable>
              </View>
            )}

            {coupleLetters.map(l => (
              <View
                key={l.id}
                style={[
                  styles.letterCard,
                  { backgroundColor: colors.bgSurface, borderColor: 'rgba(207, 165, 98, 0.28)' },
                ]}
              >
                <Text style={[styles.letterTitle, { color: colors.brandPrimary }]}>{l.title}</Text>
                <Text style={[styles.letterBody, { color: colors.textPrimary }]}>{l.body}</Text>
                <Text style={[styles.metaMuted, { color: colors.textMuted }]}>
                  {l.from} · {l.date}
                </Text>
              </View>
            ))}
          </FadeInView>
        )}

        {/* ================= QUARTA VIGÍLIA & JEJUM ================= */}
        {subTab === 'vigilia' && (
          <FadeInView>
            <LinearGradient
              colors={['#0E131B', '#18202B', '#281F16']}
              style={styles.timerSurface}
            >
              <SacredHalo size={210} color="#DFB97B" style={{ top: 20 }} />
              <FloatingLightParticles color="#F2D79B" />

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
                  <Pressable
                    key={m}
                    onPress={() => handleSelectPreset(m)}
                    style={[styles.presetBtn, presetMins === m && { borderColor: '#E5C07B' }]}
                  >
                    <Text
                      style={[
                        styles.presetText,
                        { color: presetMins === m ? '#F2D79B' : 'rgba(243,238,230,0.65)' },
                      ]}
                    >
                      {m} min
                    </Text>
                  </Pressable>
                ))}
              </View>

              <View style={styles.timerActions}>
                <Pressable onPress={() => setRunning(prev => !prev)} style={styles.goldBtn}>
                  <Text style={styles.goldBtnText}>{running ? 'Pausar' : '▶ Iniciar Oração'}</Text>
                </Pressable>
                <Pressable
                  onPress={() => handleSelectPreset(presetMins)}
                  style={styles.ghostLightBtn}
                >
                  <Text style={styles.ghostLightText}>Reiniciar</Text>
                </Pressable>
              </View>
            </LinearGradient>

            <SacredDivider color={colors.brandGold} marginVertical={16} />
            <Text style={[styles.agendaNote, { color: colors.textSecondary, marginBottom: 18 }]}>
              📅 Quartas às 12h · Sextas às 03h (Quarta Vigília)
            </Text>

            {/* ENTREGA DE JEJUM */}
            <View
              style={[
                styles.pairCard,
                { backgroundColor: colors.bgSurface, borderColor: 'rgba(207,165,98,0.3)' },
              ]}
            >
              <View style={styles.rowBetween}>
                <Text style={[styles.blockLabel, { color: colors.brandPrimary }]}>
                  🕊️ ENTREGA DE JEJUM (NO SECRETO)
                </Text>
                <Pressable onPress={() => setFastingOpen(prev => !prev)}>
                  <Text style={[styles.linkText, { color: colors.brandPrimary }]}>
                    {fastingOpen ? 'Fechar' : '+ Consagrar'}
                  </Text>
                </Pressable>
              </View>

              {fastingOpen && (
                <View style={{ marginTop: 10 }}>
                  <View style={styles.periodRow}>
                    {FASTING_PERIODS.map(p => {
                      const active = fastPeriod === p;
                      return (
                        <Pressable
                          key={p}
                          onPress={() => setFastPeriod(p)}
                          style={[
                            styles.periodPill,
                            {
                              borderColor: active ? colors.brandPrimary : colors.borderStrong,
                              backgroundColor: active ? colors.brandPrimarySoft : 'transparent',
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
                        </Pressable>
                      );
                    })}
                  </View>
                  <TextInput
                    value={fastPurpose}
                    onChangeText={setFastPurpose}
                    placeholder="Qual é o seu propósito de jejum diante de Deus?"
                    placeholderTextColor={colors.textMuted}
                    style={[styles.input, { backgroundColor: colors.bgWarm, color: colors.textPrimary }]}
                  />
                  <Pressable
                    onPress={handleAddFasting}
                    style={[styles.primaryBtn, { backgroundColor: colors.textPrimary }]}
                  >
                    <Text style={[styles.primaryBtnText, { color: colors.bgCanvas }]}>
                      Consagrar Propósito 🕊️
                    </Text>
                  </Pressable>
                </View>
              )}

              {fastingLogs.length > 0 ? (
                fastingLogs.slice(0, 4).map(f => (
                  <View
                    key={f.id}
                    style={[styles.fastRow, { borderTopColor: colors.borderSubtle }]}
                  >
                    <Text style={[styles.fastTitle, { color: colors.textPrimary }]}>
                      🕊️ {f.purpose}
                    </Text>
                    <Text style={[styles.metaMuted, { color: colors.textMuted }]}>
                      {f.period} · {f.date}
                    </Text>
                  </View>
                ))
              ) : (
                <Text style={[styles.metaMuted, { color: colors.textMuted, marginTop: 6 }]}>
                  “Quando jejuardes... teu Pai, que vê em secreto, te recompensará.” — Mt 6:18
                </Text>
              )}
            </View>
          </FadeInView>
        )}

        {/* ================= MURAL DE INTERCESSÃO ================= */}
        {subTab === 'mural' && (
          <FadeInView>
            <View
              style={[
                styles.composerCard,
                { backgroundColor: colors.bgSurface, borderColor: 'rgba(207, 165, 98, 0.3)' },
              ]}
            >
              <TextInput
                value={prayerText}
                onChangeText={setPrayerText}
                placeholder="Compartilhe um pedido de oração..."
                placeholderTextColor={colors.textMuted}
                multiline
                style={[
                  styles.input,
                  {
                    minHeight: 58,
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
                <Pressable
                  onPress={handleAddPrayer}
                  style={[styles.primaryBtn, { backgroundColor: colors.textPrimary }]}
                >
                  <Text style={[styles.primaryBtnText, { color: colors.bgCanvas }]}>Pedir 🙏</Text>
                </Pressable>
              </View>
            </View>

            {prayerRequests.map(pr => (
              <View
                key={pr.id}
                style={[
                  styles.letterCard,
                  { backgroundColor: colors.bgSurface, borderColor: 'rgba(207, 165, 98, 0.25)' },
                ]}
              >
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
                <Pressable
                  onPress={() => togglePrayedFor(pr.id)}
                  style={[
                    styles.prayAction,
                    {
                      borderColor: pr.prayed ? colors.brandPrimary : colors.borderStrong,
                      backgroundColor: pr.prayed ? colors.brandPrimarySoft : 'transparent',
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.prayActionText,
                      { color: pr.prayed ? colors.brandPrimary : colors.textSecondary },
                    ]}
                  >
                    🙏 {pr.prayed ? 'Orei por você' : 'Orar'} · {pr.count}
                  </Text>
                </Pressable>
              </View>
            ))}

            {/* Atalhos limpos para Testemunhos e Caixinha */}
            <View style={{ flexDirection: 'row', gap: 10, marginTop: 8 }}>
              <Pressable
                onPress={() => setCommunityModalTab('testimonies')}
                style={[styles.communityBtn, { backgroundColor: colors.bgWarm }]}
              >
                <Text style={[styles.communityBtnText, { color: colors.textPrimary }]}>
                  ✨ Testemunhos
                </Text>
              </Pressable>
              <Pressable
                onPress={() => setCommunityModalTab('questions')}
                style={[styles.communityBtn, { backgroundColor: colors.bgWarm }]}
              >
                <Text style={[styles.communityBtnText, { color: colors.textPrimary }]}>
                  💬 Pergunte ao Rai &amp; Lu
                </Text>
              </Pressable>
            </View>
          </FadeInView>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 18, paddingBottom: 38 },
  screenTitle: { fontFamily: FONTS.display, fontSize: 30, lineHeight: 34, marginBottom: 14 },
  tabsRow: { flexDirection: 'row', borderBottomWidth: 1, marginBottom: 20, gap: 22 },
  tabBtn: { paddingBottom: 10 },
  tabText: { fontFamily: FONTS.uiSemi, fontSize: 13.5 },
  coupleHero: {
    borderRadius: 22,
    padding: 24,
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(229, 192, 123, 0.35)',
    marginBottom: 16,
  },
  coupleKicker: {
    fontFamily: FONTS.uiBold,
    fontSize: 9.5,
    letterSpacing: 1.4,
    color: '#E5C07B',
    marginTop: 10,
    marginBottom: 8,
  },
  coupleQuote: {
    fontFamily: FONTS.displayItalic,
    fontSize: 22,
    color: '#FAF4EB',
    textAlign: 'center',
    lineHeight: 30,
  },
  partnerSyncNote: {
    fontFamily: FONTS.uiSemi,
    fontSize: 11.5,
    color: '#F2D79B',
    marginTop: 12,
  },
  pairCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  blockLabel: { fontFamily: FONTS.uiBold, fontSize: 10.5, letterSpacing: 1.2 },
  linkText: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
  goalRow: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
    marginBottom: 8,
    gap: 8,
  },
  goalText: { fontFamily: FONTS.uiRegular, fontSize: 13.5, lineHeight: 19 },
  answerBtn: {
    alignSelf: 'flex-start',
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: RADII.pill,
    borderWidth: 1,
  },
  answerBtnText: { fontFamily: FONTS.uiSemi, fontSize: 11.5 },
  composerCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
    marginBottom: 14,
  },
  input: {
    borderRadius: RADII.md,
    paddingHorizontal: 13,
    paddingVertical: 11,
    fontFamily: FONTS.uiRegular,
    fontSize: 13.5,
    marginBottom: 10,
  },
  primaryBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: RADII.pill,
    alignSelf: 'flex-end',
  },
  primaryBtnText: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
  letterCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#231A14',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  letterTitle: { fontFamily: FONTS.script, fontSize: 24, marginBottom: 4 },
  letterBody: { fontFamily: FONTS.displaySemi, fontSize: 18, lineHeight: 24, marginBottom: 8 },
  metaMuted: { fontFamily: FONTS.uiRegular, fontSize: 11.5 },
  timerSurface: {
    borderRadius: 24,
    paddingVertical: 26,
    paddingHorizontal: 20,
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(229, 192, 123, 0.35)',
  },
  timerKicker: { fontFamily: FONTS.uiBold, fontSize: 10.5, color: '#E5C07B', letterSpacing: 1.5 },
  breathHint: { fontFamily: FONTS.displayItalic, fontSize: 16.5, color: 'rgba(243,238,230,0.82)', marginTop: 6 },
  timerDigits: { fontFamily: FONTS.display, fontSize: 40, color: '#FAF4EB' },
  timerPhase: { fontFamily: FONTS.uiMedium, fontSize: 11.5, color: '#DFB97B', marginTop: 4 },
  presetRow: { flexDirection: 'row', gap: 8, marginBottom: 18 },
  presetBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADII.pill,
    borderWidth: 1,
    borderColor: 'rgba(243,238,230,0.18)',
  },
  presetText: { fontFamily: FONTS.uiMedium, fontSize: 12 },
  timerActions: { flexDirection: 'row', gap: 10 },
  goldBtn: {
    backgroundColor: '#DFB97B',
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: RADII.pill,
  },
  goldBtnText: { fontFamily: FONTS.uiBold, fontSize: 13, color: '#14110D' },
  ghostLightBtn: {
    borderWidth: 1,
    borderColor: 'rgba(243,238,230,0.25)',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: RADII.pill,
  },
  ghostLightText: { fontFamily: FONTS.uiMedium, fontSize: 13, color: '#F3EEE6' },
  agendaNote: { fontFamily: FONTS.uiRegular, fontSize: 12.5, textAlign: 'center' },
  periodRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 10 },
  periodPill: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: RADII.pill, borderWidth: 1 },
  periodText: { fontFamily: FONTS.uiSemi, fontSize: 11.5 },
  fastRow: { paddingTop: 10, marginTop: 10, borderTopWidth: 1 },
  fastTitle: { fontFamily: FONTS.uiMedium, fontSize: 13, marginBottom: 2 },
  prayerAuthor: { fontFamily: FONTS.uiSemi, fontSize: 13.5 },
  hostsSeal: { fontFamily: FONTS.uiSemi, fontSize: 11.5, marginTop: 2 },
  prayerText: { fontFamily: FONTS.uiRegular, fontSize: 13.5, lineHeight: 20, marginVertical: 7 },
  prayAction: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADII.pill,
    borderWidth: 1,
  },
  prayActionText: { fontFamily: FONTS.uiSemi, fontSize: 12 },
  communityBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: RADII.lg,
    alignItems: 'center',
  },
  communityBtnText: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
});
