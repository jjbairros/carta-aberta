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
import { FONTS, RADII } from '../theme/tokens';

// ============================================================================
// SACRED ATMOSPHERE & MOTION SYSTEM — Luz, Fluidez e Paz no Carta Aberta
// ============================================================================

interface SacredHaloProps {
  size?: number;
  color?: string;
  style?: ViewStyle;
}

/** Aura dourada que respira suavemente (ciclo calmo de 4,8s) */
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

  const scale = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.88, 1.18] });
  const opacity = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.14, 0.34] });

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

/** Raios celestiais sutis girando lentamente (36s por volta) */
export const CelestialLightRays: React.FC<{
  size?: number;
  color?: string;
  opacity?: number;
  style?: ViewStyle;
}> = ({ size = 260, color = '#E9CA8A', opacity = 0.18, style }) => {
  const spin = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 36000,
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
            d="M100 100 L94 8 L106 8 Z"
            fill={color}
            opacity={idx % 2 === 0 ? 0.5 : 0.22}
            transform={`rotate(${deg} 100 100)`}
          />
        ))}
      </Svg>
    </Animated.View>
  );
};

/** Feixe diagonal de brilho dourado que percorre botões e cartões periodicamente */
export const ShimmerSweep: React.FC<{
  duration?: number;
  delay?: number;
  tint?: string;
}> = ({ duration = 2200, delay = 2600, tint = 'rgba(255, 250, 236, 0.36)' }) => {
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

  const translateX = slide.interpolate({ inputRange: [0, 1], outputRange: [-180, 380] });

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        StyleSheet.absoluteFill,
        {
          overflow: 'hidden',
        },
      ]}
    >
      <Animated.View
        style={{
          width: 96,
          height: '220%',
          top: '-60%',
          transform: [{ translateX }, { rotate: '22deg' }],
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

/** Levitação contínua e quase imperceptível para ícones sagrados */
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

/** Indicador pulsante com ondas concêntricas (Ao Vivo / Lembrete Ativo) */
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
  progress: number; // 0..100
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
          <Pressable
            key={opt.key}
            onPress={() => onChange(opt.key)}
            style={styles.segItem}
          >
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
  { left: '10%', size: 3.5, duration: 5400, delay: 0, topStart: '80%' },
  { left: '24%', size: 2.8, duration: 6600, delay: 800, topStart: '88%' },
  { left: '42%', size: 4.5, duration: 5900, delay: 300, topStart: '82%' },
  { left: '60%', size: 3, duration: 6300, delay: 1300, topStart: '85%' },
  { left: '78%', size: 4, duration: 5600, delay: 500, topStart: '76%' },
  { left: '90%', size: 2.8, duration: 7000, delay: 1800, topStart: '89%' },
];

/** Partículas delicadas de luz dourada flutuando suavemente */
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

  const translateY = progress.interpolate({ inputRange: [0, 1], outputRange: [0, -82] });
  const opacity = progress.interpolate({
    inputRange: [0, 0.25, 0.75, 1],
    outputRange: [0, 0.78, 0.45, 0],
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
  color = '#E5C481',
}) => (
  <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <Line x1="24" y1="5" x2="24" y2="11" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
    <Line x1="13" y1="9" x2="17" y2="13.5" stroke={color} strokeWidth="1.4" strokeLinecap="round" opacity={0.8} />
    <Line x1="35" y1="9" x2="31" y2="13.5" stroke={color} strokeWidth="1.4" strokeLinecap="round" opacity={0.8} />
    <Line x1="7" y1="17" x2="12" y2="18.5" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity={0.6} />
    <Line x1="41" y1="17" x2="36" y2="18.5" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity={0.6} />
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
  marginVertical = 18,
}) => (
  <View style={[styles.dividerRow, { marginVertical }]}>
    <View style={[styles.dividerLine, { backgroundColor: color }]} />
    <Svg width={14} height={14} viewBox="0 0 16 16" fill="none">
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
  const outerOpacity = breath.interpolate({ inputRange: [0, 1], outputRange: [0.16, 0.45] });
  const farScale = secondRing.interpolate({ inputRange: [0, 1], outputRange: [1.0, 1.28] });
  const farOpacity = secondRing.interpolate({ inputRange: [0, 1], outputRange: [0.06, 0.22] });

  return (
    <View style={styles.ringWrap}>
      <Animated.View
        pointerEvents="none"
        style={[
          styles.farRing,
          { transform: [{ scale: farScale }], opacity: farOpacity },
        ]}
      />
      <Animated.View
        pointerEvents="none"
        style={[
          styles.outerRing,
          { transform: [{ scale: outerScale }], opacity: outerOpacity },
        ]}
      />
      <View style={styles.innerRing}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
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
    shadowColor: '#1E160F',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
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
    opacity: 0.28,
  },
  ringWrap: {
    width: 210,
    height: 210,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 14,
  },
  farRing: {
    position: 'absolute',
    width: 196,
    height: 196,
    borderRadius: 98,
    borderWidth: 1,
    borderColor: '#E5C07B',
  },
  outerRing: {
    position: 'absolute',
    width: 184,
    height: 184,
    borderRadius: 92,
    borderWidth: 1.5,
    borderColor: '#DFB97B',
    backgroundColor: 'rgba(207, 165, 98, 0.1)',
  },
  innerRing: {
    width: 156,
    height: 156,
    borderRadius: 78,
    borderWidth: 1.5,
    borderColor: 'rgba(223, 185, 123, 0.65)',
    backgroundColor: 'rgba(12, 15, 20, 0.62)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
