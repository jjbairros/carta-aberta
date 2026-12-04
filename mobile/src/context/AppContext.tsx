import React, { createContext, useContext, useEffect, useState } from 'react';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import {
  apiGetMe,
  apiUpdateProfile,
  AuthUser,
  GenderKey,
  MaritalStatusKey,
  ProfileUpdatePayload,
} from '../services/authService';
import { fetchChannelEpisodes } from '../services/youtubeService';
import {
  AppNotification,
  CoupleLetter,
  EPISODES,
  EpisodeItem,
  INITIAL_COUPLE_LETTERS,
  INITIAL_JOURNAL_NOTES,
  INITIAL_NOTIFICATIONS,
  INITIAL_PRAYER_REQUESTS,
  JournalNote,
  NotificationPrefs,
  PersonaKey,
  PrayerRequest,
} from '../data/ministryContent';

interface AppContextValue {
  persona: PersonaKey;
  showSplash: boolean;
  isAuthenticated: boolean;
  authToken: string | null;
  userName: string;
  userEmail: string;
  userProvider: string;
  userAvatarUrl: string;
  userGender: GenderKey;
  userMaritalStatus: MaritalStatusKey;
  userWhatsapp: string;
  userWhatsappOptIn: boolean;
  userCity: string;
  profileCompleted: boolean;
  profileModalOpen: boolean;
  pendingResetToken: string | null;
  authNotice: string | null;
  hasOnboarded: boolean;
  coupleCode: string;
  vigiliaReminded: boolean;
  isHostsLiveNow: boolean;
  liveNowTitle: string;
  coupleLetters: CoupleLetter[];
  prayerRequests: PrayerRequest[];
  journalNotes: JournalNote[];
  // Notifications state
  notifications: AppNotification[];
  unreadNotificationsCount: number;
  notificationPrefs: NotificationPrefs;
  activeBannerNotification: AppNotification | null;
  notificationsModalOpen: boolean;
  // Player state
  channelEpisodes: EpisodeItem[];
  currentEpisode: EpisodeItem;
  isPlaying: boolean;
  playerMode: 'audio' | 'video';
  playbackSpeed: number;
  offlineIds: string[];
  // Modals visibility
  devotionalModalOpen: boolean;
  playerModalOpen: boolean;
  sosModalOpen: boolean;
  // Actions
  finishSplash: () => void;
  replaySplash: () => void;
  loginWithAccount: (name: string, email: string) => void;
  completeAuthSession: (token: string, user: AuthUser) => void;
  saveUserProfile: (payload: ProfileUpdatePayload) => Promise<void>;
  setProfileModalOpen: (open: boolean) => void;
  setPendingResetToken: (token: string | null) => void;
  clearAuthNotice: () => void;
  logout: () => void;
  setPersona: (p: PersonaKey) => void;
  completeOnboarding: () => void;
  reopenOnboarding: () => void;
  toggleVigiliaReminder: () => void;
  sendCoupleLetter: (title: string, body: string) => void;
  togglePrayedFor: (id: string) => void;
  addPrayerRequest: (text: string, isAnonymous: boolean) => void;
  addJournalNote: (type: JournalNote['type'], source: string, text: string) => void;
  openEpisode: (ep: EpisodeItem) => void;
  openEpisodeById: (id: string) => void;
  togglePlay: () => void;
  setPlayerMode: (m: 'audio' | 'video') => void;
  cycleSpeed: () => void;
  toggleOffline: (id: string) => void;
  setDevotionalModalOpen: (open: boolean) => void;
  setPlayerModalOpen: (open: boolean) => void;
  setSosModalOpen: (open: boolean) => void;
  // Notification Actions
  setNotificationsModalOpen: (open: boolean) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  toggleNotificationReminder: (id: string) => void;
  updateNotificationPref: (key: keyof NotificationPrefs, value: boolean) => void;
  pushNotification: (notif: Omit<AppNotification, 'id' | 'createdAtLabel' | 'read'>) => void;
  dismissBannerNotification: () => void;
  simulateHostsGoingLive: () => void;
  simulateCustomNotification: (title: string, body: string) => void;
}

