import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View, ViewStyle } from 'react-native';
import Svg, { Circle, Line, Path } from 'react-native-svg';

// ============================================================================
// SACRED ATMOSPHERE — Luz, Brilho Suave e Animações de Paz do Carta Aberta
// ============================================================================

interface SacredHaloProps {
  size?: number;
  color?: string;
  style?: ViewStyle;
}

/** Aura dourada que respira suavemente (ciclo calmo de 4,4s) */
export const SacredHalo: React.FC<SacredHaloProps> = ({
  size = 200,
  color = '#DFB97B',
  style,
}) => {
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 2400,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 2400,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, [pulse]);

  const scale = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.9, 1.14] });
  const opacity = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.16, 0.36] });

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color,
          transform: [{ scale }],
          opacity,
        },
        style,
      ]}
    />
  );
};

interface ParticleSpec {
  left: `${number}%`;
  size: number;
  duration: number;
  delay: number;
  topStart: `${number}%`;
}

const PARTICLES: ParticleSpec[] = [
  { left: '12%', size: 4, duration: 5200, delay: 0, topStart: '78%' },
  { left: '28%', size: 3, duration: 6400, delay: 900, topStart: '86%' },
  { left: '46%', size: 5, duration: 5800, delay: 400, topStart: '82%' },
  { left: '66%', size: 3.5, duration: 6100, delay: 1400, topStart: '84%' },
  { left: '82%', size: 4.5, duration: 5500, delay: 600, topStart: '76%' },
  { left: '90%', size: 3, duration: 6800, delay: 1900, topStart: '88%' },
];

/** Partículas delicadas de luz dourada flutuando suavemente (remete a paz e luz celestial) */
export const FloatingLightParticles: React.FC<{ color?: string }> = ({ color = '#F0D290' }) => {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {PARTICLES.map((p, idx) => (
        <SingleParticle key={idx} spec={p} color={color} />
      ))}
    </View>
  );
};

const SingleParticle: React.FC<{ spec: ParticleSpec; color: string }> = ({ spec, color }) => {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.delay(spec.delay),
        Animated.timing(progress, {
          toValue: 1,
          duration: spec.duration,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(progress, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, [progress, spec.delay, spec.duration]);

  const translateY = progress.interpolate({ inputRange: [0, 1], outputRange: [0, -76] });
  const opacity = progress.interpolate({
    inputRange: [0, 0.25, 0.75, 1],
    outputRange: [0, 0.72, 0.45, 0],
  });

  return (
    <Animated.View
      style={{
        position: 'absolute',
        left: spec.left,
        top: spec.topStart,
        width: spec.size,
        height: spec.size,
        borderRadius: spec.size / 2,
        backgroundColor: color,
        opacity,
        transform: [{ translateY }],
      }}
    />
  );
};

/** Entrada suave em cascata ao abrir tela */
export const FadeInView: React.FC<{
  children: React.ReactNode;
  delay?: number;
  style?: ViewStyle;
}> = ({ children, delay = 0, style }) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(12)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 520,
        delay,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 520,
        delay,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [delay, opacity, translateY]);

  return (
    <Animated.View style={[style, { opacity, transform: [{ translateY }] }]}>
      {children}
    </Animated.View>
  );
};

/** Ilustração SVG: Bíblia Aberta irradiando raios suaves de luz dourada */
export const SacredBookRayIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 42,
  color = '#E5C481',
}) => (
  <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    {/* Raios de luz */}
    <Line x1="24" y1="5" x2="24" y2="11" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
    <Line x1="13" y1="9" x2="17" y2="13.5" stroke={color} strokeWidth="1.4" strokeLinecap="round" opacity={0.8} />
    <Line x1="35" y1="9" x2="31" y2="13.5" stroke={color} strokeWidth="1.4" strokeLinecap="round" opacity={0.8} />
    <Line x1="7" y1="17" x2="12" y2="18.5" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity={0.6} />
    <Line x1="41" y1="17" x2="36" y2="18.5" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity={0.6} />
    {/* Bíblia aberta */}
    <Path
      d="M8 22C13 20.5 19.5 21.5 24 24.5C28.5 21.5 35 20.5 40 22V38C35 36.5 28.5 37.5 24 40.5C19.5 37.5 13 36.5 8 38V22Z"
      stroke={color}
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <Line x1="24" y1="24.5" x2="24" y2="40" stroke={color} strokeWidth="1.4" opacity={0.85} />
    <Circle cx="24" cy="15.5" r="2" fill={color} opacity={0.9} />
  </Svg>
);

/** Emblema SVG: Cordão de Três Dobras (Eclesiastes 4:12) + Cruz delicada */
export const ThreefoldCordEmblem: React.FC<{ size?: number; color?: string }> = ({
  size = 46,
  color = '#CFA562',
}) => (
  <Svg width={size} height={size} viewBox="0 0 56 56" fill="none">
    <Circle cx="22" cy="30" r="11" stroke={color} strokeWidth="1.6" opacity={0.9} />
    <Circle cx="34" cy="30" r="11" stroke={color} strokeWidth="1.6" opacity={0.9} />
    <Circle cx="28" cy="21" r="10" stroke={color} strokeWidth="1.6" opacity={0.7} />
    <Line x1="28" y1="14" x2="28" y2="27" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
    <Line x1="23.5" y1="19" x2="32.5" y2="19" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
  </Svg>
);

/** Divisor bíblico delicado com brilho central */
export const SacredDivider: React.FC<{ color?: string; marginVertical?: number }> = ({
  color = '#CFA562',
  marginVertical = 20,
}) => (
  <View style={[styles.dividerRow, { marginVertical }]}>
    <View style={[styles.dividerLine, { backgroundColor: color }]} />
    <Svg width={16} height={16} viewBox="0 0 16 16" fill="none">
      <Path
        d="M8 1L9.4 6.6L15 8L9.4 9.4L8 15L6.6 9.4L1 8L6.6 6.6L8 1Z"
        fill={color}
        opacity={0.85}
      />
    </Svg>
    <View style={[styles.dividerLine, { backgroundColor: color }]} />
  </View>
);

/** Anéis concêntricos de respiração para Quarta Vigília (calma e presença) */
export const BreathingPrayerRing: React.FC<{
  active: boolean;
  children: React.ReactNode;
}> = ({ active, children }) => {
  const breath = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(breath, {
          toValue: 1,
          duration: active ? 3600 : 2800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(breath, {
          toValue: 0,
          duration: active ? 3600 : 2800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, [active, breath]);

  const outerScale = breath.interpolate({ inputRange: [0, 1], outputRange: [0.95, 1.13] });
  const outerOpacity = breath.interpolate({ inputRange: [0, 1], outputRange: [0.16, 0.45] });

  return (
    <View style={styles.ringWrap}>
      <Animated.View
        pointerEvents="none"
        style={[
          styles.outerRing,
          {
            transform: [{ scale: outerScale }],
            opacity: outerOpacity,
          },
        ]}
      />
      <View style={styles.innerRing}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    opacity: 0.3,
  },
  ringWrap: {
    width: 190,
    height: 190,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 14,
  },
  outerRing: {
    position: 'absolute',
    width: 186,
    height: 186,
    borderRadius: 93,
    borderWidth: 1.5,
    borderColor: '#DFB97B',
    backgroundColor: 'rgba(207, 165, 98, 0.09)',
  },
  innerRing: {
    width: 158,
    height: 158,
    borderRadius: 79,
    borderWidth: 1.5,
    borderColor: 'rgba(223, 185, 123, 0.6)',
    backgroundColor: 'rgba(16, 18, 21, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
