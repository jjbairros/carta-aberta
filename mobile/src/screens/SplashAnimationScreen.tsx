import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, View } from 'react-native';
import { BrandLogo } from '../components/BrandLogo';
import { FONTS } from '../theme/tokens';

interface SplashAnimationScreenProps {
  onFinish: () => void;
}

export const SplashAnimationScreen: React.FC<SplashAnimationScreenProps> = ({ onFinish }) => {
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.78)).current;
  const glowScale = useRef(new Animated.Value(0.6)).current;
  const glowOpacity = useRef(new Animated.Value(0)).current;
  const lineScale = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const textTranslate = useRef(new Animated.Value(14)).current;
  const screenOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const sequence = Animated.sequence([
      // 1. Logo e aura dourada surgem suavemente
      Animated.parallel([
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 650,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.spring(logoScale, {
          toValue: 1,
          friction: 7,
          tension: 45,
          useNativeDriver: true,
        }),
        Animated.timing(glowOpacity, {
          toValue: 0.45,
          duration: 750,
          useNativeDriver: true,
        }),
        Animated.timing(glowScale, {
          toValue: 1.25,
          duration: 900,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
      // 2. Filete dourado se abre + título e lema sobem suavemente
      Animated.parallel([
        Animated.timing(lineScale, {
          toValue: 1,
          duration: 450,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(textOpacity, {
          toValue: 1,
          duration: 550,
          useNativeDriver: true,
        }),
        Animated.timing(textTranslate, {
          toValue: 0,
          duration: 550,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
      // 3. Pausa contemplativa antes de sair
      Animated.delay(950),
      // 4. Transição suave (fade out) para a tela de Login
      Animated.timing(screenOpacity, {
        toValue: 0,
        duration: 420,
        easing: Easing.inOut(Easing.quad),
        useNativeDriver: true,
      }),
    ]);

    sequence.start(({ finished }) => {
      if (finished) onFinish();
    });

    return () => sequence.stop();
  }, [
    glowOpacity,
    glowScale,
    lineScale,
    logoOpacity,
    logoScale,
    onFinish,
    screenOpacity,
    textOpacity,
    textTranslate,
  ]);

  return (
    <Pressable style={{ flex: 1 }} onPress={onFinish}>
      <Animated.View style={[styles.container, { opacity: screenOpacity }]}>
        <View style={styles.logoArea}>
          <Animated.View
            style={[
              styles.glowRing,
              {
                opacity: glowOpacity,
                transform: [{ scale: glowScale }],
              },
            ]}
          />
          <Animated.View
            style={{
              opacity: logoOpacity,
              transform: [{ scale: logoScale }],
            }}
          >
            <BrandLogo size={92} variant="dark" />
          </Animated.View>
        </View>

        <Animated.View
          style={[
            styles.goldRule,
            {
              transform: [{ scaleX: lineScale }],
            },
          ]}
        />

        <Animated.View
          style={[
            styles.textBlock,
            {
              opacity: textOpacity,
              transform: [{ translateY: textTranslate }],
            },
          ]}
        >
          <Text style={styles.brandTitle}>CARTA ABERTA</Text>
          <Text style={styles.scriptSub}>Deus nosso centro ♥</Text>
          <Text style={styles.verseRef}>Eclesiastes 4:12</Text>
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101215',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  logoArea: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },
  glowRing: {
    position: 'absolute',
    width: 136,
    height: 136,
    borderRadius: 68,
    borderWidth: 1,
    borderColor: '#CFA562',
    backgroundColor: 'rgba(207, 165, 98, 0.08)',
  },
  goldRule: {
    width: 48,
    height: 1.5,
    backgroundColor: '#CFA562',
    marginBottom: 20,
  },
  textBlock: {
    alignItems: 'center',
  },
  brandTitle: {
    fontFamily: FONTS.display,
    fontSize: 32,
    letterSpacing: 4,
    color: '#F3EEE6',
  },
  scriptSub: {
    fontFamily: FONTS.script,
    fontSize: 25,
    color: '#DFB97B',
    marginTop: 6,
  },
  verseRef: {
    fontFamily: FONTS.uiMedium,
    fontSize: 11,
    letterSpacing: 1.8,
    textTransform: 'uppercase',
    color: 'rgba(243, 238, 230, 0.55)',
    marginTop: 14,
  },
});
