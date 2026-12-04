import React from 'react';
import {
  Alert,
  Linking,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { FONTS, RADII } from '../theme/tokens';
import { useApp } from '../context/AppContext';
import { AppNotification } from '../data/ministryContent';

export const NotificationsModal: React.FC = () => {
  const { colors } = useTheme();
  const {
    notifications,
    notificationPrefs,
    notificationsModalOpen,
    setNotificationsModalOpen,
    markNotificationRead,
    markAllNotificationsRead,
    toggleNotificationReminder,
    updateNotificationPref,
    setDevotionalModalOpen,
    openEpisodeById,
    simulateHostsGoingLive,
    simulateCustomNotification,
  } = useApp();

  const handleAction = (item: AppNotification) => {
    markNotificationRead(item.id);
    if (item.kind === 'scheduled') {
      toggleNotificationReminder(item.id);
      Alert.alert(
        item.reminderSet ? 'Lembrete desativado' : 'Lembrete ativado',
        item.reminderSet
          ? 'Você não será avisado antes desta live.'
          : 'Avisaremos você suavemente 15 minutos antes da transmissão.'
      );
      return;
    }

    setNotificationsModalOpen(false);
    if (item.actionType === 'open_youtube' && item.actionTarget) {
      Linking.openURL(item.actionTarget).catch(() => {});
    } else if (item.actionType === 'open_devotional') {
      setDevotionalModalOpen(true);
    } else if (item.actionType === 'open_episode' && item.actionTarget) {
      openEpisodeById(item.actionTarget);
    }
  };

  const getKindLabel = (kind: AppNotification['kind']) => {
    if (kind === 'live_now') return { text: 'AO VIVO', color: colors.liveRed };
    if (kind === 'scheduled') return { text: 'LIVE PROGRAMADA', color: colors.brandPrimary };
    return { text: 'MENSAGEM DE RAI & LU', color: colors.brandPrimary };
  };

  return (
    <Modal
      visible={notificationsModalOpen}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={() => setNotificationsModalOpen(false)}
    >
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.bgCanvas }]}>
        <View style={[styles.header, { borderBottomColor: colors.borderSubtle }]}>
          <Pressable onPress={() => setNotificationsModalOpen(false)} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={18} color={colors.textPrimary} />
            <Text style={[styles.backText, { color: colors.textPrimary }]}>Voltar</Text>
          </Pressable>
          <Text style={[styles.headerLabel, { color: colors.textMuted }]}>NOTIFICAÇÕES</Text>
          <Pressable onPress={markAllNotificationsRead}>
            <Text style={[styles.markAllText, { color: colors.brandPrimary }]}>Ler todas</Text>
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={[styles.blockLabel, { color: colors.textSecondary }]}>
            ALERTAS NO CELULAR
          </Text>

          <View style={[styles.prefRow, { borderBottomColor: colors.borderSubtle }]}>
            <View style={{ flex: 1, paddingRight: 12 }}>
              <Text style={[styles.prefLabel, { color: colors.textPrimary }]}>
                Quando Rai &amp; Lu estiverem ao vivo
              </Text>
              <Text style={[styles.prefSub, { color: colors.textSecondary }]}>
                Aviso imediato ao iniciar transmissão
              </Text>
            </View>
            <Switch
              value={notificationPrefs.liveOnline}
              onValueChange={v => updateNotificationPref('liveOnline', v)}
            />
          </View>

          <View style={[styles.prefRow, { borderBottomColor: colors.borderSubtle }]}>
            <View style={{ flex: 1, paddingRight: 12 }}>
              <Text style={[styles.prefLabel, { color: colors.textPrimary }]}>
                Lives e vigílias programadas
              </Text>
              <Text style={[styles.prefSub, { color: colors.textSecondary }]}>
                Aviso de agenda e lembrete suave antes
              </Text>
            </View>
            <Switch
              value={notificationPrefs.liveScheduled}
              onValueChange={v => updateNotificationPref('liveScheduled', v)}
            />
          </View>

          <View style={[styles.prefRow, { borderBottomColor: colors.borderSubtle }]}>
            <View style={{ flex: 1, paddingRight: 12 }}>
              <Text style={[styles.prefLabel, { color: colors.textPrimary }]}>
                Avisos livres de Rai &amp; Lu
              </Text>
              <Text style={[styles.prefSub, { color: colors.textSecondary }]}>
                Mensagens personalizadas enviadas pelo casal
              </Text>
            </View>
            <Switch
              value={notificationPrefs.customMessages}
              onValueChange={v => updateNotificationPref('customMessages', v)}
            />
          </View>

          {/* Testes discretos */}
          <View style={styles.testRow}>
            <Pressable
              onPress={() => {
                setNotificationsModalOpen(false);
                simulateHostsGoingLive();
              }}
              style={[styles.testBtn, { borderColor: colors.borderStrong }]}
            >
              <Text style={[styles.testBtnText, { color: colors.liveRed }]}>Simular Ao Vivo</Text>
            </Pressable>

            <Pressable
              onPress={() => {
                setNotificationsModalOpen(false);
                simulateCustomNotification(
                  'Recado de Rai & Lu',
                  'Tire 5 minutos hoje para orar em casa com a Bíblia aberta. Deus nosso centro.'
                );
              }}
              style={[styles.testBtn, { borderColor: colors.borderStrong }]}
            >
              <Text style={[styles.testBtnText, { color: colors.textPrimary }]}>
                Simular Aviso Livre
              </Text>
            </Pressable>
          </View>

          <Text style={[styles.blockLabel, { color: colors.textSecondary, marginTop: 12 }]}>
            RECENTES
          </Text>

          {notifications.map(item => {
            const meta = getKindLabel(item.kind);
            return (
              <View
                key={item.id}
                style={[styles.notifRow, { borderBottomColor: colors.borderSubtle }]}
              >
                <View style={styles.notifTop}>
                  <Text style={[styles.kindLabel, { color: meta.color }]}>{meta.text}</Text>
                  <Text style={[styles.timeText, { color: colors.textMuted }]}>
                    {item.createdAtLabel}
                  </Text>
                </View>

                <Text style={[styles.notifTitle, { color: colors.textPrimary }]}>{item.title}</Text>
                <Text style={[styles.notifBody, { color: colors.textSecondary }]}>{item.body}</Text>

                {item.actionLabel && (
                  <Pressable onPress={() => handleAction(item)} style={styles.actionLink}>
                    <Text style={[styles.actionLinkText, { color: colors.brandPrimary }]}>
                      {item.kind === 'scheduled' && item.reminderSet
                        ? 'Lembrete ativado (15 min antes)'
                        : item.actionLabel}
                    </Text>
                  </Pressable>
                )}
              </View>
            );
          })}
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
  markAllText: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
  content: { paddingHorizontal: 24, paddingTop: 20, paddingBottom: 42 },
  blockLabel: { fontFamily: FONTS.uiBold, fontSize: 10.5, letterSpacing: 1.4, marginBottom: 8 },
  prefRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  prefLabel: { fontFamily: FONTS.uiMedium, fontSize: 13.5 },
  prefSub: { fontFamily: FONTS.uiRegular, fontSize: 11.5, marginTop: 2 },
  testRow: { flexDirection: 'row', gap: 10, marginVertical: 16 },
  testBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: RADII.pill,
    borderWidth: 1,
    alignItems: 'center',
  },
  testBtnText: { fontFamily: FONTS.uiSemi, fontSize: 12 },
  notifRow: { paddingVertical: 16, borderBottomWidth: 1 },
  notifTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  kindLabel: { fontFamily: FONTS.uiBold, fontSize: 9.5, letterSpacing: 1.1 },
  timeText: { fontFamily: FONTS.uiRegular, fontSize: 11 },
  notifTitle: { fontFamily: FONTS.uiSemi, fontSize: 14.5, marginBottom: 4 },
  notifBody: { fontFamily: FONTS.uiRegular, fontSize: 13, lineHeight: 19 },
  actionLink: { marginTop: 8, alignSelf: 'flex-start' },
  actionLinkText: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
});
