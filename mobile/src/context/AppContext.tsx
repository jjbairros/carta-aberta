import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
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
  userName: string;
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
const STORAGE_USER_NAME = '@carta_aberta:user_name';
const STORAGE_NOTES = '@carta_aberta:notes';
const STORAGE_NOTIF_PREFS = '@carta_aberta:notif_prefs';

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [userName, setUserName] = useState<string>('');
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
        if (savedAuth === 'true') setIsAuthenticated(true);

        const savedUserName = await AsyncStorage.getItem(STORAGE_USER_NAME);
        if (savedUserName) setUserName(savedUserName);

        const savedNotes = await AsyncStorage.getItem(STORAGE_NOTES);
        if (savedNotes) setJournalNotes(JSON.parse(savedNotes));

        const savedPrefs = await AsyncStorage.getItem(STORAGE_NOTIF_PREFS);
        if (savedPrefs) setNotificationPrefs(JSON.parse(savedPrefs));
      } catch {
        // Segue com estado inicial curado
      }
    })();
  }, []);

  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  const finishSplash = () => setShowSplash(false);
  const replaySplash = () => setShowSplash(true);

  const loginWithAccount = (name: string, _email: string) => {
    setIsAuthenticated(true);
    AsyncStorage.setItem(STORAGE_AUTH, 'true').catch(() => {});
    if (name.trim()) {
      setUserName(name.trim());
      AsyncStorage.setItem(STORAGE_USER_NAME, name.trim()).catch(() => {});
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  };

  const logout = () => {
    setIsAuthenticated(false);
    setShowSplash(true);
    AsyncStorage.setItem(STORAGE_AUTH, 'false').catch(() => {});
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
        userName,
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
