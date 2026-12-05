import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  GestureResponderEvent,
  LayoutChangeEvent,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import Svg, { Circle, Line, Path } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { CELESTIAL_GLOW, FONTS, RADII } from '../theme/tokens';

// ============================================================================
// SACRED ATMOSPHERE & CELESTIAL MOTION — Luz dos Céus, Bordas & Botões Vivos
// ============================================================================

interface SacredHaloProps {
  size?: number;
  color?: string;
  style?: ViewStyle;
}

/** Aura luminosa que respira suavemente (ciclo sereno de 4,8s) */
export const SacredHalo: React.FC<SacredHaloProps> = ({
  size = 200,
  color = '#EAD09B',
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

  const scale = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.88, 1.2] });
  const opacity = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.16, 0.4] });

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

/** Fundo celeste suave no topo da tela (céu claro + brilho de ouro branco) */
export const HeavenlySkyBackdrop: React.FC<{ isDark: boolean }> = ({ isDark }) => (
  <View pointerEvents="none" style={styles.skyBackdrop}>
    <LinearGradient
      colors={
        isDark
          ? ['rgba(128, 168, 240, 0.16)', 'rgba(229, 194, 125, 0.08)', 'transparent']
          : ['rgba(214, 232, 255, 0.58)', 'rgba(255, 246, 224, 0.42)', 'transparent']
      }
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={StyleSheet.absoluteFill}
    />
    <SacredHalo
      size={280}
      color={isDark ? '#E5C27D' : '#FFF6DE'}
      style={{ top: -150, alignSelf: 'center' }}
    />
  </View>
);

/** Raios celestiais sutis girando lentamente (34s por volta) */
export const CelestialLightRays: React.FC<{
  size?: number;
  color?: string;
  opacity?: number;
  style?: ViewStyle;
}> = ({ size = 260, color = '#E9CA8A', opacity = 0.22, style }) => {
  const spin = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 34000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    anim.start();
    return () => anim.stop();
  }, [spin]);

  const rotate = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  const rays = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          width: size,
          height: size,
          opacity,
          transform: [{ rotate }],
        },
        style,
      ]}
    >
      <Svg width={size} height={size} viewBox="0 0 200 200" fill="none">
        {rays.map((deg, idx) => (
          <Path
            key={deg}
            d="M100 100 L93 6 L107 6 Z"
            fill={color}
            opacity={idx % 2 === 0 ? 0.55 : 0.24}
            transform={`rotate(${deg} 100 100)`}
          />
        ))}
      </Svg>
    </Animated.View>
  );
};

/** Feixe diagonal de brilho branco/dourado que percorre botões e cartões */
export const ShimmerSweep: React.FC<{
  duration?: number;
  delay?: number;
  tint?: string;
}> = ({ duration = 2100, delay = 2200, tint = 'rgba(255, 255, 255, 0.58)' }) => {
  const slide = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(slide, {
          toValue: 1,
          duration,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(slide, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, [delay, duration, slide]);

  const translateX = slide.interpolate({ inputRange: [0, 1], outputRange: [-180, 420] });

  return (
    <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { overflow: 'hidden' }]}>
      <Animated.View
        style={{
          width: 100,
          height: '240%',
          top: '-70%',
          transform: [{ translateX }, { rotate: '24deg' }],
        }}
      >
        <LinearGradient
          colors={['transparent', tint, 'transparent']}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={{ flex: 1 }}
        />
      </Animated.View>
    </Animated.View>
  );
};

/**
 * CARTÃO COM BORDA LUMINOSA ANIMADA (Luz celestial orbitando a borda!)
 * Um feixe suave branco-dourado-celeste gira continuamente ao redor da moldura.
 */
