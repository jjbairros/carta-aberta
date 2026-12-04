import React, { useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../theme/ThemeContext';
import { FONTS, RADII } from '../theme/tokens';
import { useApp } from '../context/AppContext';
import { FadeInView, FloatingLightParticles, SacredHalo } from './SacredAtmosphere';

export const CommunityBoxModal: React.FC = () => {
  const { colors } = useTheme();
  const {
    communityModalTab,
    setCommunityModalTab,
    testimonies,
    questions,
    addTestimony,
    toggleTestimonyAmen,
    addQuestion,
    openVerseCard,
  } = useApp();

  const [testimonyText, setTestimonyText] = useState('');
  const [testimonyAnon, setTestimonyAnon] = useState(false);

  const [qCategory, setQCategory] = useState<'eles' | 'elas' | 'casal'>('casal');
  const [qText, setQText] = useState('');
  const [qAnon, setQAnon] = useState(false);

  if (!communityModalTab) return null;

  const handleSendTestimony = async () => {
    if (testimonyText.trim().length < 6) {
      Alert.alert('Conte seu testemunho', 'Escreva um pouco mais sobre o que Deus fez.');
      return;
    }
    await addTestimony(testimonyText, testimonyAnon);
    setTestimonyText('');
    Alert.alert('Glória a Deus! ✨', 'Seu testemunho foi publicado no mural “O que Deus fez”.');
  };

  const handleSendQuestion = async () => {
    if (qText.trim().length < 6) {
      Alert.alert('Escreva sua pergunta', 'Envie sua dúvida ou tema para o Rai e a Lu.');
      return;
    }
    await addQuestion(qCategory, qText, qAnon);
    setQText('');
    Alert.alert('Pergunta enviada 💬', 'O Rai e a Lu já receberam sua pergunta no painel!');
  };

  const catLabels: Record<'eles' | 'elas' | 'casal', string> = {
    eles: '👨 Eles (Rai)',
    elas: '👩 Elas (Lu)',
    casal: '💑 Casal',
  };

  const statusLabels: Record<'open' | 'selected' | 'answered', string> = {
    open: 'Recebida',
    selected: '🎙️ Escolhida p/ o Cast',
    answered: '✓ Respondida',
  };

  return (
    <Modal
      visible={!!communityModalTab}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={() => setCommunityModalTab(null)}
    >
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.bgCanvas }]}>
        <View style={[styles.header, { borderBottomColor: colors.borderSubtle }]}>
          <Pressable onPress={() => setCommunityModalTab(null)} style={styles.backBtn}>
            <Ionicons name="close" size={20} color={colors.textPrimary} />
            <Text style={[styles.backText, { color: colors.textPrimary }]}>Fechar</Text>
          </Pressable>
          <Text style={[styles.headerLabel, { color: colors.textMuted }]}>COMUNIDADE</Text>
          <View style={{ width: 64 }} />
        </View>

        {/* Sub-abas limpas */}
        <View style={[styles.tabsRow, { borderBottomColor: colors.borderSubtle }]}>
          <Pressable
            onPress={() => setCommunityModalTab('testimonies')}
            style={[
              styles.tabItem,
              communityModalTab === 'testimonies' && {
                borderBottomColor: colors.brandPrimary,
                borderBottomWidth: 2,
              },
            ]}
          >
            <Text
              style={[
                styles.tabText,
                {
                  color:
                    communityModalTab === 'testimonies' ? colors.textPrimary : colors.textMuted,
                },
              ]}
            >
              ✨ O que Deus fez
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setCommunityModalTab('questions')}
            style={[
              styles.tabItem,
              communityModalTab === 'questions' && {
                borderBottomColor: colors.brandPrimary,
                borderBottomWidth: 2,
              },
            ]}
          >
            <Text
              style={[
                styles.tabText,
                {
                  color:
                    communityModalTab === 'questions' ? colors.textPrimary : colors.textMuted,
                },
              ]}
            >
              💬 Caixinha Rai &amp; Lu
            </Text>
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {communityModalTab === 'testimonies' && (
            <FadeInView>
              <LinearGradient
                colors={['#151A22', '#261E16', '#362717']}
                style={styles.heroBanner}
              >
                <SacredHalo size={150} color="#E5C07B" style={{ top: -45 }} />
                <FloatingLightParticles color="#F2D79B" />
                <Text style={styles.heroKicker}>✨ MURAL DE TESTEMUNHOS</Text>
                <Text style={styles.heroTitle}>O que Deus fez através desta Palavra</Text>
              </LinearGradient>

              <View
                style={[
                  styles.composerCard,
                  { backgroundColor: colors.bgSurface, borderColor: 'rgba(207,165,98,0.32)' },
                ]}
              >
                <TextInput
                  value={testimonyText}
                  onChangeText={setTestimonyText}
                  placeholder="Conte uma vitória, restauração ou resposta de oração..."
                  placeholderTextColor={colors.textMuted}
                  multiline
                  style={[
                    styles.input,
                    { backgroundColor: colors.bgWarm, color: colors.textPrimary },
                  ]}
                />
                <View style={styles.rowBetween}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <Switch value={testimonyAnon} onValueChange={setTestimonyAnon} />
                    <Text style={[styles.metaMuted, { color: colors.textSecondary }]}>Anônimo</Text>
                  </View>
                  <Pressable
                    onPress={handleSendTestimony}
                    style={[styles.primaryBtn, { backgroundColor: colors.textPrimary }]}
                  >
                    <Text style={[styles.primaryBtnText, { color: colors.bgCanvas }]}>
                      Publicar ✨
                    </Text>
                  </Pressable>
                </View>
              </View>

              {testimonies.map(t => (
                <View
                  key={t.id}
                  style={[
                    styles.itemCard,
                    { backgroundColor: colors.bgSurface, borderColor: 'rgba(207,165,98,0.28)' },
                  ]}
                >
                  <View style={styles.rowBetween}>
                    <Text style={[styles.authorText, { color: colors.textPrimary }]}>
                      {t.author}
                    </Text>
                    <Text style={[styles.metaMuted, { color: colors.textMuted }]}>
                      {t.createdAtLabel}
                    </Text>
                  </View>
                  {t.featuredByHosts && (
                    <Text style={[styles.hostBadge, { color: colors.brandPrimary }]}>
                      ♥ Destaque do Rai &amp; da Lu
                    </Text>
                  )}
                  <Text style={[styles.itemBody, { color: colors.textSecondary }]}>{t.text}</Text>

                  <View style={[styles.rowBetween, { marginTop: 6 }]}>
                    <Pressable
                      onPress={() => toggleTestimonyAmen(t.id)}
                      style={[
                        styles.actionChip,
                        {
                          borderColor: t.amened ? colors.brandPrimary : colors.borderStrong,
                          backgroundColor: t.amened ? colors.brandPrimarySoft : 'transparent',
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.actionChipText,
                          { color: t.amened ? colors.brandPrimary : colors.textSecondary },
                        ]}
                      >
                        🙏 Amém! · {t.amens}
                      </Text>
                    </Pressable>

                    <Pressable
                      onPress={() => {
                        setCommunityModalTab(null);
                        openVerseCard({
                          quote: `“${t.text}”`,
                          refLabel: `Testemunho · ${t.author}`,
                        });
                      }}
                    >
                      <Text style={[styles.linkSmall, { color: colors.brandPrimary }]}>
                        ✨ Gerar Cartão
                      </Text>
                    </Pressable>
                  </View>
                </View>
              ))}
            </FadeInView>
          )}

          {communityModalTab === 'questions' && (
            <FadeInView>
              <LinearGradient
                colors={['#151A22', '#22211A', '#342617']}
                style={styles.heroBanner}
              >
                <SacredHalo size={150} color="#E5C07B" style={{ top: -45 }} />
                <Text style={styles.heroKicker}>💬 CAIXINHA DE PERGUNTAS</Text>
                <Text style={styles.heroTitle}>Envie sua dúvida ou tema para o Rai &amp; Lu</Text>
              </LinearGradient>

              <View
                style={[
                  styles.composerCard,
                  { backgroundColor: colors.bgSurface, borderColor: 'rgba(207,165,98,0.32)' },
                ]}
              >
                <View style={styles.catRow}>
                  {(['eles', 'elas', 'casal'] as const).map(c => {
                    const active = qCategory === c;
                    return (
                      <Pressable
                        key={c}
                        onPress={() => setQCategory(c)}
                        style={[
                          styles.catPill,
                          {
                            borderColor: active ? colors.brandPrimary : colors.borderStrong,
                            backgroundColor: active ? colors.brandPrimarySoft : 'transparent',
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.catText,
                            { color: active ? colors.brandPrimary : colors.textSecondary },
                          ]}
                        >
                          {catLabels[c]}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>

                <TextInput
                  value={qText}
                  onChangeText={setQText}
                  placeholder="Qual tema ou pergunta você gostaria que o Rai e a Lu respondessem no Cast?"
                  placeholderTextColor={colors.textMuted}
                  multiline
                  style={[
                    styles.input,
                    { backgroundColor: colors.bgWarm, color: colors.textPrimary },
                  ]}
                />

                <View style={styles.rowBetween}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <Switch value={qAnon} onValueChange={setQAnon} />
                    <Text style={[styles.metaMuted, { color: colors.textSecondary }]}>Anônimo</Text>
                  </View>
                  <Pressable
                    onPress={handleSendQuestion}
                    style={[styles.primaryBtn, { backgroundColor: colors.textPrimary }]}
                  >
                    <Text style={[styles.primaryBtnText, { color: colors.bgCanvas }]}>
                      Enviar 💬
                    </Text>
                  </Pressable>
                </View>
              </View>

              {questions.map(q => (
                <View
                  key={q.id}
                  style={[
                    styles.itemCard,
                    { backgroundColor: colors.bgSurface, borderColor: 'rgba(207,165,98,0.25)' },
                  ]}
                >
                  <View style={styles.rowBetween}>
                    <Text style={[styles.catBadge, { color: colors.brandPrimary }]}>
                      {catLabels[q.category]}
                    </Text>
                    <Text style={[styles.statusBadge, { color: colors.textMuted }]}>
                      {statusLabels[q.status]}
                    </Text>
                  </View>
                  <Text style={[styles.itemBody, { color: colors.textPrimary }]}>{q.text}</Text>
                  <Text style={[styles.metaMuted, { color: colors.textMuted }]}>
                    Por {q.author} · {q.createdAtLabel}
                  </Text>
                </View>
              ))}
            </FadeInView>
          )}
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
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  backText: { fontFamily: FONTS.uiMedium, fontSize: 13.5 },
  headerLabel: { fontFamily: FONTS.uiBold, fontSize: 10.5, letterSpacing: 1.5 },
  tabsRow: { flexDirection: 'row', paddingHorizontal: 20, borderBottomWidth: 1, gap: 22 },
  tabItem: { paddingVertical: 12 },
  tabText: { fontFamily: FONTS.uiSemi, fontSize: 13.5 },
  content: { paddingHorizontal: 20, paddingTop: 18, paddingBottom: 42 },
  heroBanner: {
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(229,192,123,0.35)',
    marginBottom: 16,
  },
  heroKicker: { fontFamily: FONTS.uiBold, fontSize: 10, letterSpacing: 1.4, color: '#E5C07B' },
  heroTitle: {
    fontFamily: FONTS.display,
    fontSize: 23,
    color: '#FAF4EB',
    textAlign: 'center',
    marginTop: 4,
  },
  composerCard: { borderRadius: 18, borderWidth: 1, padding: 14, marginBottom: 16 },
  catRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10 },
  catPill: { paddingHorizontal: 11, paddingVertical: 6, borderRadius: RADII.pill, borderWidth: 1 },
  catText: { fontFamily: FONTS.uiSemi, fontSize: 11.5 },
  input: {
    borderRadius: RADII.md,
    padding: 12,
    minHeight: 68,
    textAlignVertical: 'top',
    fontFamily: FONTS.uiRegular,
    fontSize: 13.5,
    marginBottom: 10,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  primaryBtn: { paddingHorizontal: 18, paddingVertical: 10, borderRadius: RADII.pill },
  primaryBtnText: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
  itemCard: { borderRadius: 16, borderWidth: 1, padding: 15, marginBottom: 12 },
  authorText: { fontFamily: FONTS.uiSemi, fontSize: 13.5 },
  hostBadge: { fontFamily: FONTS.uiSemi, fontSize: 11.5, marginTop: 4 },
  itemBody: { fontFamily: FONTS.uiRegular, fontSize: 13.5, lineHeight: 20, marginVertical: 8 },
  metaMuted: { fontFamily: FONTS.uiRegular, fontSize: 11.5 },
  actionChip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: RADII.pill, borderWidth: 1 },
  actionChipText: { fontFamily: FONTS.uiSemi, fontSize: 12 },
  linkSmall: { fontFamily: FONTS.uiSemi, fontSize: 12 },
  catBadge: { fontFamily: FONTS.uiBold, fontSize: 11 },
  statusBadge: { fontFamily: FONTS.uiSemi, fontSize: 11 },
});
