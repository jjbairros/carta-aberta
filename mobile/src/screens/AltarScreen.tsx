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
import { useTheme } from '../theme/ThemeContext';
import { FONTS, RADII } from '../theme/tokens';
import { useApp } from '../context/AppContext';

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

        {/* Sub-abas limpas */}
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

        {/* CASAL */}
        {subTab === 'casal' && (
          <View>
            <View style={styles.mesaSection}>
              <Text style={[styles.smallKicker, { color: colors.brandPrimary }]}>
                PERGUNTA DA MESA · HOJE ✨
              </Text>
              <Text style={[styles.mesaQuote, { color: colors.textPrimary }]}>
                “Em que área da nossa rotina posso te ouvir melhor esta semana?”
              </Text>
            </View>

            <View style={[styles.hairline, { backgroundColor: colors.borderSubtle }]} />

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
              <View style={[styles.composerBox, { borderColor: colors.borderSubtle }]}>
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
                style={[styles.letterRow, { borderBottomColor: colors.borderSubtle }]}
              >
                <Text style={[styles.letterTitle, { color: colors.brandPrimary }]}>{l.title}</Text>
                <Text style={[styles.letterBody, { color: colors.textPrimary }]}>{l.body}</Text>
                <Text style={[styles.metaMuted, { color: colors.textMuted }]}>
                  {l.from} · {l.date}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* QUARTA VIGÍLIA */}
        {subTab === 'vigilia' && (
          <View>
            <View style={styles.timerSurface}>
              <Text style={styles.timerKicker}>🕯️ QUARTA VIGÍLIA</Text>
              <View style={styles.timerRing}>
                <Text style={styles.timerDigits}>
                  {minsStr}:{secsStr}
                </Text>
                <Text style={styles.timerPhase}>{timerPhase}</Text>
              </View>

              <View style={styles.presetRow}>
                {[10, 20, 30, 60].map(m => (
                  <Pressable
                    key={m}
                    onPress={() => handleSelectPreset(m)}
                    style={[styles.presetBtn, presetMins === m && { borderColor: '#CFA562' }]}
                  >
                    <Text
                      style={[
                        styles.presetText,
                        { color: presetMins === m ? '#DFB97B' : 'rgba(243,238,230,0.65)' },
                      ]}
                    >
                      {m} min
                    </Text>
                  </Pressable>
                ))}
              </View>

              <View style={styles.timerActions}>
                <Pressable onPress={() => setRunning(prev => !prev)} style={styles.goldBtn}>
                  <Text style={styles.goldBtnText}>{running ? 'Pausar' : '▶ Iniciar'}</Text>
                </Pressable>
                <Pressable
                  onPress={() => handleSelectPreset(presetMins)}
                  style={styles.ghostLightBtn}
                >
                  <Text style={styles.ghostLightText}>Reiniciar</Text>
                </Pressable>
              </View>
            </View>

            <Text style={[styles.agendaNote, { color: colors.textSecondary }]}>
              📅 Quartas às 12h · Sextas às 03h (Quarta Vigília)
            </Text>
          </View>
        )}

        {/* INTERCESSÃO */}
        {subTab === 'mural' && (
          <View>
            <View style={[styles.composerBox, { borderColor: colors.borderSubtle }]}>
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
                style={[styles.prayerRow, { borderBottomColor: colors.borderSubtle }]}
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
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingHorizontal: 24, paddingTop: 18, paddingBottom: 38 },
  screenTitle: { fontFamily: FONTS.display, fontSize: 30, lineHeight: 34, marginBottom: 16 },
  tabsRow: { flexDirection: 'row', borderBottomWidth: 1, marginBottom: 22, gap: 22 },
  tabBtn: { paddingBottom: 11 },
  tabText: { fontFamily: FONTS.uiSemi, fontSize: 13.5 },
  mesaSection: { alignItems: 'center', paddingVertical: 6 },
  smallKicker: { fontFamily: FONTS.uiBold, fontSize: 10, letterSpacing: 1.2, marginBottom: 10 },
  mesaQuote: {
    fontFamily: FONTS.displayItalic,
    fontSize: 22,
    textAlign: 'center',
    lineHeight: 30,
  },
  hairline: { height: 1, marginVertical: 24 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  blockLabel: { fontFamily: FONTS.uiBold, fontSize: 10.5, letterSpacing: 1.2 },
  linkText: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
  composerBox: { paddingVertical: 14, borderBottomWidth: 1, marginBottom: 14 },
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
  letterRow: { paddingVertical: 16, borderBottomWidth: 1 },
  letterTitle: { fontFamily: FONTS.script, fontSize: 24, marginBottom: 4 },
  letterBody: { fontFamily: FONTS.displaySemi, fontSize: 18, lineHeight: 24, marginBottom: 8 },
  metaMuted: { fontFamily: FONTS.uiRegular, fontSize: 11.5 },
  timerSurface: {
    backgroundColor: '#13161B',
    borderRadius: RADII.xl,
    paddingVertical: 26,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 18,
  },
  timerKicker: { fontFamily: FONTS.uiBold, fontSize: 10.5, color: '#CFA562', letterSpacing: 1.4 },
  timerRing: {
    width: 156,
    height: 156,
    borderRadius: 78,
    borderWidth: 1.5,
    borderColor: 'rgba(207,165,98,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 18,
  },
  timerDigits: { fontFamily: FONTS.display, fontSize: 40, color: '#F3EEE6' },
  timerPhase: { fontFamily: FONTS.uiMedium, fontSize: 11.5, color: '#DFB97B', marginTop: 4 },
  presetRow: { flexDirection: 'row', gap: 8, marginBottom: 18 },
  presetBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADII.pill,
    borderWidth: 1,
    borderColor: 'rgba(243,238,230,0.16)',
  },
  presetText: { fontFamily: FONTS.uiMedium, fontSize: 12 },
  timerActions: { flexDirection: 'row', gap: 10 },
  goldBtn: {
    backgroundColor: '#CFA562',
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: RADII.pill,
  },
  goldBtnText: { fontFamily: FONTS.uiSemi, fontSize: 13, color: '#14110D' },
  ghostLightBtn: {
    borderWidth: 1,
    borderColor: 'rgba(243,238,230,0.22)',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: RADII.pill,
  },
  ghostLightText: { fontFamily: FONTS.uiMedium, fontSize: 13, color: '#F3EEE6' },
  agendaNote: { fontFamily: FONTS.uiRegular, fontSize: 12.5, textAlign: 'center' },
  prayerRow: { paddingVertical: 15, borderBottomWidth: 1 },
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
