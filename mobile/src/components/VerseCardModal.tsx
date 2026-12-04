import React, { useState } from 'react';
import {
  Alert,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../theme/ThemeContext';
import { FONTS, RADII } from '../theme/tokens';
import { useApp } from '../context/AppContext';
import { FloatingLightParticles, SacredDivider, SacredHalo } from './SacredAtmosphere';

type CardStyleKey = 'noite' | 'pergaminho' | 'altar';
type CardFormatKey = 'stories' | 'quadrado';

const CARD_STYLES: Record<
  CardStyleKey,
  {
    label: string;
    colors: [string, string, string];
    text: string;
    accent: string;
    muted: string;
    halo: string;
  }
> = {
  noite: {
    label: '🌙 Vigília',
    colors: ['#10141D', '#211B15', '#342516'],
    text: '#FAF4EB',
    accent: '#E5C07B',
    muted: 'rgba(245,239,230,0.75)',
    halo: '#E5C07B',
  },
  pergaminho: {
    label: '☀️ Pergaminho',
    colors: ['#FBF8F3', '#F4EBDC', '#EADBC2'],
    text: '#1E1814',
    accent: '#966D36',
    muted: '#665A50',
    halo: '#CFA562',
  },
  altar: {
    label: '🕯️ Altar',
    colors: ['#241714', '#3B2318', '#56371F'],
    text: '#FFF8EF',
    accent: '#F1D08D',
    muted: 'rgba(255,248,239,0.78)',
    halo: '#F1D08D',
  },
};

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    const test = current ? `${current} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = w;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export const VerseCardModal: React.FC = () => {
  const { colors } = useTheme();
  const { verseCardData, closeVerseCard } = useApp();
  const [styleKey, setStyleKey] = useState<CardStyleKey>('noite');
  const [formatKey, setFormatKey] = useState<CardFormatKey>('stories');
  const [feedback, setFeedback] = useState('');

  if (!verseCardData) return null;

  const theme = CARD_STYLES[styleKey];

  const handleDownloadPngWeb = () => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') return;
    const width = 1080;
    const height = formatKey === 'stories' ? 1920 : 1080;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Fundo degradê sagrado
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, theme.colors[0]);
    grad.addColorStop(0.55, theme.colors[1]);
    grad.addColorStop(1, theme.colors[2]);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Halo dourado suave no centro-topo
    const rad = ctx.createRadialGradient(width / 2, height * 0.36, 40, width / 2, height * 0.36, 520);
    rad.addColorStop(0, styleKey === 'pergaminho' ? 'rgba(207,165,98,0.22)' : 'rgba(229,192,123,0.20)');
    rad.addColorStop(1, 'rgba(229,192,123,0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, width, height);

    // Moldura fina dourada
    ctx.strokeStyle = styleKey === 'pergaminho' ? 'rgba(150,109,54,0.35)' : 'rgba(229,192,123,0.38)';
    ctx.lineWidth = 3;
    ctx.strokeRect(56, 56, width - 112, height - 112);

    // Cabeçalho
    ctx.textAlign = 'center';
    ctx.fillStyle = theme.accent;
    ctx.font = '600 30px Georgia, serif';
    ctx.fillText('✦   C A R T A   A B E R T A   ✦', width / 2, formatKey === 'stories' ? 250 : 155);

    // Linha dourada
    ctx.beginPath();
    ctx.moveTo(width / 2 - 90, formatKey === 'stories' ? 295 : 192);
    ctx.lineTo(width / 2 + 90, formatKey === 'stories' ? 295 : 192);
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Versículo / Frase
    const fontSize = formatKey === 'stories' ? 62 : 52;
    ctx.font = `italic 600 ${fontSize}px Georgia, serif`;
    ctx.fillStyle = theme.text;
    const lines = wrapCanvasText(ctx, verseCardData.quote, width - 220);
    const lineHeight = fontSize * 1.4;
    const blockHeight = lines.length * lineHeight;
    let startY = height * 0.48 - blockHeight / 2;
    lines.forEach(line => {
      ctx.fillText(line, width / 2, startY);
      startY += lineHeight;
    });

    // Referência
    ctx.font = '700 34px sans-serif';
    ctx.fillStyle = theme.accent;
    ctx.fillText(verseCardData.refLabel.toUpperCase(), width / 2, startY + 56);

    // Rodapé assinatura
    ctx.font = 'italic 44px Georgia, serif';
    ctx.fillStyle = theme.accent;
    ctx.fillText('Deus nosso centro ♥', width / 2, height - (formatKey === 'stories' ? 210 : 145));
    ctx.font = '500 28px sans-serif';
    ctx.fillStyle = theme.muted;
    ctx.fillText('@cartaabertacast_  ·  YouTube @cartabertacast', width / 2, height - (formatKey === 'stories' ? 145 : 95));

    const dataUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `carta-aberta-cartao-${formatKey}.png`;
    a.click();
    setFeedback('Cartão PNG baixado! Pronto para postar no Status ou Stories ✨');
  };

  const handleShareText = async () => {
    const message = `${verseCardData.quote}\n— ${verseCardData.refLabel}\n\nDeus nosso centro ♥ · Carta Aberta (@cartaabertacast_)`;
    try {
      await Share.share({ message });
    } catch {
      if (Platform.OS === 'web' && typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(message).catch(() => {});
        setFeedback('Texto copiado para colar no WhatsApp! ✨');
      } else {
        Alert.alert('Compartilhar', message);
      }
    }
  };

  return (
    <Modal
      visible={!!verseCardData}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={closeVerseCard}
    >
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.bgCanvas }]}>
        <View style={[styles.header, { borderBottomColor: colors.borderSubtle }]}>
          <Pressable onPress={closeVerseCard} style={styles.backBtn}>
            <Ionicons name="close" size={20} color={colors.textPrimary} />
            <Text style={[styles.backText, { color: colors.textPrimary }]}>Fechar</Text>
          </Pressable>
          <Text style={[styles.headerLabel, { color: colors.textMuted }]}>CARTÃO PARA STATUS</Text>
          <View style={{ width: 64 }} />
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {/* Seletor de Estilo & Formato */}
          <View style={styles.pillRow}>
            {(Object.keys(CARD_STYLES) as CardStyleKey[]).map(key => {
              const active = styleKey === key;
              return (
                <Pressable
                  key={key}
                  onPress={() => {
                    setStyleKey(key);
                    setFeedback('');
                  }}
                  style={[
                    styles.choicePill,
                    {
                      borderColor: active ? colors.brandPrimary : colors.borderStrong,
                      backgroundColor: active ? colors.brandPrimarySoft : 'transparent',
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.choiceText,
                      { color: active ? colors.brandPrimary : colors.textSecondary },
                    ]}
                  >
                    {CARD_STYLES[key].label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={[styles.pillRow, { marginBottom: 18 }]}>
            {(
              [
                { key: 'stories', label: '📱 Stories / Status (9:16)' },
                { key: 'quadrado', label: '🖼️ Quadrado (1:1)' },
              ] as { key: CardFormatKey; label: string }[]
            ).map(f => {
              const active = formatKey === f.key;
              return (
                <Pressable
                  key={f.key}
                  onPress={() => {
                    setFormatKey(f.key);
                    setFeedback('');
                  }}
                  style={[
                    styles.choicePill,
                    {
                      borderColor: active ? colors.brandPrimary : colors.borderStrong,
                      backgroundColor: active ? colors.brandPrimarySoft : 'transparent',
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.choiceText,
                      { color: active ? colors.brandPrimary : colors.textSecondary },
                    ]}
                  >
                    {f.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Prévia Viva do Cartão */}
          <LinearGradient
            colors={theme.colors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[
              styles.cardPreview,
              {
                minHeight: formatKey === 'stories' ? 410 : 300,
                borderColor: styleKey === 'pergaminho' ? 'rgba(150,109,54,0.32)' : 'rgba(229,192,123,0.38)',
              },
            ]}
          >
            <SacredHalo size={210} color={theme.halo} style={{ top: -40, alignSelf: 'center' }} />
            {styleKey !== 'pergaminho' && <FloatingLightParticles color={theme.accent} />}

            <Text style={[styles.cardTopTag, { color: theme.accent }]}>
              ✦ CARTA ABERTA ✦
            </Text>

            <View style={{ flex: 1, justifyContent: 'center', paddingVertical: 18 }}>
              <Text style={[styles.cardQuote, { color: theme.text }]}>{verseCardData.quote}</Text>
              <SacredDivider color={theme.accent} marginVertical={14} />
              <Text style={[styles.cardRef, { color: theme.accent }]}>{verseCardData.refLabel}</Text>
            </View>

            <View style={{ alignItems: 'center' }}>
              <Text style={[styles.cardScript, { color: theme.accent }]}>Deus nosso centro ♥</Text>
              <Text style={[styles.cardHandle, { color: theme.muted }]}>
                @cartaabertacast_ · YouTube @cartabertacast
              </Text>
            </View>
          </LinearGradient>

          {feedback.length > 0 && (
            <Text style={[styles.feedbackText, { color: colors.brandPrimary }]}>{feedback}</Text>
          )}

          {/* Botões de Ação */}
          {Platform.OS === 'web' && (
            <Pressable onPress={handleDownloadPngWeb} style={styles.goldCtaWrap}>
              <LinearGradient
                colors={['#E7C582', '#C99B51']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.goldCta}
              >
                <Ionicons name="download-outline" size={18} color="#19130D" />
                <Text style={styles.goldCtaText}>Baixar Cartão PNG para Status / Stories ✨</Text>
              </LinearGradient>
            </Pressable>
          )}

          <Pressable
            onPress={handleShareText}
            style={[styles.secondaryBtn, { borderColor: colors.borderStrong }]}
          >
            <Ionicons name="share-social-outline" size={17} color={colors.textPrimary} />
            <Text style={[styles.secondaryBtnText, { color: colors.textPrimary }]}>
              Compartilhar no WhatsApp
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
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  backText: { fontFamily: FONTS.uiMedium, fontSize: 13.5 },
  headerLabel: { fontFamily: FONTS.uiBold, fontSize: 10.5, letterSpacing: 1.5 },
  content: { paddingHorizontal: 22, paddingTop: 18, paddingBottom: 42 },
  pillRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10, justifyContent: 'center' },
  choicePill: {
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: RADII.pill,
    borderWidth: 1,
  },
  choiceText: { fontFamily: FONTS.uiSemi, fontSize: 12 },
  cardPreview: {
    borderRadius: 24,
    padding: 26,
    borderWidth: 1.5,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    shadowColor: '#231A14',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.22,
    shadowRadius: 24,
    elevation: 6,
  },
  cardTopTag: { fontFamily: FONTS.uiBold, fontSize: 10, letterSpacing: 2.2 },
  cardQuote: {
    fontFamily: FONTS.displayItalic,
    fontSize: 24,
    lineHeight: 33,
    textAlign: 'center',
  },
  cardRef: {
    fontFamily: FONTS.uiBold,
    fontSize: 11.5,
    letterSpacing: 1.2,
    textAlign: 'center',
  },
  cardScript: { fontFamily: FONTS.script, fontSize: 24 },
  cardHandle: { fontFamily: FONTS.uiRegular, fontSize: 11, marginTop: 2 },
  feedbackText: {
    fontFamily: FONTS.uiSemi,
    fontSize: 12.5,
    textAlign: 'center',
    marginBottom: 12,
  },
  goldCtaWrap: { marginBottom: 10 },
  goldCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: RADII.pill,
  },
  goldCtaText: { fontFamily: FONTS.uiBold, fontSize: 13.5, color: '#19130D' },
  secondaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 13,
    borderRadius: RADII.pill,
    borderWidth: 1,
  },
  secondaryBtnText: { fontFamily: FONTS.uiSemi, fontSize: 13.5 },
});
