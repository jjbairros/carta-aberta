import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { FONTS } from '../theme/tokens';
import { useApp } from '../context/AppContext';

export const MiniPlayer: React.FC = () => {
  const { colors } = useTheme();
  const { currentEpisode, isPlaying, togglePlay, setPlayerModalOpen } = useApp();

  // Mantém a tela 100% limpa quando nenhum áudio está em reprodução
  if (!isPlaying) return null;

  return (
    <View
      style={[
        styles.bar,
        {
          backgroundColor: colors.bgSurface,
          borderTopColor: colors.borderSubtle,
        },
      ]}
    >
      <Pressable style={styles.main} onPress={() => setPlayerModalOpen(true)}>
        <Ionicons name="musical-notes-outline" size={16} color={colors.brandPrimary} />
        <Text numberOfLines={1} style={[styles.title, { color: colors.textPrimary }]}>
          {currentEpisode.title}
        </Text>
      </Pressable>
      <Pressable onPress={togglePlay} hitSlop={10} accessibilityLabel="Pausar">
        <Ionicons name="pause" size={18} color={colors.brandPrimary} />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  bar: {
    height: 46,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  main: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  title: {
    flex: 1,
    fontFamily: FONTS.uiMedium,
    fontSize: 12.5,
  },
});
