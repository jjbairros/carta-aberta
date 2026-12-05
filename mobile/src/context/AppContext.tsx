import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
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
  apiAddCoupleGoal,
  apiCreateCouple,
  apiCreatePrayer,
  apiCreateQuestion,
  apiCreateTestimony,
  apiGetActivePoll,
  apiGetCoupleState,
  apiGetLiveStatus,
  apiGetNotifications,
  apiGetPrayers,
  apiGetQuestions,
  apiGetTestimonies,
  apiGetUserProgress,
  apiJoinCouple,
  apiMarkCoupleDevotionalDone,
  apiSaveUserProgress,
  apiSendCoupleLetter,
  apiToggleCoupleGoalAnswer,
  apiTogglePrayerCount,
  apiToggleTestimonyAmen,
  apiVotePoll,
  CoupleGoalItem,
  CoupleSpaceState,
  FastingLogItem,
  HighlightedVerseItem,
  PollItem,
  QuestionItem,
  TestimonyItem,
  UserProgressData,
} from '../services/communityService';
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

export interface VerseCardPayload {
  quote: string;
  refLabel: string;
  subtitle?: string;
}

export interface DailyPillarsState {
  date: string;
  word: boolean;
  fast: boolean;
  prayer: boolean;
  streak: number;
}

export interface ActiveFastState {
  id: string;
  typeLabel: string;
  purpose: string;
  startedAt: number;
  targetHours: number;
}

interface AppContextValue {
  persona: PersonaKey;
  showSplash: boolean;
  isAuthenticated: boolean;
  authToken: string | null;
  userId: string;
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
  coupleSpace: CoupleSpaceState | null;
  coupleGoals: CoupleGoalItem[];
  vigiliaReminded: boolean;
  isHostsLiveNow: boolean;
  liveNowTitle: string;
  liveNowUrl: string;
  coupleLetters: CoupleLetter[];
  prayerRequests: PrayerRequest[];
  testimonies: TestimonyItem[];
  questions: QuestionItem[];
  activePoll: PollItem | null;
  journalNotes: JournalNote[];
  // Progresso pessoal (0 hospedagem de mídia)
  watchedEpisodeIds: string[];
  favoriteEpisodeIds: string[];
  planCheckins: Record<string, number[]>;
  fastingLogs: FastingLogItem[];
  highlightedVerses: HighlightedVerseItem[];
  // Os 3 Pilares da Base (Palavra · Jejum · Oração)
  dailyPillars: DailyPillarsState;
  activeFast: ActiveFastState | null;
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
  verseCardData: VerseCardPayload | null;
  communityModalTab: 'testimonies' | 'questions' | null;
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
  // Casal conectado
  createCoupleCode: () => Promise<void>;
  joinCoupleCode: (code: string) => Promise<void>;
  sendCoupleLetter: (title: string, body: string) => void;
  addCoupleGoal: (text: string) => void;
  toggleCoupleGoalAnswered: (goalId: string) => void;
  markCoupleDevotionalDone: () => void;
  // Comunidade real
  togglePrayedFor: (id: string) => void;
  addPrayerRequest: (text: string, isAnonymous: boolean) => void;
  addTestimony: (text: string, isAnonymous: boolean) => Promise<void>;
  toggleTestimonyAmen: (id: string) => void;
  addQuestion: (category: 'eles' | 'elas' | 'casal', text: string, isAnonymous: boolean) => Promise<void>;
  voteInPoll: (optionId: string) => Promise<void>;
  // Progresso, Planos, Jejum, Grifos e Cartões
  toggleWatchedEpisode: (id: string) => void;
  toggleFavoriteEpisode: (id: string) => void;
  togglePlanDay: (planId: string, day: number) => void;
  addFastingLog: (purpose: string, period: string) => void;
  toggleDailyPillar: (pillar: 'word' | 'fast' | 'prayer') => void;
  markDailyPillar: (pillar: 'word' | 'fast' | 'prayer') => void;
  startActiveFast: (typeLabel: string, purpose: string, targetHours: number) => void;
  finishActiveFast: () => void;
  cancelActiveFast: () => void;
  toggleHighlightVerse: (ref: string, text: string) => boolean;
  openVerseCard: (payload: VerseCardPayload) => void;
  closeVerseCard: () => void;
  setCommunityModalTab: (tab: 'testimonies' | 'questions' | null) => void;
  // Diário e Player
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
const STORAGE_PROGRESS = '@carta_aberta:progress';
const STORAGE_CLIENT_ID = '@carta_aberta:client_id';
const STORAGE_PILLARS = '@carta_aberta:daily_pillars';
const STORAGE_ACTIVE_FAST = '@carta_aberta:active_fast';

function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

const INITIAL_GOALS: CoupleGoalItem[] = [
  {
    id: 'goal-seed-1',
    text: 'Orar de mãos dadas à mesa 3 vezes esta semana',
    answered: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'goal-seed-2',
    text: 'Sabedoria e paz nas decisões financeiras da família',
    answered: false,
    createdAt: new Date().toISOString(),
  },
];

const INITIAL_TESTIMONIES: TestimonyItem[] = [
  {
    id: 'ts-local-1',
    author: 'Camila & Rodrigo',
    text: 'Depois do episódio Juntos no Altar, voltamos a orar de mãos dadas toda noite antes de dormir. A paz voltou para a nossa casa!',
    featuredByHosts: true,
    amens: 27,
    amened: false,
    createdAtLabel: 'Recente',
  },
];

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [userId, setUserId] = useState<string>('');
  const [clientId, setClientId] = useState<string>('guest-local');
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
  const [liveNowUrl, setLiveNowUrl] = useState<string>(
    'https://www.youtube.com/@cartabertacast/streams'
  );