export const LuminousBorderCard: React.FC<{
  children: React.ReactNode;
  isDark?: boolean;
  borderRadius?: number;
  borderWidth?: number;
  innerBackground?: string;
  speedMs?: number;
  style?: StyleProp<ViewStyle>;
  innerStyle?: StyleProp<ViewStyle>;
}> = ({
  children,
  isDark = false,
  borderRadius = RADII.xl,
  borderWidth = 1.6,
  innerBackground,
  speedMs = 7500,
  style,
  innerStyle,
}) => {
  const orbit = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.timing(orbit, {
        toValue: 1,
        duration: speedMs,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    anim.start();
    return () => anim.stop();
  }, [orbit, speedMs]);

  const rotate = orbit.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  const bg = innerBackground || (isDark ? '#131926' : '#FFFFFF');

  return (
    <View
      style={[
        {
          borderRadius,
          padding: borderWidth,
          overflow: 'hidden',
          position: 'relative',
          backgroundColor: isDark ? 'rgba(229, 194, 125, 0.16)' : 'rgba(216, 178, 104, 0.22)',
        },
        CELESTIAL_GLOW,
        style,
      ]}
    >
      {/* Luz celestial orbitando ao redor da borda */}
      <View pointerEvents="none" style={styles.orbitClip}>
        <Animated.View style={[styles.orbitSpinner, { transform: [{ rotate }] }]}>
          <LinearGradient
            colors={
              isDark
                ? ['#1B2436', '#F5DFA9', '#FFFFFF', '#9CC2FA', '#1B2436']
                : ['#EEF3FB', '#D8B268', '#FFFFFF', '#B7D5FF', '#F3DFB0']
            }
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ flex: 1 }}
          />
        </Animated.View>
      </View>

      <View
        style={[
          {
            borderRadius: Math.max(4, borderRadius - borderWidth),
            backgroundColor: bg,
            overflow: 'hidden',
          },
          innerStyle,
        ]}
      >
        {children}
      </View>
    </View>
  );
};

/**
 * BOTÃO CELESTIAL ANIMADO — Borda com luz orbitando + Feixe de brilho + Física Spring!
 */
export const CelestialButton: React.FC<{
  label: string;
  onPress?: () => void;
  disabled?: boolean;
  variant?: 'radiant' | 'pearl';
  isDark?: boolean;
  style?: StyleProp<ViewStyle>;
}> = ({ label, onPress, disabled, variant = 'radiant', isDark = false, style }) => {
  const scale = useRef(new Animated.Value(1)).current;
  const orbit = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.timing(orbit, {
        toValue: 1,
        duration: 5200,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    anim.start();
    return () => anim.stop();
  }, [orbit]);

  const rotate = orbit.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.955,
      friction: 7,
      tension: 280,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 5,
      tension: 190,
      useNativeDriver: true,
    }).start();
  };

  const isRadiant = variant === 'radiant';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
    >
      <Animated.View
        style={[
          styles.celestialBtnOuter,
          CELESTIAL_GLOW,
          { transform: [{ scale }], opacity: disabled ? 0.6 : 1 },
          style,
        ]}
      >
        <View pointerEvents="none" style={styles.orbitClip}>
          <Animated.View style={[styles.orbitBtnSpinner, { transform: [{ rotate }] }]}>
            <LinearGradient
              colors={['#FFFFFF', '#E6C37D', '#C5DDFF', '#FFF9E8', '#D6AC60']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ flex: 1 }}
            />
          </Animated.View>
        </View>

        <LinearGradient
          colors={
            isRadiant
              ? ['#F7E5BA', '#E6C27A', '#D2A556']
              : isDark
              ? ['#1B2434', '#141B28']
              : ['#FFFFFF', '#F7F9FD']
          }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.celestialBtnInner}
        >
          <ShimmerSweep
            delay={1800}
            duration={1800}
            tint={isRadiant ? 'rgba(255,255,255,0.68)' : 'rgba(216,178,104,0.34)'}
          />
          <Text
            style={[
              styles.celestialBtnText,
              {
                color: isRadiant ? '#1C160E' : isDark ? '#F6F0E7' : '#1E2430',
              },
            ]}
          >
            {label}
          </Text>
        </LinearGradient>
      </Animated.View>
    </Pressable>
  );
};

