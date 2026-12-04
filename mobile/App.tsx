import React from 'react';
import { ActivityIndicator, Platform, StyleSheet, useWindowDimensions, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator, BottomTabBar } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import {
  CormorantGaramond_600SemiBold,
  CormorantGaramond_600SemiBold_Italic,
  CormorantGaramond_700Bold,
} from '@expo-google-fonts/cormorant-garamond';
import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
} from '@expo-google-fonts/plus-jakarta-sans';
import { Caveat_600SemiBold } from '@expo-google-fonts/caveat';

import { ThemeProvider, useTheme } from './src/theme/ThemeContext';
import { AppProvider, useApp } from './src/context/AppContext';
import { SplashAnimationScreen } from './src/screens/SplashAnimationScreen';
import { LoginScreen } from './src/screens/LoginScreen';
import { OnboardingScreen } from './src/screens/OnboardingScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { PalavraScreen } from './src/screens/PalavraScreen';
import { AltarScreen } from './src/screens/AltarScreen';
import { CastScreen } from './src/screens/CastScreen';
import { MinhaCartaScreen } from './src/screens/MinhaCartaScreen';
import { MiniPlayer } from './src/components/MiniPlayer';
import { DevotionalModal } from './src/components/DevotionalModal';
import { PlayerModal } from './src/components/PlayerModal';
import { SosPrayerModal } from './src/components/SosPrayerModal';
import { NotificationsModal } from './src/components/NotificationsModal';
import { LiveNotificationBanner } from './src/components/LiveNotificationBanner';
import { ProfileModal } from './src/components/ProfileModal';
import { VerseCardModal } from './src/components/VerseCardModal';
import { CommunityBoxModal } from './src/components/CommunityBoxModal';
import { FONTS } from './src/theme/tokens';

const Tab = createBottomTabNavigator();

const MainAppShell: React.FC = () => {
  const { width } = useWindowDimensions();
  const { colors, isDark } = useTheme();
  const { showSplash, finishSplash, isAuthenticated, hasOnboarded } = useApp();

  const navTheme = {
    ...(isDark ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDark ? DarkTheme.colors : DefaultTheme.colors),
      background: colors.bgCanvas,
      card: colors.bgSurface,
      text: colors.textPrimary,
      border: colors.borderSubtle,
      primary: colors.brandPrimary,
    },
  };

  const innerContent = showSplash ? (
    <>
      <StatusBar style="light" />
      <SplashAnimationScreen onFinish={finishSplash} />
    </>
  ) : !isAuthenticated ? (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <LoginScreen />
    </>
  ) : !hasOnboarded ? (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <OnboardingScreen />
    </>
  ) : (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <NavigationContainer theme={navTheme}>
        <Tab.Navigator
          tabBar={props => (
            <View style={{ backgroundColor: colors.bgSurface }}>
              <MiniPlayer />
              <BottomTabBar {...props} />
            </View>
          )}
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarActiveTintColor: colors.brandPrimary,
            tabBarInactiveTintColor: colors.textMuted,
            tabBarLabelStyle: {
              fontFamily: FONTS.uiMedium,
              fontSize: 10.5,
              marginBottom: 4,
            },
            tabBarStyle: {
              backgroundColor: colors.bgSurface,
              borderTopColor: colors.borderSubtle,
              borderTopWidth: 1,
              height: 60,
              paddingTop: 6,
              elevation: 0,
              shadowOpacity: 0,
            },
            tabBarIcon: ({ color, focused }) => {
              let iconName: keyof typeof Ionicons.glyphMap = 'home-outline';
              if (route.name === 'Início') iconName = focused ? 'home' : 'home-outline';
              if (route.name === 'Palavra') iconName = focused ? 'book' : 'book-outline';
              if (route.name === 'Altar') iconName = focused ? 'flame' : 'flame-outline';
              if (route.name === 'Cast') iconName = focused ? 'mic' : 'mic-outline';
              if (route.name === 'Carta') iconName = focused ? 'mail-open' : 'mail-open-outline';
              return <Ionicons name={iconName} size={21} color={color} />;
            },
          })}
        >
          <Tab.Screen name="Início" component={HomeScreen} />
          <Tab.Screen name="Palavra" component={PalavraScreen} />
          <Tab.Screen name="Altar" component={AltarScreen} />
          <Tab.Screen name="Cast" component={CastScreen} />
          <Tab.Screen name="Carta" component={MinhaCartaScreen} />
        </Tab.Navigator>
      </NavigationContainer>

      <LiveNotificationBanner />
      <DevotionalModal />
      <PlayerModal />
      <SosPrayerModal />
      <NotificationsModal />
      <ProfileModal />
      <VerseCardModal />
      <CommunityBoxModal />
    </>
  );

  // No PC (largura >= 600px) exibe em moldura elegante; no celular fica 100% tela cheia!
  if (Platform.OS === 'web' && width >= 600) {
    return (
      <View
        style={[
          styles.webBackdrop,
          { backgroundColor: isDark ? '#090A0C' : '#EFEAE1' },
        ]}
      >
        <View
          style={[
            styles.webPhoneShell,
            {
              backgroundColor: colors.bgCanvas,
              borderColor: colors.borderSubtle,
            },
          ]}
        >
          {innerContent}
        </View>
      </View>
    );
  }

  return innerContent;
};

export default function App() {
  const [fontsLoaded] = useFonts({
    CormorantGaramond_600SemiBold,
    CormorantGaramond_600SemiBold_Italic,
    CormorantGaramond_700Bold,
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    Caveat_600SemiBold,
  });

  if (!fontsLoaded) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: '#101215',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <ActivityIndicator size="large" color="#CFA562" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AppProvider>
          <MainAppShell />
        </AppProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  webBackdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  webPhoneShell: {
    width: '100%',
    maxWidth: 420,
    flex: 1,
    maxHeight: 860,
    borderRadius: 34,
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 22 },
    shadowOpacity: 0.16,
    shadowRadius: 42,
  },
});
