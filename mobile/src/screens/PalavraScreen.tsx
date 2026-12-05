import React, { useState } from 'react';
import {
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
import { FONTS, RADII, SOFT_SHADOW } from '../theme/tokens';
import { useApp } from '../context/AppContext';
import {
  BIBLE_READING_PLANS,
  BibleReadingPlan,
  GUIDED_PLANS,
  GuidedPlan,
  TRILHAS,
  TrilhaItem,
} from '../data/ministryContent';
import {
  AnimatedProgressBar,
  AnimatedSegmentedControl,
  CelestialButton,
  FadeInView,
  HeavenlySkyBackdrop,
  LuminousBorderCard,
  SpringPressable,
} from '../components/SacredAtmosphere';

const FILTERS: { key: 'all' | 'eles' | 'elas' | 'casal' | 'biblia'; label: string }[] = [
  { key: 'all', label: 'Todas' },
  { key: 'eles', label: '👨 Eles' },
  { key: 'elas', label: '👩 Elas' },
  { key: 'casal', label: '💑 Casais' },
  { key: 'biblia', label: '📖 Bíblia' },
];

export const PalavraScreen: React.FC = () => {
  const { colors, isDark } = useTheme();
  const {
    channelEpisodes,
    planCheckins,
    togglePlanDay,
    openEpisode,
    setSosModalOpen,
  } = useApp();

  const [section, setSection] = useState<'biblia' | 'planos' | 'trilhas'>('biblia');
  const [filter, setFilter] = useState<'all' | 'eles' | 'elas' | 'casal' | 'biblia'>('all');
  const [selectedBiblePlan, setSelectedBiblePlan] = useState<BibleReadingPlan | null>(null);
  const [selectedTrilha, setSelectedTrilha] = useState<TrilhaItem | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<GuidedPlan | null>(null);

  const visibleTrilhas =
    filter === 'all' ? TRILHAS : TRILHAS.filter(t => t.category === filter);

  const visiblePlans =
    filter === 'all' || filter === 'biblia'
      ? GUIDED_PLANS
      : GUIDED_PLANS.filter(p => p.category === filter);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bgCanvas }]}>
      <HeavenlySkyBackdrop isDark={isDark} />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <FadeInView delay={0}>
          <Text style={[styles.kickerTop, { color: colors.brandPrimary }]}>
            ✦ PILAR 1 DA BASE
          </Text>
          <Text style={[styles.screenTitle, { color: colors.textPrimary }]}>
            📖 Leitura da Palavra
          </Text>
          <Text style={[styles.screenSub, { color: colors.textSecondary }]}>
            Capítulos bíblicos diários, planos de 14/21 dias e trilhas do canal.
          </Text>
        </FadeInView>

        <FadeInView delay={60}>
          <AnimatedSegmentedControl
            options={[
              { key: 'biblia', label: '📖 Bíblia' },
              { key: 'planos', label: '🗓️ 14/21d' },
              { key: 'trilhas', label: '📚 Trilhas' },
            ]}
            value={section}
            onChange={setSection}
            bgColor={colors.bgWarm}
            thumbColor={colors.bgSurface}
            activeTextColor={colors.brandPrimary}
            inactiveTextColor={colors.textSecondary}
            style={{ marginBottom: 16 }}
          />
        </FadeInView>

        {section !== 'biblia' && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterRow}
          >
            {FILTERS.map(f => {
              const active = filter === f.key;
              return (
                <SpringPressable
                  key={f.key}
                  onPress={() => setFilter(f.key)}
                  style={[
                    styles.filterChip,
                    { backgroundColor: active ? colors.brandPrimarySoft : colors.bgSurface },
                  ]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      { color: active ? colors.brandPrimary : colors.textSecondary },
                    ]}
                  >
                    {f.label}
                  </Text>
                </SpringPressable>
              );
            })}
          </ScrollView>
        )}

        {/* VISÃO 1: PLANOS DE LEITURA BÍBLICA DIÁRIA */}
        {section === 'biblia' &&
          BIBLE_READING_PLANS.map((bp, idx) => {
            const doneCount = (planCheckins[bp.id] || []).length;
            const pct = Math.round((doneCount / bp.chapters.length) * 100);
            return (
              <FadeInView key={bp.id} delay={80 + idx * 65}>
                <SpringPressable scaleTo={0.98} onPress={() => setSelectedBiblePlan(bp)}>
                  <LuminousBorderCard
                    isDark={isDark}
                    borderRadius={RADII.xl}
                    borderWidth={1.3}
                    speedMs={9000 + idx * 1200}
                    style={{ marginBottom: 14 }}
                  >
                    <View style={[styles.cardInner, { backgroundColor: colors.bgSurface }]}>
                      <Text style={[styles.badge, { color: colors.brandPrimary }]}>
                        {bp.badge}
                      </Text>
                      <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>
                        {bp.title}
                      </Text>
                      <Text numberOfLines={2} style={[styles.cardDesc, { color: colors.textSecondary }]}>
                        {bp.subtitle}
                      </Text>
                      <View style={styles.footRow}>
                        <AnimatedProgressBar
                          progress={pct}
                          trackColor={colors.bgWarm}
                          fillColor={colors.brandGold}
                          height={4}
                        />
                        <Text style={[styles.pctText, { color: colors.brandPrimary }]}>
                          {doneCount}/{bp.chapters.length} cap.
                        </Text>
                      </View>
                    </View>
                  </LuminousBorderCard>
                </SpringPressable>
              </FadeInView>
            );
          })}

        {/* VISÃO 2: PLANOS GUIADOS 14/21 DIAS */}
        {section === 'planos' &&
          visiblePlans.map((plan, idx) => {
            const completedDays = (planCheckins[plan.id] || []).length;
            const pct = Math.round((completedDays / plan.totalDays) * 100);
            return (
              <FadeInView key={plan.id} delay={80 + idx * 65}>
                <SpringPressable scaleTo={0.98} onPress={() => setSelectedPlan(plan)}>
                  <LuminousBorderCard
                    isDark={isDark}
                    borderRadius={RADII.xl}
                    borderWidth={1.3}
                    speedMs={9500}
                    style={{ marginBottom: 14 }}
                  >
                    <View style={[styles.cardInner, { backgroundColor: colors.bgSurface }]}>
                      <Text style={[styles.badge, { color: colors.brandPrimary }]}>
                        🗓️ {plan.badge}
                      </Text>
                      <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>
                        {plan.title}
                      </Text>
                      <Text numberOfLines={2} style={[styles.cardDesc, { color: colors.textSecondary }]}>
                        {plan.subtitle}
                      </Text>
                      <View style={styles.footRow}>
                        <AnimatedProgressBar
                          progress={pct}
                          trackColor={colors.bgWarm}
                          fillColor={colors.brandGold}
                          height={4}
                        />
                        <Text style={[styles.pctText, { color: colors.brandPrimary }]}>
                          {completedDays}/{plan.totalDays} dias
                        </Text>
                      </View>
                    </View>
                  </LuminousBorderCard>
                </SpringPressable>
              </FadeInView>
            );
          })}

        {/* VISÃO 3: TRILHAS TEMÁTICAS */}
        {section === 'trilhas' &&
          visibleTrilhas.map((t, idx) => (
            <FadeInView key={t.id} delay={80 + idx * 65}>
              <SpringPressable
                scaleTo={0.98}
                onPress={() => setSelectedTrilha(t)}
                style={[styles.cleanCard, { backgroundColor: colors.bgSurface }]}
              >
                <Text style={[styles.badge, { color: colors.brandPrimary }]}>✦ {t.badge}</Text>
                <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>{t.title}</Text>
                <Text numberOfLines={2} style={[styles.cardDesc, { color: colors.textSecondary }]}>
                  {t.description}
                </Text>
                <View style={styles.footRow}>
                  <AnimatedProgressBar
                    progress={t.progress}
                    trackColor={colors.bgWarm}
                    fillColor={colors.brandGold}
                    height={4}
                  />
                  <Text style={[styles.pctText, { color: colors.brandPrimary }]}>{t.progress}%</Text>
                </View>
              </SpringPressable>
            </FadeInView>
          ))}

        {/* Atalho discreto Oração SOS */}
        <FadeInView delay={250}>
          <SpringPressable
            onPress={() => setSosModalOpen(true)}
            style={[styles.sosRow, { backgroundColor: colors.bgSurface }]}
          >
            <View>
              <Text style={[styles.sosTitle, { color: colors.textPrimary }]}>
                🕊️ Oração SOS &amp; Secreto
              </Text>
              <Text style={[styles.sosSub, { color: colors.textMuted }]}>
                Apoio imediato em momentos de batalha espiritual
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.brandPrimary} />
          </SpringPressable>
        </FadeInView>
      </ScrollView>

      {/* Modal Leitura Bíblica Diária */}
      <Modal
        visible={!!selectedBiblePlan}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setSelectedBiblePlan(null)}
      >
        {selectedBiblePlan && (
          <SafeAreaView style={[styles.safe, { backgroundColor: colors.bgCanvas }]}>
            <View style={[styles.modalHead, { borderBottomColor: colors.borderSubtle }]}>
              <Pressable onPress={() => setSelectedBiblePlan(null)} style={styles.backBtn}>
                <Ionicons name="arrow-back" size={18} color={colors.textPrimary} />
                <Text style={[styles.backText, { color: colors.textPrimary }]}>Voltar</Text>
              </Pressable>
              <Text style={[styles.modalLabel, { color: colors.textMuted }]}>LEITURA BÍBLICA</Text>
              <View style={{ width: 60 }} />
            </View>
            <ScrollView contentContainerStyle={styles.scroll}>
              <Text style={[styles.badge, { color: colors.brandPrimary }]}>
                {selectedBiblePlan.badge}
              </Text>
              <Text style={[styles.screenTitle, { color: colors.textPrimary, marginBottom: 6 }]}>
                {selectedBiblePlan.title}
              </Text>
              <Text style={[styles.cardDesc, { color: colors.textSecondary, marginBottom: 18 }]}>
                Marque cada capítulo ao terminar sua leitura na Bíblia — isso ilumina automaticamente seu pilar 📖 Palavra na Home!
              </Text>

              {selectedBiblePlan.chapters.map(ch => {
                const done = (planCheckins[selectedBiblePlan.id] || []).includes(ch.day);
                return (
                  <SpringPressable
                    key={ch.day}
                    scaleTo={0.98}
                    onPress={() => togglePlanDay(selectedBiblePlan.id, ch.day)}
                    style={[
                      styles.stepCard,
                      {
                        backgroundColor: done ? colors.brandPrimarySoft : colors.bgSurface,
                      },
                    ]}
                  >
                    <View
                      style={[
                        styles.dayCheck,
                        { backgroundColor: done ? colors.brandPrimary : colors.bgWarm },
                      ]}
                    >
                      <Text
                        style={[
                          styles.dayCheckText,
                          { color: done ? colors.onBrandPrimary : colors.textSecondary },
                        ]}
                      >
                        {done ? '✓' : ch.day}
                      </Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.stepTitle, { color: colors.textPrimary }]}>
                        {ch.ref} · ARA
                      </Text>
                      <Text style={[styles.stepAction, { color: colors.textSecondary }]}>
                        {ch.focus}
                      </Text>
                    </View>
                  </SpringPressable>
                );
              })}
            </ScrollView>
          </SafeAreaView>
        )}
      </Modal>

      {/* Modal Detalhe da Trilha */}
      <Modal
        visible={!!selectedTrilha}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setSelectedTrilha(null)}
      >
        {selectedTrilha && (
          <SafeAreaView style={[styles.safe, { backgroundColor: colors.bgCanvas }]}>
            <View style={[styles.modalHead, { borderBottomColor: colors.borderSubtle }]}>
              <Pressable onPress={() => setSelectedTrilha(null)} style={styles.backBtn}>
                <Ionicons name="arrow-back" size={18} color={colors.textPrimary} />
                <Text style={[styles.backText, { color: colors.textPrimary }]}>Voltar</Text>
              </Pressable>
              <Text style={[styles.modalLabel, { color: colors.textMuted }]}>TRILHA</Text>
              <View style={{ width: 60 }} />
            </View>
            <ScrollView contentContainerStyle={styles.scroll}>
              <Text style={[styles.badge, { color: colors.brandPrimary }]}>
                ✦ {selectedTrilha.badge}
              </Text>
              <Text style={[styles.screenTitle, { color: colors.textPrimary, marginBottom: 8 }]}>
                {selectedTrilha.title}
              </Text>
              <Text style={[styles.cardDesc, { color: colors.textSecondary, marginBottom: 20 }]}>
                {selectedTrilha.description}
              </Text>

              {selectedTrilha.episodes.map((ep, idx) => (
                <SpringPressable
                  key={idx}
                  onPress={() => {
                    setSelectedTrilha(null);
                    openEpisode(channelEpisodes[idx % channelEpisodes.length]);
                  }}
                  style={[styles.epRow, { backgroundColor: colors.bgSurface }]}
                >
                  <Text style={[styles.epIdx, { color: colors.brandPrimary }]}>
                    {String(idx + 1).padStart(2, '0')}
                  </Text>
                  <Text style={[styles.epRowText, { color: colors.textPrimary }]}>{ep}</Text>
                  <Ionicons name="play-circle-outline" size={20} color={colors.brandPrimary} />
                </SpringPressable>
              ))}
            </ScrollView>
          </SafeAreaView>
        )}
      </Modal>

      {/* Modal Interativo do Plano de 14/21 Dias */}
      <Modal
        visible={!!selectedPlan}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setSelectedPlan(null)}
      >
        {selectedPlan && (
          <SafeAreaView style={[styles.safe, { backgroundColor: colors.bgCanvas }]}>
            <View style={[styles.modalHead, { borderBottomColor: colors.borderSubtle }]}>
              <Pressable onPress={() => setSelectedPlan(null)} style={styles.backBtn}>
                <Ionicons name="arrow-back" size={18} color={colors.textPrimary} />
                <Text style={[styles.backText, { color: colors.textPrimary }]}>Voltar</Text>
              </Pressable>
              <Text style={[styles.modalLabel, { color: colors.textMuted }]}>
                PLANO · {selectedPlan.totalDays} DIAS
              </Text>
              <View style={{ width: 60 }} />
            </View>
            <ScrollView contentContainerStyle={styles.scroll}>
              <Text style={[styles.badge, { color: colors.brandPrimary }]}>
                🗓️ {selectedPlan.badge}
              </Text>
              <Text style={[styles.screenTitle, { color: colors.textPrimary, marginBottom: 6 }]}>
                {selectedPlan.title}
              </Text>
              <Text style={[styles.cardDesc, { color: colors.textSecondary, marginBottom: 16 }]}>
                {selectedPlan.subtitle}
              </Text>

              <View style={[styles.footRow, { marginBottom: 20 }]}>
                <AnimatedProgressBar
                  progress={Math.round(
                    ((planCheckins[selectedPlan.id] || []).length / selectedPlan.totalDays) * 100
                  )}
                  trackColor={colors.bgWarm}
                  fillColor={colors.brandGold}
                  height={6}
                />
                <Text style={[styles.pctText, { color: colors.brandPrimary }]}>
                  {(planCheckins[selectedPlan.id] || []).length}/{selectedPlan.totalDays}
                </Text>
              </View>

              {selectedPlan.hasSosButton && (
                <View style={{ marginBottom: 16 }}>
                  <CelestialButton
                    label="🕊️ Preciso de força agora (Oração SOS)"
                    variant="pearl"
                    isDark={isDark}
                    onPress={() => {
                      setSelectedPlan(null);
                      setSosModalOpen(true);
                    }}
                  />
                </View>
              )}

              {selectedPlan.steps.map(step => {
                const done = (planCheckins[selectedPlan.id] || []).includes(step.day);
                return (
                  <SpringPressable
                    key={step.day}
                    scaleTo={0.98}
                    onPress={() => togglePlanDay(selectedPlan.id, step.day)}
                    style={[
                      styles.stepCard,
                      {
                        backgroundColor: done ? colors.brandPrimarySoft : colors.bgSurface,
                      },
                    ]}
                  >
                    <View
                      style={[
                        styles.dayCheck,
                        { backgroundColor: done ? colors.brandPrimary : colors.bgWarm },
                      ]}
                    >
                      <Text
                        style={[
                          styles.dayCheckText,
                          { color: done ? colors.onBrandPrimary : colors.textSecondary },
                        ]}
                      >
                        {done ? '✓' : step.day}
                      </Text>
                    </View>

                    <View style={{ flex: 1 }}>
                      <Text style={[styles.stepTitle, { color: colors.textPrimary }]}>
                        Dia {step.day} · {step.title}
                      </Text>
                      <Text style={[styles.stepVerse, { color: colors.brandPrimary }]}>
                        📖 {step.verseRef}
                      </Text>
                      <Text style={[styles.stepAction, { color: colors.textSecondary }]}>
                        {step.action}
                      </Text>
                    </View>
                  </SpringPressable>
                );
              })}
            </ScrollView>
          </SafeAreaView>
        )}
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingHorizontal: 22, paddingTop: 18, paddingBottom: 34 },
  kickerTop: { fontFamily: FONTS.uiBold, fontSize: 10, letterSpacing: 1.5, marginBottom: 3 },
  screenTitle: { fontFamily: FONTS.display, fontSize: 32, lineHeight: 36, marginBottom: 4 },
  screenSub: { fontFamily: FONTS.uiRegular, fontSize: 13.5, marginBottom: 18 },
  filterRow: { gap: 8, paddingBottom: 16 },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADII.pill,
    ...SOFT_SHADOW,
  },
  filterText: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
  cardInner: { padding: 20 },
  cleanCard: {
    padding: 20,
    borderRadius: RADII.xl,
    marginBottom: 14,
    ...SOFT_SHADOW,
  },
  badge: { fontFamily: FONTS.uiBold, fontSize: 10.5, letterSpacing: 0.7, marginBottom: 5 },
  cardTitle: { fontFamily: FONTS.display, fontSize: 23, lineHeight: 27, marginBottom: 6 },
  cardDesc: { fontFamily: FONTS.uiRegular, fontSize: 13, lineHeight: 19, marginBottom: 14 },
  footRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  pctText: { fontFamily: FONTS.uiSemi, fontSize: 11.5 },
  sosRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 18,
    borderRadius: RADII.xl,
    marginTop: 10,
    ...SOFT_SHADOW,
  },
  sosTitle: { fontFamily: FONTS.uiSemi, fontSize: 14 },
  sosSub: { fontFamily: FONTS.uiRegular, fontSize: 12, marginTop: 2 },
  modalHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  backText: { fontFamily: FONTS.uiMedium, fontSize: 13.5 },
  modalLabel: { fontFamily: FONTS.uiBold, fontSize: 10.5, letterSpacing: 1.5 },
  epRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: RADII.lg,
    marginBottom: 10,
    ...SOFT_SHADOW,
  },
  epIdx: { fontFamily: FONTS.display, fontSize: 19, width: 24 },
  epRowText: { fontFamily: FONTS.uiMedium, fontSize: 13.5, flex: 1, lineHeight: 19 },
  stepCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 13,
    padding: 16,
    borderRadius: RADII.lg,
    marginBottom: 10,
    ...SOFT_SHADOW,
  },
  dayCheck: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  dayCheckText: { fontFamily: FONTS.uiBold, fontSize: 12 },
  stepTitle: { fontFamily: FONTS.uiSemi, fontSize: 14, marginBottom: 2 },
  stepVerse: { fontFamily: FONTS.uiBold, fontSize: 11, marginBottom: 4 },
  stepAction: { fontFamily: FONTS.uiRegular, fontSize: 12.5, lineHeight: 18 },
});