/** Levitação contínua suave para ícones sagrados */
export const FloatView: React.FC<{
  children: React.ReactNode;
  distance?: number;
  duration?: number;
  style?: StyleProp<ViewStyle>;
}> = ({ children, distance = 4, duration = 3000, style }) => {
  const float = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(float, {
          toValue: 1,
          duration,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(float, {
          toValue: 0,
          duration,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, [duration, float]);

  const translateY = float.interpolate({
    inputRange: [0, 1],
    outputRange: [distance, -distance],
  });

  return (
    <Animated.View style={[style, { transform: [{ translateY }] }]}>{children}</Animated.View>
  );
};

/** Botão / Card com física elástica (spring) ao toque */
export const SpringPressable: React.FC<{
  children: React.ReactNode;
  onPress?: (e: GestureResponderEvent) => void;
  disabled?: boolean;
  scaleTo?: number;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}> = ({ children, onPress, disabled, scaleTo = 0.968, style, accessibilityLabel }) => {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: scaleTo,
      friction: 7,
      tension: 260,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 5,
      tension: 180,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      accessibilityLabel={accessibilityLabel}
    >
      <Animated.View style={[style, { transform: [{ scale }] }]}>{children}</Animated.View>
    </Pressable>
  );
};

/** Indicador pulsante com ondas concêntricas */
export const PulsingLiveDot: React.FC<{ color?: string; size?: number }> = ({
  color = '#D94B40',
  size = 8,
}) => {
  const ring = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.timing(ring, {
        toValue: 1,
        duration: 1600,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      })
    );
    anim.start();
    return () => anim.stop();
  }, [ring]);

  const scale = ring.interpolate({ inputRange: [0, 1], outputRange: [1, 2.7] });
  const opacity = ring.interpolate({ inputRange: [0, 1], outputRange: [0.65, 0] });

  return (
    <View
      style={{
        width: size * 2.4,
        height: size * 2.4,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Animated.View
        style={{
          position: 'absolute',
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color,
          transform: [{ scale }],
          opacity,
        }}
      />
      <View
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color,
        }}
      />
    </View>
  );
};

/** Barra de progresso animada com suavidade */
export const AnimatedProgressBar: React.FC<{
  progress: number;
  trackColor: string;
  fillColor: string;
  height?: number;
}> = ({ progress, trackColor, fillColor, height = 4 }) => {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: Math.max(0, Math.min(100, progress)),
      duration: 650,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [anim, progress]);

  const widthInterpolated = anim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View
      style={{
        flex: 1,
        height,
        borderRadius: height,
        backgroundColor: trackColor,
        overflow: 'hidden',
      }}
    >
      <Animated.View
        style={{
          height: '100%',
          width: widthInterpolated,
          backgroundColor: fillColor,
          borderRadius: height,
        }}
      />
    </View>
  );
};

