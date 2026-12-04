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

export const AltarScreen: React.FC = () => {
  const { colors } = useTheme();
  const {
    coupleLetters,
    prayerRequests,
    sendCoupleLetter,
    togglePrayedFor,
    addPrayerRequest,
  } = useApp();

  const [subTab, setSubTab] = useState<AltarTab>('casal');
  const [composerOpen, setComposerOpen] = useState(false);
  const [letterTitle, setLetterTitle] = useState('');
  const [letterBody, setLetterBody] = useState('');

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
    Alert.alert('Pedido enviado 🙏', 'A comunidade já pode orar por você.');
  };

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

        {/* CASAL — CARTÃO LUMINOSO DO CORDÃO DE TRÊS DOBRAS */}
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
            </LinearGradient>

            <View style={styles.rowBetween}>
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

        {/* QUARTA VIGÍLIA — ANEL DE RESPIRAÇÃO DE PAZ + PARTÍCULAS DE LUZ */}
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
            <Text style={[styles.agendaNote, { color: colors.textSecondary }]}>
              📅 Quartas às 12h · Sextas às 03h (Quarta Vigília)
            </Text>
          </FadeInView>
        )}

        {/* INTERCESSÃO */}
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
                <Text style={[styles.prayerAuthor, { color: colors.textPrimary }]}>{pr.author}</Text>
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
    marginBottom: 22,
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
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  blockLabel: { fontFamily: FONTS.uiBold, fontSize: 10.5, letterSpacing: 1.2 },
  linkText: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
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
    paddingHorizontal: 18,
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
  prayerAuthor: { fontFamily: FONTS.uiSemi, fontSize: 13.5 },
  prayerText: { fontFamily: FONTS.uiRegular, fontSize: 13.5, lineHeight: 20, marginVertical: 7 },
  prayAction: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADII.pill,
    borderWidth: 1,
  },
  prayActionText: { fontFamily: FONTS.uiSemi, fontSize: 12 },
});