  const [coupleSpace, setCoupleSpace] = useState<CoupleSpaceState | null>(null);
  const [coupleGoals, setCoupleGoals] = useState<CoupleGoalItem[]>(INITIAL_GOALS);
  const [coupleLetters, setCoupleLetters] = useState<CoupleLetter[]>(INITIAL_COUPLE_LETTERS);
  const [prayerRequests, setPrayerRequests] = useState<PrayerRequest[]>(INITIAL_PRAYER_REQUESTS);
  const [testimonies, setTestimonies] = useState<TestimonyItem[]>(INITIAL_TESTIMONIES);
  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [activePoll, setActivePoll] = useState<PollItem | null>(null);
  const [journalNotes, setJournalNotes] = useState<JournalNote[]>(INITIAL_JOURNAL_NOTES);

  // Progresso do usuário
  const [watchedEpisodeIds, setWatchedEpisodeIds] = useState<string[]>([]);
  const [favoriteEpisodeIds, setFavoriteEpisodeIds] = useState<string[]>([]);
  const [planCheckins, setPlanCheckins] = useState<Record<string, number[]>>({
    'plan-eles-21': [1, 2],
    'plan-elas-14': [1],
    'plan-casal-21': [1, 2, 3],
  });
  const [fastingLogs, setFastingLogs] = useState<FastingLogItem[]>([]);
  const [highlightedVerses, setHighlightedVerses] = useState<HighlightedVerseItem[]>([]);
  const [dailyPillars, setDailyPillars] = useState<DailyPillarsState>({
    date: getTodayKey(),
    word: false,
    fast: false,
    prayer: false,
    streak: 1,
  });
  const [activeFast, setActiveFast] = useState<ActiveFastState | null>(null);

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
  const [verseCardData, setVerseCardData] = useState<VerseCardPayload | null>(null);
  const [communityModalTab, setCommunityModalTab] = useState<'testimonies' | 'questions' | null>(null);

  const authTokenRef = useRef<string | null>(null);
  authTokenRef.current = authToken;

  const persistProgress = (next: UserProgressData) => {
    AsyncStorage.setItem(STORAGE_PROGRESS, JSON.stringify(next)).catch(() => {});
    if (authTokenRef.current) {
      apiSaveUserProgress(authTokenRef.current, next).catch(() => {});
    }
  };

