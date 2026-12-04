import React from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { FONTS, RADII } from '../theme/tokens';
import { useApp } from '../context/AppContext';

export const LiveNotificationBanner: React.FC = () => {
  const { colors } = useTheme();
  const {
    activeBannerNotification,
    dismissBannerNotification,
    markNotificationRead,
    setDevotionalModalOpen,
    openEpisodeById,
    setNotificationsModalOpen,
  } = useApp();

  if (!activeBannerNotification) return null;

  const isLive = activeBannerNotification.kind === 'live_now';

  const handleOpen = () => {
    markNotificationRead(activeBannerNotification.id);
    const { actionType, actionTarget } = activeBannerNotification;
    dismissBannerNotification();

    if (actionType === 'open_youtube' && actionTarget) {
      Linking.openURL(actionTarget).catch(() => {});
    } else if (actionType === 'open_devotional') {
      setDevotionalModalOpen(true);
    } else if (actionType === 'open_episode' && actionTarget) {
      openEpisodeById(actionTarget);
    } else {
      setNotificationsModalOpen(true);
    }
  };

  return (
    <View style={styles.wrap} pointerEvents="box-none">
      <Pressable
        onPress={handleOpen}
        style={[
          styles.banner,
          {
            backgroundColor: '#15181D',
            borderColor: isLive ? colors.liveRed : 'rgba(207,165,98,0.55)',
          },
        ]}
      >
        <View style={styles.topRow}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Ionicons
              name={
                isLive
                  ? 'radio-outline'
                  : activeBannerNotification.kind === 'scheduled'
                  ? 'calendar-outline'
                  : 'mail-open-outline'
              }
              size={13}
              color={isLive ? '#E06C62' : '#DFB97B'}
            />
            <Text style={[styles.kicker, { color: isLive ? '#E06C62' : '#DFB97B' }]}>
              {isLive
                ? 'AO VIVO AGORA · CARTA ABERTA'
                : activeBannerNotification.kind === 'scheduled'
                ? 'LIVE PROGRAMADA'
                : 'AVISO DE RAI & LU'}
            </Text>
          </View>
          <Pressable onPress={dismissBannerNotification} hitSlop={10}>
            <Ionicons name="close" size={16} color="rgba(243,238,230,0.7)" />
          </Pressable>
        </View>
        <Text style={styles.title}>{activeBannerNotification.title}</Text>
        <Text numberOfLines={2} style={styles.body}>
          {activeBannerNotification.body}
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    top: 44,
    left: 16,
    right: 16,
    zIndex: 99,
  },
  banner: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 18,
    elevation: 8,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  kicker: { fontFamily: FONTS.uiBold, fontSize: 9.5, letterSpacing: 1 },
  title: { fontFamily: FONTS.uiSemi, fontSize: 13.5, color: '#F3EEE6', marginBottom: 2 },
  body: { fontFamily: FONTS.uiRegular, fontSize: 12, color: 'rgba(243,238,230,0.8)', lineHeight: 17 },
});