/** Seletor de abas em pílula com indicador deslizante (spring) */
export function AnimatedSegmentedControl<T extends string>({
  options,
  value,
  onChange,
  bgColor,
  thumbColor,
  activeTextColor,
  inactiveTextColor,
  style,
}: {
  options: { key: T; label: string }[];
  value: T;
  onChange: (key: T) => void;
  bgColor: string;
  thumbColor: string;
  activeTextColor: string;
  inactiveTextColor: string;
  style?: StyleProp<ViewStyle>;
}) {
  const [containerWidth, setContainerWidth] = useState(0);
  const activeIdx = Math.max(
    0,
    options.findIndex(o => o.key === value)
  );
  const translateX = useRef(new Animated.Value(0)).current;
  const padding = 4;
  const segmentWidth = containerWidth > 0 ? (containerWidth - padding * 2) / options.length : 0;

  useEffect(() => {
    if (segmentWidth > 0) {
      Animated.spring(translateX, {
        toValue: activeIdx * segmentWidth,
        friction: 10,
        tension: 120,
        useNativeDriver: true,
      }).start();
    }
  }, [activeIdx, segmentWidth, translateX]);

  const handleLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (w !== containerWidth) {
      setContainerWidth(w);
      const sw = (w - padding * 2) / options.length;
      translateX.setValue(activeIdx * sw);
    }
  };

  return (
    <View
      onLayout={handleLayout}
      style={[styles.segContainer, { backgroundColor: bgColor, padding }, style]}
    >
      {segmentWidth > 0 && (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.segThumb,
            {
              width: segmentWidth,
              backgroundColor: thumbColor,
              transform: [{ translateX }],
            },
          ]}
        />
      )}
      {options.map(opt => {
        const active = opt.key === value;
        return (
          <Pressable key={opt.key} onPress={() => onChange(opt.key)} style={styles.segItem}>
            <Text
              numberOfLines={1}
              style={[
                styles.segLabel,
                { color: active ? activeTextColor : inactiveTextColor },
              ]}
            >
              {opt.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

interface ParticleSpec {
  left: `${number}%`;
  size: number;
  duration: number;
  delay: number;
  topStart: `${number}%`;
}

const PARTICLES: ParticleSpec[] = [
  { left: '10%', size: 4, duration: 5200, delay: 0, topStart: '80%' },
  { left: '24%', size: 3, duration: 6400, delay: 750, topStart: '88%' },
  { left: '42%', size: 5, duration: 5800, delay: 250, topStart: '82%' },
  { left: '60%', size: 3.5, duration: 6200, delay: 1200, topStart: '85%' },
  { left: '78%', size: 4.5, duration: 5400, delay: 450, topStart: '76%' },
  { left: '90%', size: 3, duration: 6800, delay: 1700, topStart: '89%' },
];

/** Partículas celestiais subindo suavemente como luz divina */
export const FloatingLightParticles: React.FC<{ color?: string }> = ({ color = '#E9CA8A' }) => {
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

  const translateY = progress.interpolate({ inputRange: [0, 1], outputRange: [0, -86] });
  const opacity = progress.interpolate({
    inputRange: [0, 0.25, 0.75, 1],
    outputRange: [0, 0.85, 0.45, 0],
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

/** Entrada fluida em cascata com leve escala e deslizamento */
export const FadeInView: React.FC<{
  children: React.ReactNode;
  delay?: number;
  style?: StyleProp<ViewStyle>;
}> = ({ children, delay = 0, style }) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(16)).current;
  const scale = useRef(new Animated.Value(0.985)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 500,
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
      Animated.timing(scale, {
        toValue: 1,
        duration: 520,
        delay,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [delay, opacity, scale, translateY]);

  return (
    <Animated.View style={[style, { opacity, transform: [{ translateY }, { scale }] }]}>
      {children}
    </Animated.View>
  );
};

/** Ilustração SVG: Bíblia Aberta irradiando raios suaves de luz dourada */
export const SacredBookRayIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 42,
  color = '#C6994B',
}) => (
  <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <Line x1="24" y1="5" x2="24" y2="11" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
    <Line x1="13" y1="9" x2="17" y2="13.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity={0.85} />
    <Line x1="35" y1="9" x2="31" y2="13.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity={0.85} />
    <Line x1="7" y1="17" x2="12" y2="18.5" stroke={color} strokeWidth="1.3" strokeLinecap="round" opacity={0.65} />
    <Line x1="41" y1="17" x2="36" y2="18.5" stroke={color} strokeWidth="1.3" strokeLinecap="round" opacity={0.65} />
    <Path
      d="M8 22C13 20.5 19.5 21.5 24 24.5C28.5 21.5 35 20.5 40 22V38C35 36.5 28.5 37.5 24 40.5C19.5 37.5 13 36.5 8 38V22Z"
      stroke={color}
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <Line x1="24" y1="24.5" x2="24" y2="40" stroke={color} strokeWidth="1.5" opacity={0.85} />
    <Circle cx="24" cy="15.5" r="2.2" fill={color} opacity={0.92} />
  </Svg>
);

/** Emblema SVG: Cordão de Três Dobras (Eclesiastes 4:12) + Cruz delicada */
export const ThreefoldCordEmblem: React.FC<{ size?: number; color?: string }> = ({
  size = 46,
  color = '#C6994B',
}) => (
  <Svg width={size} height={size} viewBox="0 0 56 56" fill="none">
    <Circle cx="22" cy="30" r="11" stroke={color} strokeWidth="1.6" opacity={0.9} />
    <Circle cx="34" cy="30" r="11" stroke={color} strokeWidth="1.6" opacity={0.9} />
    <Circle cx="28" cy="21" r="10" stroke={color} strokeWidth="1.6" opacity={0.72} />
    <Line x1="28" y1="14" x2="28" y2="27" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
    <Line x1="23.5" y1="19" x2="32.5" y2="19" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
  </Svg>
);

/** Divisor celestial delicado com estrela de luz central */
export const SacredDivider: React.FC<{ color?: string; marginVertical?: number }> = ({
  color = '#D2A85F',
  marginVertical = 18,
}) => (
  <View style={[styles.dividerRow, { marginVertical }]}>
    <View style={[styles.dividerLine, { backgroundColor: color }]} />
    <Svg width={14} height={14} viewBox="0 0 16 16" fill="none">
      <Path
        d="M8 1L9.4 6.6L15 8L9.4 9.4L8 15L6.6 9.4L1 8L6.6 6.6L8 1Z"
        fill={color}
        opacity={0.9}
      />
    </Svg>
    <View style={[styles.dividerLine, { backgroundColor: color }]} />
  </View>
);

/** Anéis concêntricos de luz e respiração para Oração & Jejum */
export const BreathingPrayerRing: React.FC<{
  active: boolean;
  isDark?: boolean;
  children: React.ReactNode;
}> = ({ active, isDark = false, children }) => {
  const breath = useRef(new Animated.Value(0)).current;
  const secondRing = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const duration = active ? 3800 : 3000;
    const anim1 = Animated.loop(
      Animated.sequence([
        Animated.timing(breath, {
          toValue: 1,
          duration,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(breath, {
          toValue: 0,
          duration,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );
    const anim2 = Animated.loop(
      Animated.sequence([
        Animated.delay(900),
        Animated.timing(secondRing, {
          toValue: 1,
          duration,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(secondRing, {
          toValue: 0,
          duration,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );
    anim1.start();
    anim2.start();
    return () => {
      anim1.stop();
      anim2.stop();
    };
  }, [active, breath, secondRing]);

  const outerScale = breath.interpolate({ inputRange: [0, 1], outputRange: [0.94, 1.15] });
  const outerOpacity = breath.interpolate({ inputRange: [0, 1], outputRange: [0.22, 0.54] });
  const farScale = secondRing.interpolate({ inputRange: [0, 1], outputRange: [1.0, 1.28] });
  const farOpacity = secondRing.interpolate({ inputRange: [0, 1], outputRange: [0.1, 0.28] });

  return (
    <View style={styles.ringWrap}>
      <Animated.View
        pointerEvents="none"
        style={[
          styles.farRing,
          {
            borderColor: isDark ? '#E5C27D' : '#D8B268',
            transform: [{ scale: farScale }],
            opacity: farOpacity,
          },
        ]}
      />
      <Animated.View
        pointerEvents="none"
        style={[
          styles.outerRing,
          {
            borderColor: isDark ? '#F2D69A' : '#D8B268',
            backgroundColor: isDark ? 'rgba(229,194,125,0.12)' : 'rgba(216,178,104,0.14)',
            transform: [{ scale: outerScale }],
            opacity: outerOpacity,
          },
        ]}
      />
      <View
        style={[
          styles.innerRing,
          {
            backgroundColor: isDark ? 'rgba(15, 21, 34, 0.82)' : 'rgba(255, 255, 255, 0.94)',
            borderColor: isDark ? 'rgba(242, 214, 154, 0.65)' : 'rgba(216, 178, 104, 0.7)',
          },
        ]}
      >
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  skyBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 300,
    overflow: 'hidden',
  },
  orbitClip: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orbitSpinner: {
    width: 680,
    height: 680,
  },
  orbitBtnSpinner: {
    width: 420,
    height: 420,
  },
  celestialBtnOuter: {
    borderRadius: RADII.pill,
    padding: 1.6,
    overflow: 'hidden',
    position: 'relative',
  },
  celestialBtnInner: {
    borderRadius: RADII.pill,
    paddingHorizontal: 26,
    paddingVertical: 13,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  celestialBtnText: {
    fontFamily: FONTS.uiBold,
    fontSize: 13.5,
    letterSpacing: 0.2,
  },
  segContainer: {
    flexDirection: 'row',
    borderRadius: RADII.pill,
    position: 'relative',
    alignItems: 'center',
  },
  segThumb: {
    position: 'absolute',
    left: 4,
    top: 4,
    bottom: 4,
    borderRadius: RADII.pill,
    shadowColor: '#8B7B5B',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 2,
  },
  segItem: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  segLabel: {
    fontFamily: FONTS.uiSemi,
    fontSize: 12.5,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    opacity: 0.34,
  },
  ringWrap: {
    width: 210,
    height: 210,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 12,
  },
  farRing: {
    position: 'absolute',
    width: 198,
    height: 198,
    borderRadius: 99,
    borderWidth: 1,
  },
  outerRing: {
    position: 'absolute',
    width: 184,
    height: 184,
    borderRadius: 92,
    borderWidth: 1.5,
  },
  innerRing: {
    width: 158,
    height: 158,
    borderRadius: 79,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    ...CELESTIAL_GLOW,
  },
});