  const syncCommunityFromServer = async (token?: string | null, cid?: string) => {
    const voter = cid || clientId;
    apiGetLiveStatus()
      .then(st => {
        setIsHostsLiveNow(Boolean(st.isLiveNow));
        if (st.title) setLiveNowTitle(st.title);
        if (st.liveUrl) setLiveNowUrl(st.liveUrl);
      })
      .catch(() => {});

    apiGetNotifications()
      .then(({ notifications: list }) => {
        if (Array.isArray(list) && list.length > 0) {
          setNotifications(
            list.map(n => ({
              id: n.id,
              kind: n.kind || 'custom',
              title: n.title,
              body: n.body,
              createdAtLabel: n.createdAtLabel || 'Recente',
              audience: n.audience || 'all',
              read: false,
              actionLabel: n.actionLabel,
              actionType: n.actionType,
              actionTarget: n.actionTarget,
              scheduledFor: n.scheduledFor,
            }))
          );
        }
      })
      .catch(() => {});

    apiGetPrayers(token)
      .then(({ prayers }) => {
        if (Array.isArray(prayers) && prayers.length > 0) setPrayerRequests(prayers);
      })
      .catch(() => {});

    apiGetTestimonies(token)
      .then(({ testimonies: items }) => {
        if (Array.isArray(items) && items.length > 0) setTestimonies(items);
      })
      .catch(() => {});

    apiGetQuestions()
      .then(({ questions: items }) => {
        if (Array.isArray(items)) setQuestions(items);
      })
      .catch(() => {});

    apiGetActivePoll(voter, token)
      .then(({ poll }) => setActivePoll(poll))
      .catch(() => {});

    if (token) {
      apiGetUserProgress(token)
        .then(({ progress }) => {
          if (progress) {
            if (Array.isArray(progress.watchedEpisodeIds)) setWatchedEpisodeIds(progress.watchedEpisodeIds);
            if (Array.isArray(progress.favoriteEpisodeIds)) setFavoriteEpisodeIds(progress.favoriteEpisodeIds);
            if (progress.planCheckins && Object.keys(progress.planCheckins).length > 0) {
              setPlanCheckins(progress.planCheckins);
            }
            if (Array.isArray(progress.fastingLogs)) setFastingLogs(progress.fastingLogs);
            if (Array.isArray(progress.highlightedVerses)) setHighlightedVerses(progress.highlightedVerses);
          }
        })
        .catch(() => {});

      apiGetCoupleState(token)
        .then(({ couple }) => {
          if (couple) {
            setCoupleSpace(couple);
            if (Array.isArray(couple.letters) && couple.letters.length > 0) {
              setCoupleLetters(couple.letters);
            }
            if (Array.isArray(couple.goals)) {
              setCoupleGoals(couple.goals);
            }
          }
        })
        .catch(() => {});
    }
  };