const STORAGE_PERSONA = '@carta_aberta:persona';
const STORAGE_ONBOARDED = '@carta_aberta:onboarded';
const STORAGE_AUTH = '@carta_aberta:auth';
const STORAGE_JWT = '@carta_aberta:jwt';
const STORAGE_USER_NAME = '@carta_aberta:user_name';
const STORAGE_USER_EMAIL = '@carta_aberta:user_email';
const STORAGE_USER_PROFILE = '@carta_aberta:user_profile';
const STORAGE_NOTES = '@carta_aberta:notes';
const STORAGE_NOTIF_PREFS = '@carta_aberta:notif_prefs';

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [userName, setUserName] = useState<string>('');
  const [userEmail, setUserEmail] = useState<string>('');
  const [userProvider, setUserProvider] = useState<string>('email');
  const [userAvatarUrl, setUserAvatarUrl] = useState<string>('');
  const [userGender, setUserGender] = useState<GenderKey>('');
  const [userMaritalStatus, setUserMaritalStatus] = useState<MaritalStatusKey>('');
  const [userWhatsapp, setUserWhatsapp] = useState<string>('');
  const [userWhatsappOptIn, setUserWhatsappOptIn] = useState<boolean>(true);
  const [userCity, setUserCity] = useState<string>('');
  const [profileModalOpen, setProfileModalOpen] = useState<boolean>(false);
  const [pendingResetToken, setPendingResetToken] = useState<string | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [persona, setPersonaState] = useState<PersonaKey>('casal');
  const [hasOnboarded, setHasOnboarded] = useState<boolean>(false);
  const [vigiliaReminded, setVigiliaReminded] = useState<boolean>(false);
  const [isHostsLiveNow, setIsHostsLiveNow] = useState<boolean>(false);
  const [liveNowTitle, setLiveNowTitle] = useState<string>(
    'Live de Oração: Buscando Deus na Madrugada — Lucas 4'
  );

  const [coupleLetters, setCoupleLetters] = useState<CoupleLetter[]>(INITIAL_COUPLE_LETTERS);
  const [prayerRequests, setPrayerRequests] = useState<PrayerRequest[]>(INITIAL_PRAYER_REQUESTS);
  const [journalNotes, setJournalNotes] = useState<JournalNote[]>(INITIAL_JOURNAL_NOTES);

  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const [notificationPrefs, setNotificationPrefs] = useState<NotificationPrefs>({
    liveOnline: true,
    liveScheduled: true,
    customMessages: true,
  });
  const [activeBannerNotification, setActiveBannerNotification] =
    useState<AppNotification | null>(null);
  const [notificationsModalOpen, setNotificationsModalOpen] = useState<boolean>(false);

  const [channelEpisodes, setChannelEpisodes] = useState<EpisodeItem[]>(EPISODES);
  const [currentEpisode, setCurrentEpisode] = useState<EpisodeItem>(EPISODES[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playerMode, setPlayerMode] = useState<'audio' | 'video'>('audio');
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [offlineIds, setOfflineIds] = useState<string[]>([]);

  const [devotionalModalOpen, setDevotionalModalOpen] = useState(false);
  const [playerModalOpen, setPlayerModalOpen] = useState(false);
  const [sosModalOpen, setSosModalOpen] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const savedPersona = await AsyncStorage.getItem(STORAGE_PERSONA);
        if (savedPersona === 'eles' || savedPersona === 'elas' || savedPersona === 'casal') {
          setPersonaState(savedPersona);
        }
        const onboarded = await AsyncStorage.getItem(STORAGE_ONBOARDED);
        if (onboarded === 'true') setHasOnboarded(true);

        const savedAuth = await AsyncStorage.getItem(STORAGE_AUTH);
        const savedJwt = await AsyncStorage.getItem(STORAGE_JWT);
        const savedUserName = await AsyncStorage.getItem(STORAGE_USER_NAME);
        const savedUserEmail = await AsyncStorage.getItem(STORAGE_USER_EMAIL);
        const savedProfileRaw = await AsyncStorage.getItem(STORAGE_USER_PROFILE);

        if (savedUserName) setUserName(savedUserName);
        if (savedUserEmail) setUserEmail(savedUserEmail);
        if (savedProfileRaw) {
          const p = JSON.parse(savedProfileRaw);
          if (p.avatarUrl) setUserAvatarUrl(p.avatarUrl);
          if (p.gender) setUserGender(p.gender);
          if (p.maritalStatus) setUserMaritalStatus(p.maritalStatus);
          if (p.whatsapp) setUserWhatsapp(p.whatsapp);
          if (typeof p.whatsappOptIn === 'boolean') setUserWhatsappOptIn(p.whatsappOptIn);
          if (p.city) setUserCity(p.city);
          if (p.provider) setUserProvider(p.provider);
        }
        if (savedJwt) {
          setAuthToken(savedJwt);
          // Sincroniza silenciosamente foto e dados do servidor
          apiGetMe(savedJwt)
            .then(({ user }) => hydrateUserFields(user))
            .catch(() => {});
        }
        if (savedAuth === 'true') setIsAuthenticated(true);

        // Detectar links de recadastro de senha (?reset_token=...) ou retorno OAuth (?oauth_token=...)
        if (Platform.OS === 'web' && typeof window !== 'undefined') {
          const params = new URLSearchParams(window.location.search);
          const resetToken = params.get('reset_token');
          const oauthToken = params.get('oauth_token');
          const oauthError = params.get('oauth_error');

          if (resetToken) {
            setPendingResetToken(resetToken);
            setIsAuthenticated(false);
            setShowSplash(false);
            window.history.replaceState({}, document.title, window.location.pathname);
          } else if (oauthToken) {
            try {
              const { user } = await apiGetMe(oauthToken);
              setAuthToken(oauthToken);
              hydrateUserFields(user);
              setIsAuthenticated(true);
              setShowSplash(false);
              AsyncStorage.setItem(STORAGE_JWT, oauthToken).catch(() => {});
              AsyncStorage.setItem(STORAGE_AUTH, 'true').catch(() => {});
            } catch {
              setAuthNotice('Não foi possível concluir o login social. Tente novamente.');
            }
            window.history.replaceState({}, document.title, window.location.pathname);
          } else if (oauthError) {
            const messages: Record<string, string> = {
              google_not_configured:
                'Login com Google pronto no servidor — falta preencher GOOGLE_CLIENT_ID e GOOGLE_CLIENT_SECRET no arquivo backend/.env da VPS.',
              facebook_not_configured:
                'Login com Facebook pronto no servidor — falta preencher FACEBOOK_APP_ID e FACEBOOK_APP_SECRET no arquivo backend/.env da VPS.',
              apple_not_configured:
                'Login com Apple pronto no servidor — requer APPLE_CLIENT_ID e domínio HTTPS no arquivo backend/.env da VPS.',
              google_cancelled: 'Login com Google cancelado.',
              facebook_cancelled: 'Login com Facebook cancelado.',
            };
            setAuthNotice(messages[oauthError] || 'Não foi possível concluir o login social.');
            setIsAuthenticated(false);
            setShowSplash(false);
            window.history.replaceState({}, document.title, window.location.pathname);
          }
        }

        const savedNotes = await AsyncStorage.getItem(STORAGE_NOTES);
        if (savedNotes) setJournalNotes(JSON.parse(savedNotes));

        const savedPrefs = await AsyncStorage.getItem(STORAGE_NOTIF_PREFS);
        if (savedPrefs) setNotificationPrefs(JSON.parse(savedPrefs));
      } catch {
        // Segue com estado inicial curado
      }
    })();
    // Busca automaticamente vídeos reais + capas HD do canal @cartabertacast
    fetchChannelEpisodes()
      .then(list => {
        if (list.length > 0) {
          setChannelEpisodes(list);
          setCurrentEpisode(prev => (prev.id === EPISODES[0].id ? list[0] : prev));
        }
      })
      .catch(() => {});
  }, []);

  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  const finishSplash = () => setShowSplash(false);
  const replaySplash = () => setShowSplash(true);

  const loginWithAccount = (name: string, email: string) => {
    setIsAuthenticated(true);
    AsyncStorage.setItem(STORAGE_AUTH, 'true').catch(() => {});
    if (name.trim()) {
      setUserName(name.trim());
      AsyncStorage.setItem(STORAGE_USER_NAME, name.trim()).catch(() => {});
    }
    if (email.trim()) {
      setUserEmail(email.trim());
      AsyncStorage.setItem(STORAGE_USER_EMAIL, email.trim()).catch(() => {});
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  };

  const hydrateUserFields = (user: AuthUser) => {
    if (user.name) setUserName(user.name);
    if (user.email) setUserEmail(user.email);
    if (user.provider) setUserProvider(user.provider);
    if (typeof user.avatarUrl === 'string') setUserAvatarUrl(user.avatarUrl);
    if (typeof user.gender === 'string') setUserGender(user.gender);
    if (typeof user.maritalStatus === 'string') setUserMaritalStatus(user.maritalStatus);
    if (typeof user.whatsapp === 'string') setUserWhatsapp(user.whatsapp);
    if (typeof user.whatsappOptIn === 'boolean') setUserWhatsappOptIn(user.whatsappOptIn);
    if (typeof user.city === 'string') setUserCity(user.city);

    // Se o usuário já informou o sexo e não escolheu manualmente "casal", alinha a trilha
    if (user.gender === 'feminino' && user.maritalStatus !== 'casado') {
      setPersonaState('elas');
    } else if (user.gender === 'masculino' && user.maritalStatus !== 'casado') {
      setPersonaState('eles');
    }

    AsyncStorage.setItem(STORAGE_USER_NAME, user.name || '').catch(() => {});
    AsyncStorage.setItem(STORAGE_USER_EMAIL, user.email || '').catch(() => {});
    AsyncStorage.setItem(
      STORAGE_USER_PROFILE,
      JSON.stringify({
        avatarUrl: user.avatarUrl || '',
        gender: user.gender || '',
        maritalStatus: user.maritalStatus || '',
        whatsapp: user.whatsapp || '',
        whatsappOptIn: Boolean(user.whatsappOptIn),
        city: user.city || '',
        provider: user.provider || 'email',
      })
    ).catch(() => {});
  };

  const completeAuthSession = (token: string, user: AuthUser) => {
    setAuthToken(token);
    hydrateUserFields(user);
    setIsAuthenticated(true);
    setAuthNotice(null);
    AsyncStorage.setItem(STORAGE_JWT, token).catch(() => {});
    AsyncStorage.setItem(STORAGE_AUTH, 'true').catch(() => {});
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  };

  const saveUserProfile = async (payload: ProfileUpdatePayload) => {
    if (authToken) {
      const { user } = await apiUpdateProfile(authToken, payload);
      hydrateUserFields(user);
    } else {
      hydrateUserFields({
        id: 'local',
        name: payload.name ?? userName,
        email: userEmail,
        provider: userProvider,
        avatarUrl: payload.avatarUrl ?? userAvatarUrl,
        gender: payload.gender ?? userGender,
        maritalStatus: payload.maritalStatus ?? userMaritalStatus,
        whatsapp: payload.whatsapp ?? userWhatsapp,
        whatsappOptIn: payload.whatsappOptIn ?? userWhatsappOptIn,
        city: payload.city ?? userCity,
      });
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  };

  const profileCompleted = Boolean(userGender && userWhatsapp);

  const clearAuthNotice = () => setAuthNotice(null);

  const logout = () => {
    setIsAuthenticated(false);
    setAuthToken(null);
    setShowSplash(true);
    AsyncStorage.setItem(STORAGE_AUTH, 'false').catch(() => {});
    AsyncStorage.removeItem(STORAGE_JWT).catch(() => {});
  };

  const setPersona = (p: PersonaKey) => {
    setPersonaState(p);
    AsyncStorage.setItem(STORAGE_PERSONA, p).catch(() => {});
  };

  const completeOnboarding = () => {
    setHasOnboarded(true);
    AsyncStorage.setItem(STORAGE_ONBOARDED, 'true').catch(() => {});
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  };

  const reopenOnboarding = () => setHasOnboarded(false);

  const toggleVigiliaReminder = () => {
    setVigiliaReminded(prev => !prev);
    Haptics.selectionAsync().catch(() => {});
  };

  const sendCoupleLetter = (title: string, body: string) => {
    if (!body.trim()) return;
    const next: CoupleLetter = {
      id: String(Date.now()),
      title: title.trim() || 'Carta Aberta de Hoje ♥',
      body: body.trim(),
      from: persona === 'elas' ? 'Mariana para Lucas' : 'Lucas para Mariana',
      date: 'Agora mesmo',
    };
    setCoupleLetters(prev => [next, ...prev]);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  };

  const togglePrayedFor = (id: string) => {
    setPrayerRequests(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, prayed: !item.prayed, count: item.count + (item.prayed ? -1 : 1) }
          : item
      )
    );
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
  };

  const addPrayerRequest = (text: string, isAnonymous: boolean) => {
    if (!text.trim()) return;
    const author = isAnonymous
      ? 'Anônimo'
      : persona === 'eles'
      ? 'Rafael'
      : persona === 'elas'
      ? 'Camila'
      : 'Lucas & Mariana';
    const next: PrayerRequest = {
      id: String(Date.now()),
      author,
      tag: 'Oração',
      track: 'vigilia',
      text: text.trim(),
      count: 1,
      prayed: true,
    };
    setPrayerRequests(prev => [next, ...prev]);
  };

  const addJournalNote = (type: JournalNote['type'], source: string, text: string) => {
    if (!text.trim()) return;
    const next: JournalNote = {
      id: String(Date.now()),
      type,
      date: 'Agora mesmo',
      source,
      text: text.trim(),
    };
    setJournalNotes(prev => {
      const updated = [next, ...prev];
      AsyncStorage.setItem(STORAGE_NOTES, JSON.stringify(updated)).catch(() => {});
      return updated;
    });
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  };

  const openEpisode = (ep: EpisodeItem) => {
    setCurrentEpisode(ep);
    setIsPlaying(true);
    setPlayerModalOpen(true);
  };

  const openEpisodeById = (id: string) => {
    const found = EPISODES.find(e => e.id === id) || EPISODES[0];
    openEpisode(found);
  };

  const togglePlay = () => setIsPlaying(prev => !prev);

  const cycleSpeed = () => {
    const speeds = [1, 1.25, 1.5, 2];
    setPlaybackSpeed(prev => speeds[(speeds.indexOf(prev) + 1) % speeds.length]);
  };

  const toggleOffline = (id: string) => {
    setOfflineIds(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
  };

  // Notification Actions
  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const toggleNotificationReminder = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, reminderSet: !n.reminderSet, read: true } : n))
    );
    Haptics.selectionAsync().catch(() => {});
  };

  const updateNotificationPref = (key: keyof NotificationPrefs, value: boolean) => {
    setNotificationPrefs(prev => {
      const updated = { ...prev, [key]: value };
      AsyncStorage.setItem(STORAGE_NOTIF_PREFS, JSON.stringify(updated)).catch(() => {});
      return updated;
    });
  };

  const pushNotification = (notif: Omit<AppNotification, 'id' | 'createdAtLabel' | 'read'>) => {
    const created: AppNotification = {
      ...notif,
      id: `notif-${Date.now()}`,
      createdAtLabel: 'Agora mesmo',
      read: false,
    };
    setNotifications(prev => [created, ...prev]);
    setActiveBannerNotification(created);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  };

  const dismissBannerNotification = () => setActiveBannerNotification(null);

  const simulateHostsGoingLive = () => {
    setIsHostsLiveNow(true);
    const title = '🔴 Rai & Lu estão AO VIVO agora!';
    setLiveNowTitle('Live de Oração ao Vivo — Venha orar conosco agora');
    pushNotification({
      kind: 'live_now',
      title,
      body: '“Antes de começarmos, vamos orar!” Clique para entrar na transmissão ao vivo no canal @cartabertacast.',
      audience: 'all',
      actionLabel: 'Assistir ao vivo',
      actionType: 'open_youtube',
      actionTarget: 'https://www.youtube.com/@cartabertacast/streams',
    });
  };

  const simulateCustomNotification = (title: string, body: string) => {
    pushNotification({
      kind: 'custom',
      title: title.trim() || 'Mensagem do Rai & da Lu ♥',
      body: body.trim(),
      audience: 'all',
      actionLabel: 'Abrir Momento Diário',
      actionType: 'open_devotional',
    });
  };

  return (
    <AppContext.Provider
      value={{
        persona,
        showSplash,
        isAuthenticated,
        authToken,
        userName,
        userEmail,
        userProvider,
        userAvatarUrl,
        userGender,
        userMaritalStatus,
        userWhatsapp,
        userWhatsappOptIn,
        userCity,
        profileCompleted,
        profileModalOpen,
        pendingResetToken,
        authNotice,
        hasOnboarded,
        coupleCode: 'CARTA-412',
        vigiliaReminded,
        isHostsLiveNow,
        liveNowTitle,
        coupleLetters,
        prayerRequests,
        journalNotes,
        notifications,
        unreadNotificationsCount,
        notificationPrefs,
        activeBannerNotification,
        notificationsModalOpen,
        channelEpisodes,
        currentEpisode,
        isPlaying,
        playerMode,
        playbackSpeed,
        offlineIds,
        devotionalModalOpen,
        playerModalOpen,
        sosModalOpen,
        finishSplash,
        replaySplash,
        loginWithAccount,
        completeAuthSession,
        saveUserProfile,
        setProfileModalOpen,
        setPendingResetToken,
        clearAuthNotice,
        logout,
        setPersona,
        completeOnboarding,
        reopenOnboarding,
        toggleVigiliaReminder,
        sendCoupleLetter,
        togglePrayedFor,
        addPrayerRequest,
        addJournalNote,
        openEpisode,
        openEpisodeById,
        togglePlay,
        setPlayerMode,
        cycleSpeed,
        toggleOffline,
        setDevotionalModalOpen,
        setPlayerModalOpen,
        setSosModalOpen,
        setNotificationsModalOpen,
        markNotificationRead,
        markAllNotificationsRead,
        toggleNotificationReminder,
        updateNotificationPref,
        pushNotification,
        dismissBannerNotification,
        simulateHostsGoingLive,
        simulateCustomNotification,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp precisa estar dentro de AppProvider');
  return ctx;
}
