import React from 'react';
import { Alert, Modal, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { FONTS, RADII } from '../theme/tokens';
import { useApp } from '../context/AppContext';

export const SosPrayerModal: React.FC = () => {
  const { colors } = useTheme();
  const { sosModalOpen, setSosModalOpen } = useApp();

  return (
    <Modal
      visible={sosModalOpen}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={() => setSosModalOpen(false)}
    >
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.bgCanvas }]}>
        <View style={[styles.header, { borderBottomColor: colors.borderSubtle }]}>
          <Pressable onPress={() => setSosModalOpen(false)} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={18} color={colors.textPrimary} />
            <Text style={[styles.backText, { color: colors.textPrimary }]}>Voltar</Text>
          </Pressable>
          <Text style={[styles.headerLabel, { color: colors.textMuted }]}>ORAÇÃO EM SECRETO</Text>
          <View style={{ width: 60 }} />
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          <Text style={[styles.kicker, { color: colors.brandPrimary }]}>RESPIRE · VOCÊ NÃO ESTÁ SÓ</Text>
          <Text style={[styles.title, { color: colors.textPrimary }]}>Filho, Não Escravo.</Text>
          <View style={[styles.goldRule, { backgroundColor: colors.brandGold }]} />

          <Text style={[styles.verse, { color: colors.textPrimary }]}>
            “Não vos sobreveio tentação que não fosse humana; mas Deus é fiel e não permitirá que
            sejais tentados além das vossas forças; pelo contrário, juntamente com a tentação, vos
            proverá livramento.”
          </Text>
          <Text style={[styles.verseRef, { color: colors.brandPrimary }]}>
            1 CORÍNTIOS 10:13 · ARA
          </Text>

          <View style={[styles.stepRow, { borderTopColor: colors.borderSubtle }]}>
            <Text style={[styles.stepTitle, { color: colors.textPrimary }]}>
              1. Afaste-se da tela por 3 minutos
            </Text>
            <Text style={[styles.stepBody, { color: colors.textSecondary }]}>
              Levante-se, beba água e mude de ambiente agora. A tentação perde força quando sai do
              isolamento.
            </Text>
          </View>

          <View style={[styles.stepRow, { borderTopColor: colors.borderSubtle }]}>
            <Text style={[styles.stepTitle, { color: colors.textPrimary }]}>
              2. Oração curta de entrega
            </Text>
            <Text style={[styles.stepBody, { color: colors.textSecondary }]}>
              “Senhor Jesus, entrego minha mente e minha vontade agora. Eu sou filho amado, não
              escravo do impulso. Dá-me clareza e saída hoje, em nome de Jesus. Amém.”
            </Text>
          </View>

          <Pressable
            onPress={() => {
              setSosModalOpen(false);
              Alert.alert('Vitória em secreto', 'Permaneça firme. A graça se renova hoje.');
            }}
            style={[styles.primaryCta, { backgroundColor: colors.textPrimary }]}
          >
            <Text style={[styles.primaryCtaText, { color: colors.bgCanvas }]}>
              Orei e estou firme agora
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
  content: { paddingHorizontal: 26, paddingTop: 26, paddingBottom: 46 },
  kicker: { fontFamily: FONTS.uiBold, fontSize: 10, letterSpacing: 1.5, marginBottom: 6 },
  title: { fontFamily: FONTS.display, fontSize: 34, lineHeight: 38 },
  goldRule: { width: 34, height: 1.5, marginVertical: 18, opacity: 0.75 },
  verse: { fontFamily: FONTS.displayItalic, fontSize: 20.5, lineHeight: 30 },
  verseRef: { fontFamily: FONTS.uiBold, fontSize: 10.5, letterSpacing: 1.2, marginTop: 8, marginBottom: 24 },
  stepRow: { paddingVertical: 16, borderTopWidth: 1 },
  stepTitle: { fontFamily: FONTS.uiSemi, fontSize: 14, marginBottom: 5 },
  stepBody: { fontFamily: FONTS.uiRegular, fontSize: 13.5, lineHeight: 21 },
  primaryCta: {
    marginTop: 18,
    paddingVertical: 14,
    borderRadius: RADII.pill,
    alignItems: 'center',
  },
  primaryCtaText: { fontFamily: FONTS.uiSemi, fontSize: 14 },
});
