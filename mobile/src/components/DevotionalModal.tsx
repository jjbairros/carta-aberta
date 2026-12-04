import React from 'react';
import {
  Alert,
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
import { DEVOTIONALS_BY_PERSONA } from '../data/ministryContent';

export const DevotionalModal: React.FC = () => {
  const { colors, fontScale, cycleFontScale } = useTheme();
  const {
    persona,
    devotionalModalOpen,
    setDevotionalModalOpen,
    highlightedVerses,
    toggleHighlightVerse,
    openVerseCard,
    markCoupleDevotionalDone,
    addJournalNote,
  } = useApp();
  const dev = DEVOTIONALS_BY_PERSONA[persona];

  const isHighlighted = highlightedVerses.some(
    v => v.ref === dev.verseRef && v.text === dev.verse
  );

  const handleToggleHighlight = () => {
    const added = toggleHighlightVerse(dev.verseRef, dev.verse);
    if (added) {
      Alert.alert('Grifado em amarelo 💛', 'Versículo guardado na sua Minha Carta!');
    }
  };

  const handleSaveToCarta = () => {
    addJournalNote(
      'Reflexão',
      `Momento Diário · ${dev.title}`,
      `${dev.verse} (${dev.verseRef}) — Pergunta: ${dev.tableQuestion}`
    );
    setDevotionalModalOpen(false);
    Alert.alert('Guardado na Minha Carta', 'Sua reflexão foi salva no caderno espiritual.');
  };

  return (
    <Modal
      visible={devotionalModalOpen}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={() => setDevotionalModalOpen(false)}
    >
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.bgCanvas }]}>
        <View style={[styles.header, { borderBottomColor: colors.borderSubtle }]}>
          <Pressable onPress={() => setDevotionalModalOpen(false)} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={18} color={colors.textPrimary} />
            <Text style={[styles.backText, { color: colors.textPrimary }]}>Voltar</Text>
          </Pressable>
          <Text style={[styles.headerLabel, { color: colors.textMuted }]}>PALAVRA DE HOJE</Text>
          <Pressable onPress={cycleFontScale} style={styles.aaBtn}>
            <Text style={[styles.aaText, { color: colors.brandPrimary }]}>Aa</Text>
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={[styles.kicker, { color: colors.brandPrimary }]}>
            {dev.chipLabel.toUpperCase()}
          </Text>
          <Text style={[styles.title, { color: colors.textPrimary, fontSize: 31 * fontScale }]}>
            {dev.title}
          </Text>
          <Text style={[styles.meta, { color: colors.textSecondary }]}>
            {dev.hostLabel} · {dev.meta}
          </Text>

          <View style={[styles.goldRule, { backgroundColor: colors.brandGold }]} />

          {/* Versículo com Marca-Texto Amarelo interativo + Gerador de Cartão */}
          <View style={styles.verseWrap}>
            <Pressable onPress={handleToggleHighlight}>
              <Text
                style={[
                  styles.verseText,
                  {
                    color: colors.textPrimary,
                    backgroundColor: isHighlighted
                      ? 'rgba(246, 212, 85, 0.52)'
                      : colors.bibleHighlight,
                    fontSize: 21 * fontScale,
                  },
                ]}
              >
                {dev.verse}
              </Text>
            </Pressable>
            <View style={styles.verseActionsRow}>
              <Text style={[styles.verseRef, { color: colors.brandPrimary }]}>{dev.verseRef}</Text>
              <View style={{ flexDirection: 'row', gap: 12 }}>
                <Pressable onPress={handleToggleHighlight}>
                  <Text style={[styles.inlineAction, { color: colors.brandPrimary }]}>
                    {isHighlighted ? '💛 Grifado' : '🖍️ Grifar'}
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => {
                    setDevotionalModalOpen(false);
                    openVerseCard({ quote: dev.verse, refLabel: dev.verseRef });
                  }}
                >
                  <Text style={[styles.inlineAction, { color: colors.brandPrimary }]}>
                    ✨ Criar Cartão
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>

          {/* Oração de abertura discreta */}
          <View style={[styles.prayerBox, { borderLeftColor: colors.borderStrong }]}>
            <Text style={[styles.prayerKicker, { color: colors.textMuted }]}>
              ORAÇÃO DE ABERTURA
            </Text>
            <Text style={[styles.prayerBody, { color: colors.textSecondary }]}>
              {dev.openingPrayer}
            </Text>
          </View>

          {dev.paragraphs.map((p, idx) => (
            <Text
              key={idx}
              style={[styles.body, { color: colors.textPrimary, fontSize: 15.5 * fontScale }]}
            >
              {p}
            </Text>
          ))}

          <View style={[styles.hairline, { backgroundColor: colors.borderSubtle }]} />

          <View style={styles.questionWrap}>
            <Text style={[styles.questionKicker, { color: colors.brandPrimary }]}>
              PERGUNTA DA MESA
            </Text>
            <Text style={[styles.questionText, { color: colors.textPrimary }]}>
              {dev.tableQuestion}
            </Text>
          </View>

          <Pressable
            onPress={() => {
              markCoupleDevotionalDone();
              setDevotionalModalOpen(false);
              Alert.alert('Momento concluído ✨', 'Que esta Palavra frutifique no seu lar hoje.');
            }}
            style={[styles.primaryCta, { backgroundColor: colors.textPrimary }]}
          >
            <Text style={[styles.primaryCtaText, { color: colors.bgCanvas }]}>
              Concluir leitura e orar 🙏
            </Text>
          </Pressable>

          <Pressable
            onPress={handleSaveToCarta}
            style={[styles.secondaryCta, { borderColor: colors.borderStrong }]}
          >
            <Text style={[styles.secondaryCtaText, { color: colors.textPrimary }]}>
              Guardar na Minha Carta ✒️
            </Text>
          </Pressable>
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
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  backText: { fontFamily: FONTS.uiMedium, fontSize: 13.5 },
  headerLabel: { fontFamily: FONTS.uiBold, fontSize: 10.5, letterSpacing: 1.5 },
  aaBtn: { paddingHorizontal: 8, paddingVertical: 4 },
  aaText: { fontFamily: FONTS.display, fontSize: 19 },
  content: { paddingHorizontal: 26, paddingTop: 22, paddingBottom: 48 },
  kicker: { fontFamily: FONTS.uiBold, fontSize: 10, letterSpacing: 1.5, marginBottom: 6 },
  title: { fontFamily: FONTS.display, lineHeight: 36, marginBottom: 6 },
  meta: { fontFamily: FONTS.uiRegular, fontSize: 12.5 },
  goldRule: { width: 32, height: 1.5, marginVertical: 18, opacity: 0.75 },
  verseWrap: { marginBottom: 20 },
  verseText: { fontFamily: FONTS.displayItalic, lineHeight: 31 },
  verseActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    flexWrap: 'wrap',
    gap: 8,
  },
  verseRef: { fontFamily: FONTS.uiBold, fontSize: 11, letterSpacing: 0.8 },
  inlineAction: { fontFamily: FONTS.uiSemi, fontSize: 12 },
  prayerBox: { paddingLeft: 14, borderLeftWidth: 2, marginBottom: 20 },
  prayerKicker: { fontFamily: FONTS.uiBold, fontSize: 9.5, letterSpacing: 1.2, marginBottom: 4 },
  prayerBody: { fontFamily: FONTS.uiRegular, fontSize: 13, lineHeight: 20 },
  body: { fontFamily: FONTS.uiRegular, lineHeight: 26, marginBottom: 15 },
  hairline: { height: 1, marginVertical: 20 },
  questionWrap: { alignItems: 'center', marginBottom: 24 },
  questionKicker: { fontFamily: FONTS.uiBold, fontSize: 10, letterSpacing: 1.4, marginBottom: 8 },
  questionText: { fontFamily: FONTS.displayItalic, fontSize: 21, textAlign: 'center', lineHeight: 28 },
  primaryCta: {
    paddingVertical: 14,
    borderRadius: RADII.pill,
    alignItems: 'center',
  },
  primaryCtaText: { fontFamily: FONTS.uiSemi, fontSize: 14 },
  secondaryCta: {
    marginTop: 10,
    paddingVertical: 13,
    borderRadius: RADII.pill,
    borderWidth: 1,
    alignItems: 'center',
  },
  secondaryCtaText: { fontFamily: FONTS.uiMedium, fontSize: 13.5 },
});
