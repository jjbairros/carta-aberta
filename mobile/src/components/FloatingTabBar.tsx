import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  LayoutChangeEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { FONTS, RADII } from '../theme/tokens';
import { MiniPlayer } from './MiniPlayer';

const ICONS: Record<string, { active: keyof typeof Ionicons.glyphMap; inactive: keyof typeof Ionicons.glyphMap }> = {
  Início: { active: 'home', inactive: 'home-outline' },
  Palavra: { active: 'book', inactive: 'book-outline' },
  Altar: { active: 'flame', inactive: 'flame-outline' },
  Cast: { active: 'mic', inactive: 'mic-outline' },
  Carta: { active: 'mail-open', inactive: 'mail-open-outline' },
};

const TabButton: React.FC<{
  label: string;
  focused: boolean;
  onPress: () => void;
  activeColor: string;
  inactiveColor: string;
}> = ({ label, focused, onPress, activeColor, inactiveColor }) => {
  const lift = useRef(new Animated.Value(focused ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(lift, {
      toValue: focused ? 1 : 0,
      friction: 7,
      tension: 160,
      useNativeDriver: true,
    }).start();
  }, [focused, lift]);

  const translateY = lift.interpolate({ inputRange: [0, 1], outputRange: [0, -2.5] });
  const scale = lift.interpolate({ inputRange: [0, 1], outputRange: [0.96, 1.08] });
  const iconPair = ICONS[label] || ICONS.Início;

  return (
    <Pressable onPress={onPress} style={styles.tabItem} accessibilityRole="button">
      <Animated.View style={{ alignItems: 'center', transform: [{ translateY }, { scale }] }}>
        <Ionicons
          name={focused ? iconPair.active : iconPair.inactive}
          size={20}
          color={focused ? activeColor : inactiveColor}
        />
        <Text
          numberOfLines={1}
          style={[
            styles.tabLabel,
            {
              color: focused ? activeColor : inactiveColor,
              fontFamily: focused ? FONTS.uiBold : FONTS.uiMedium,
            },
          ]}
        >
          {label}
        </Text>
      </Animated.View>
    </Pressable>
  );
};

export const FloatingTabBar: React.FC<BottomTabBarProps> = ({ state, navigation }) => {
  const { colors, isDark } = useTheme();
  const [barWidth, setBarWidth] = useState(0);
  const translateX = useRef(new Animated.Value(0)).current;
  const count = state.routes.length;
  const padding = 6;
  const itemWidth = barWidth > 0 ? (barWidth - padding * 2) / count : 0;

  useEffect(() => {
    if (itemWidth > 0) {
      Animated.spring(translateX, {
        toValue: state.index * itemWidth,
        friction: 9,
        tension: 130,
        useNativeDriver: true,
      }).start();
    }
  }, [state.index, itemWidth, translateX]);

  const handleLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (w !== barWidth) {
      setBarWidth(w);
      const iw = (w - padding * 2) / count;
      translateX.setValue(state.index * iw);
    }
  };

  return (
    <View style={[styles.outerWrap, { backgroundColor: colors.bgCanvas }]}>
      <MiniPlayer />
      <View
        onLayout={handleLayout}
        style={[
          styles.floatingPill,
          {
            backgroundColor: isDark ? 'rgba(20, 25, 34, 0.96)' : 'rgba(255, 255, 255, 0.96)',
            borderColor: isDark ? 'rgba(223, 185, 119, 0.16)' : 'rgba(30, 22, 15, 0.06)',
          },
        ]}
      >
        {itemWidth > 0 && (
          <Animated.View
            pointerEvents="none"
            style={[
              styles.activeIndicator,
              {
                width: itemWidth,
                backgroundColor: colors.brandPrimarySoft,
                transform: [{ translateX }],
              },
            ]}
          />
        )}

        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TabButton
              key={route.key}
              label={route.name}
              focused={isFocused}
              onPress={onPress}
              activeColor={colors.brandPrimary}
              inactiveColor={colors.textMuted}
            />
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  outerWrap: {
    paddingHorizontal: 14,
    paddingTop: 6,
    paddingBottom: 12,
  },
  floatingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 6,
    borderRadius: RADII.xxl,
    borderWidth: 1,
    position: 'relative',
    shadowColor: '#1A140F',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 24,
    elevation: 8,
  },
  activeIndicator: {
    position: 'absolute',
    left: 6,
    top: 6,
    bottom: 6,
    borderRadius: RADII.pill,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  tabLabel: {
    fontSize: 10,
    marginTop: 3,
  },
});