  useEffect(() => {
    (async () => {
      let resolvedClientId = 'guest-local';
      let resolvedToken: string | null = null;
      try {
        let savedCid = await AsyncStorage.getItem(STORAGE_CLIENT_ID);
        if (!savedCid) {
          savedCid = `cid-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
          await AsyncStorage.setItem(STORAGE_CLIENT_ID, savedCid);
        }
        resolvedClientId = savedCid;
        setClientId(savedCid);

        const savedPersona = await AsyncStorage.getItem(STORAGE_PERSONA);
        if (savedPersona === 'eles' || savedPersona === 'elas' || savedPersona === 'casal') {
          setPersonaState(savedPersona);
        }
        const onboarded = await AsyncStorage.getItem(STORAGE_ONBOARDED);
        if (onboarded === 'true') setHasOnboarded(true);

        const savedProgressRaw = await AsyncStorage.getItem(STORAGE_PROGRESS);
        if (savedProgressRaw) {
          const pr: Partial<UserProgressData> = JSON.parse(savedProgressRaw);
          if (Array.isArray(pr.watchedEpisodeIds)) setWatchedEpisodeIds(pr.watchedEpisodeIds);
          if (Array.isArray(pr.favoriteEpisodeIds)) setFavoriteEpisodeIds(pr.favoriteEpisodeIds);
          if (pr.planCheckins) setPlanCheckins(pr.planCheckins);
          if (Array.isArray(pr.fastingLogs)) setFastingLogs(pr.fastingLogs);
          if (Array.isArray(pr.highlightedVerses)) setHighlightedVerses(pr.highlightedVerses);
        }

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
          resolvedToken = savedJwt;
          setAuthToken(savedJwt);
          apiGetMe(savedJwt)
            .then(({ user }) => hydrateUserFields(user))
            .catch(() => {});
        }
        if (savedAuth === 'true') setIsAuthenticated(true);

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
              resolvedToken = oauthToken;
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
              google_not_configured: 'Login com Google não configurado no servidor.',
              facebook_not_configured: 'Login com Facebook pronto — falta preencher credenciais Meta no servidor.',
              apple_not_configured: 'Login com Apple requer APPLE_CLIENT_ID no servidor.',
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

        const savedPillarsRaw = await AsyncStorage.getItem(STORAGE_PILLARS);
        if (savedPillarsRaw) {
          const parsed: DailyPillarsState = JSON.parse(savedPillarsRaw);
          const today = getTodayKey();
          if (parsed.date === today) {
            setDailyPillars(parsed);
          } else {
            const hadAnyYesterday = parsed.word || parsed.fast || parsed.prayer;
            setDailyPillars({
              date: today,
              word: false,
              fast: false,
              prayer: false,
              streak: hadAnyYesterday ? (parsed.streak || 1) + 1 : 1,
            });
          }
        }

        const savedFastRaw = await AsyncStorage.getItem(STORAGE_ACTIVE_FAST);
        if (savedFastRaw) {
          setActiveFast(JSON.parse(savedFastRaw));
        }
      } catch {
        // Segue com estado inicial
      }
      syncCommunityFromServer(resolvedToken, resolvedClientId);
    })();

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
    if (user.id) setUserId(user.id);
    if (user.name) setUserName(user.name);
    if (user.email) setUserEmail(user.email);
    if (user.provider) setUserProvider(user.provider);
    if (typeof user.avatarUrl === 'string') setUserAvatarUrl(user.avatarUrl);
    if (typeof user.gender === 'string') setUserGender(user.gender);
    if (typeof user.maritalStatus === 'string') setUserMaritalStatus(user.maritalStatus);
    if (typeof user.whatsapp === 'string') setUserWhatsapp(user.whatsapp);
    if (typeof user.whatsappOptIn === 'boolean') setUserWhatsappOptIn(user.whatsappOptIn);
    if (typeof user.city === 'string') setUserCity(user.city);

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
    syncCommunityFromServer(token, clientId);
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
    setCoupleSpace(null);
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

  // ==================== CASAL CONECTADO ====================
  const createCoupleCode = async () => {
    if (authToken) {
      const { couple } = await apiCreateCouple(authToken);
      setCoupleSpace(couple);
      if (couple.goals) setCoupleGoals(couple.goals);
      if (couple.letters?.length) setCoupleLetters(couple.letters);
    } else {
      const localCode = `CARTA-${Math.floor(1000 + Math.random() * 8999)}`;
      setCoupleSpace({
        code: localCode,
        memberIds: ['local'],
        memberNames: { local: userName || 'Você' },
        lastDevotionalDateByUser: {},
        letters: coupleLetters,
        goals: coupleGoals,
      });
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  };

  const joinCoupleCode = async (code: string) => {
    if (!authToken) {
      throw new Error('Entre com sua conta para parear o código com seu cônjuge em tempo real.');
    }
    const { couple } = await apiJoinCouple(authToken, code);
    setCoupleSpace(couple);
    if (couple.goals) setCoupleGoals(couple.goals);
    if (couple.letters?.length) setCoupleLetters(couple.letters);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  };

  const markCoupleDevotionalDone = () => {
    markDailyPillar('word');
    if (authToken) {
      apiMarkCoupleDevotionalDone(authToken)
        .then(({ couple }) => {
          if (couple) setCoupleSpace(couple);
        })
        .catch(() => {});
    }
  };

  const sendCoupleLetter = (title: string, body: string) => {
    if (!body.trim()) return;
    const next: CoupleLetter = {
      id: String(Date.now()),
      title: title.trim() || 'Carta Aberta de Hoje ♥',
      body: body.trim(),
      from: userName || (persona === 'elas' ? 'Mariana' : 'Lucas'),
      date: 'Agora mesmo',
    };
    setCoupleLetters(prev => [next, ...prev]);
    if (authToken) {
      apiSendCoupleLetter(authToken, next.title, next.body)
        .then(({ couple }) => {
          setCoupleSpace(couple);
          if (couple.letters?.length) setCoupleLetters(couple.letters);
        })
        .catch(() => {});
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  };

  const addCoupleGoal = (text: string) => {
    if (!text.trim()) return;
    const optimistic: CoupleGoalItem = {
      id: `goal-${Date.now()}`,
      text: text.trim(),
      answered: false,
      createdAt: new Date().toISOString(),
    };
    setCoupleGoals(prev => [optimistic, ...prev]);
    if (authToken) {
      apiAddCoupleGoal(authToken, text.trim())
        .then(({ couple }) => {
          setCoupleSpace(couple);
          if (couple.goals) setCoupleGoals(couple.goals);
        })
        .catch(() => {});
    }
    Haptics.selectionAsync().catch(() => {});
  };

  const toggleCoupleGoalAnswered = (goalId: string) => {
    const target = coupleGoals.find(g => g.id === goalId);
    const becomingAnswered = target ? !target.answered : false;
    setCoupleGoals(prev =>
      prev.map(g =>
        g.id === goalId
          ? { ...g, answered: !g.answered, answeredAt: !g.answered ? new Date().toISOString() : undefined }
          : g
      )
    );
    if (becomingAnswered && target) {
      addJournalNote(
        'Memória de Betel',
        'Oração Respondida · Altar da Família',
        `✨ Deus respondeu nossa oração: “${target.text}”. Louvado seja o Senhor!`
      );
    }
    if (authToken) {
      apiToggleCoupleGoalAnswer(authToken, goalId)
        .then(({ couple }) => {
          setCoupleSpace(couple);
          if (couple.goals) setCoupleGoals(couple.goals);
        })
        .catch(() => {});
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  };

  // ==================== COMUNIDADE REAL ====================
  const togglePrayedFor = (id: string) => {
    setPrayerRequests(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, prayed: !item.prayed, count: Math.max(0, item.count + (item.prayed ? -1 : 1)) }
          : item
      )
    );
    markDailyPillar('prayer');
    apiTogglePrayerCount(id, userId || clientId, authToken).catch(() => {});
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
  };

  const addPrayerRequest = (text: string, isAnonymous: boolean) => {
    if (!text.trim()) return;
    markDailyPillar('prayer');
    const author = isAnonymous ? 'Anônimo' : userName || 'Irmão(ã)';
    const optimistic: PrayerRequest = {
      id: `pr-local-${Date.now()}`,
      author,
      tag: 'Oração',
      track: persona === 'eles' ? 'eles' : persona === 'elas' ? 'elas' : 'casal',
      text: text.trim(),
      count: 1,
      prayed: true,
      createdAtLabel: 'Agora mesmo',
    };
    setPrayerRequests(prev => [optimistic, ...prev]);
    apiCreatePrayer(
      { text: text.trim(), isAnonymous, author, tag: 'Oração', track: optimistic.track },
      authToken
    )
      .then(({ prayer }) => {
        if (prayer) {
          setPrayerRequests(prev => [prayer, ...prev.filter(p => p.id !== optimistic.id)]);
        }
      })
      .catch(() => {});
  };

  const addTestimony = async (text: string, isAnonymous: boolean) => {
    if (!text.trim()) return;
    const author = isAnonymous ? 'Anônimo' : userName || 'Irmão(ã)';
    const optimistic: TestimonyItem = {
      id: `ts-local-${Date.now()}`,
      author,
      text: text.trim(),
      amens: 1,
      amened: true,
      createdAtLabel: 'Agora mesmo',
    };
    setTestimonies(prev => [optimistic, ...prev]);
    try {
      const { testimony } = await apiCreateTestimony({ text: text.trim(), isAnonymous, author }, authToken);
      if (testimony) {
        setTestimonies(prev => [testimony, ...prev.filter(t => t.id !== optimistic.id)]);
      }
    } catch {
      // mantém local
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  };

  const toggleTestimonyAmen = (id: string) => {
    setTestimonies(prev =>
      prev.map(t =>
        t.id === id
          ? { ...t, amened: !t.amened, amens: Math.max(0, t.amens + (t.amened ? -1 : 1)) }
          : t
      )
    );
    apiToggleTestimonyAmen(id, userId || clientId, authToken).catch(() => {});
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
  };

  const addQuestion = async (
    category: 'eles' | 'elas' | 'casal',
    text: string,
    isAnonymous: boolean
  ) => {
    if (!text.trim()) return;
    const author = isAnonymous ? 'Anônimo' : userName || 'Irmão(ã)';
    const optimistic: QuestionItem = {
      id: `q-local-${Date.now()}`,
      author,
      category,
      text: text.trim(),
      status: 'open',
      createdAtLabel: 'Agora mesmo',
    };
    setQuestions(prev => [optimistic, ...prev]);
    try {
      const { question } = await apiCreateQuestion(
        { category, text: text.trim(), isAnonymous, author },
        authToken
      );
      if (question) {
        setQuestions(prev => [question, ...prev.filter(q => q.id !== optimistic.id)]);
      }
    } catch {
      // mantém local
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  };

  const voteInPoll = async (optionId: string) => {
    if (!activePoll || activePoll.hasVoted) return;
    const optimistic: PollItem = {
      ...activePoll,
      hasVoted: true,
      totalVotes: activePoll.totalVotes + 1,
      options: activePoll.options.map(o =>
        o.id === optionId ? { ...o, votes: o.votes + 1 } : o
      ),
    };
    setActivePoll(optimistic);
    try {
      const { poll } = await apiVotePoll(activePoll.id, optionId, userId || clientId, authToken);
      if (poll) setActivePoll(poll);
    } catch {
      // mantém otimista
    }
    Haptics.selectionAsync().catch(() => {});
  };

  // ==================== PROGRESSO, PLANOS, JEJUM & GRIFOS ====================
  const toggleWatchedEpisode = (id: string) => {
    const nextWatched = watchedEpisodeIds.includes(id)
      ? watchedEpisodeIds.filter(x => x !== id)
      : [...watchedEpisodeIds, id];
    setWatchedEpisodeIds(nextWatched);
    persistProgress({
      watchedEpisodeIds: nextWatched,
      favoriteEpisodeIds,
      planCheckins,
      fastingLogs,
      highlightedVerses,
    });
    Haptics.selectionAsync().catch(() => {});
  };

  const toggleFavoriteEpisode = (id: string) => {
    const nextFavs = favoriteEpisodeIds.includes(id)
      ? favoriteEpisodeIds.filter(x => x !== id)
      : [...favoriteEpisodeIds, id];
    setFavoriteEpisodeIds(nextFavs);
    persistProgress({
      watchedEpisodeIds,
      favoriteEpisodeIds: nextFavs,
      planCheckins,
      fastingLogs,
      highlightedVerses,
    });
    Haptics.selectionAsync().catch(() => {});
  };

  const togglePlanDay = (planId: string, day: number) => {
    const currentDays = planCheckins[planId] || [];
    const nextDays = currentDays.includes(day)
      ? currentDays.filter(d => d !== day)
      : [...currentDays, day].sort((a, b) => a - b);
    const nextCheckins = { ...planCheckins, [planId]: nextDays };
    setPlanCheckins(nextCheckins);
    markDailyPillar('word');
    persistProgress({
      watchedEpisodeIds,
      favoriteEpisodeIds,
      planCheckins: nextCheckins,
      fastingLogs,
      highlightedVerses,
    });
    Haptics.selectionAsync().catch(() => {});
  };

  const addFastingLog = (purpose: string, period: string) => {
    if (!purpose.trim()) return;
    const item: FastingLogItem = {
      id: `fast-${Date.now()}`,
      purpose: purpose.trim(),
      period: period.trim() || '12 horas',
      date: new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }),
    };
    const nextLogs = [item, ...fastingLogs];
    setFastingLogs(nextLogs);
    markDailyPillar('fast');
    persistProgress({
      watchedEpisodeIds,
      favoriteEpisodeIds,
      planCheckins,
      fastingLogs: nextLogs,
      highlightedVerses,
    });
    addJournalNote(
      'Oração',
      `Entrega de Jejum · ${item.period}`,
      `Consagrei um propósito de jejum (${item.period}): ${item.purpose}`
    );
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  };

  const updatePillars = (updater: (prev: DailyPillarsState) => DailyPillarsState) => {
    setDailyPillars(prev => {
      const today = getTodayKey();
      const base =
        prev.date === today
          ? prev
          : { date: today, word: false, fast: false, prayer: false, streak: prev.streak || 1 };
      const next = updater(base);
      AsyncStorage.setItem(STORAGE_PILLARS, JSON.stringify(next)).catch(() => {});
      return next;
    });
  };

  const toggleDailyPillar = (pillar: 'word' | 'fast' | 'prayer') => {
    updatePillars(prev => ({ ...prev, [pillar]: !prev[pillar] }));
    Haptics.selectionAsync().catch(() => {});
  };

  const markDailyPillar = (pillar: 'word' | 'fast' | 'prayer') => {
    updatePillars(prev => (prev[pillar] ? prev : { ...prev, [pillar]: true }));
  };

  const startActiveFast = (typeLabel: string, purpose: string, targetHours: number) => {
    const next: ActiveFastState = {
      id: `af-${Date.now()}`,
      typeLabel,
      purpose: purpose.trim() || 'Busca de direção e paz para minha casa',
      startedAt: Date.now(),
      targetHours: Math.max(1, targetHours),
    };
    setActiveFast(next);
    AsyncStorage.setItem(STORAGE_ACTIVE_FAST, JSON.stringify(next)).catch(() => {});
    markDailyPillar('fast');
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  };

  const finishActiveFast = () => {
    if (!activeFast) return;
    const elapsedHours = Math.max(
      1,
      Math.round((Date.now() - activeFast.startedAt) / (1000 * 60 * 60))
    );
    addFastingLog(activeFast.purpose, `${activeFast.typeLabel} (${elapsedHours}h)`);
    setActiveFast(null);
    AsyncStorage.removeItem(STORAGE_ACTIVE_FAST).catch(() => {});
  };

  const cancelActiveFast = () => {
    setActiveFast(null);
    AsyncStorage.removeItem(STORAGE_ACTIVE_FAST).catch(() => {});
  };

  const toggleHighlightVerse = (ref: string, text: string): boolean => {
    const exists = highlightedVerses.some(v => v.ref === ref && v.text === text);
    let nextList: HighlightedVerseItem[];
    if (exists) {
      nextList = highlightedVerses.filter(v => !(v.ref === ref && v.text === text));
    } else {
      nextList = [
        { id: `hv-${Date.now()}`, ref, text, createdAt: new Date().toISOString() },
        ...highlightedVerses,
      ];
      addJournalNote('Reflexão', `💛 Versículo Grifado · ${ref}`, `${text} (${ref})`);
    }
    setHighlightedVerses(nextList);
    persistProgress({
      watchedEpisodeIds,
      favoriteEpisodeIds,
      planCheckins,
      fastingLogs,
      highlightedVerses: nextList,
    });
    Haptics.selectionAsync().catch(() => {});
    return !exists;
  };

  const openVerseCard = (payload: VerseCardPayload) => setVerseCardData(payload);
  const closeVerseCard = () => setVerseCardData(null);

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
    const found = channelEpisodes.find(e => e.id === id) || channelEpisodes[0];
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
    setLiveNowTitle('Live de Oração ao Vivo — Venha orar conosco agora');
    pushNotification({
      kind: 'live_now',
      title: '🔴 Rai & Lu estão AO VIVO agora!',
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
        userId,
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
        coupleCode: coupleSpace?.code || 'CARTA-412',
        coupleSpace,
        coupleGoals,
        vigiliaReminded,
        isHostsLiveNow,
        liveNowTitle,
        liveNowUrl,
        coupleLetters,
        prayerRequests,
        testimonies,
        questions,
        activePoll,
        journalNotes,
        watchedEpisodeIds,
        favoriteEpisodeIds,
        planCheckins,
        fastingLogs,
        highlightedVerses,
        dailyPillars,
        activeFast,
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
        verseCardData,
        communityModalTab,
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
        createCoupleCode,
        joinCoupleCode,
        sendCoupleLetter,
        addCoupleGoal,
        toggleCoupleGoalAnswered,
        markCoupleDevotionalDone,
        togglePrayedFor,
        addPrayerRequest,
        addTestimony,
        toggleTestimonyAmen,
        addQuestion,
        voteInPoll,
        toggleWatchedEpisode,
        toggleFavoriteEpisode,
        togglePlanDay,
        addFastingLog,
        toggleDailyPillar,
        markDailyPillar,
        startActiveFast,
        finishActiveFast,
        cancelActiveFast,
        toggleHighlightVerse,
        openVerseCard,
        closeVerseCard,
        setCommunityModalTab,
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
