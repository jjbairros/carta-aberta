import { getApiBaseUrl } from './authService';

export interface LiveStatusResponse {
  isLiveNow: boolean;
  title: string;
  videoId?: string;
  liveUrl: string;
  source?: string;
}

export interface FastingLogItem {
  id: string;
  purpose: string;
  period: string;
  date: string;
}

export interface HighlightedVerseItem {
  id: string;
  ref: string;
  text: string;
  createdAt: string;
}

export interface UserProgressData {
  watchedEpisodeIds: string[];
  favoriteEpisodeIds: string[];
  planCheckins: Record<string, number[]>;
  fastingLogs: FastingLogItem[];
  highlightedVerses: HighlightedVerseItem[];
}

export interface CoupleGoalItem {
  id: string;
  text: string;
  answered: boolean;
  answeredAt?: string;
  createdAt: string;
}

export interface CoupleLetterServer {
  id: string;
  title: string;
  body: string;
  from: string;
  date: string;
  createdAt?: string;
}

export interface CoupleSpaceState {
  code: string;
  memberIds: string[];
  memberNames: Record<string, string>;
  lastDevotionalDateByUser: Record<string, string>;
  letters: CoupleLetterServer[];
  goals: CoupleGoalItem[];
}

export interface TestimonyItem {
  id: string;
  author: string;
  text: string;
  featuredByHosts?: boolean;
  amens: number;
  amened?: boolean;
  createdAtLabel: string;
}

export interface QuestionItem {
  id: string;
  author: string;
  category: 'eles' | 'elas' | 'casal';
  text: string;
  status: 'open' | 'selected' | 'answered';
  createdAtLabel: string;
}

export interface PollOptionItem {
  id: string;
  label: string;
  votes: number;
}

export interface PollItem {
  id: string;
  question: string;
  options: PollOptionItem[];
  totalVotes: number;
  hasVoted: boolean;
}

async function apiJson<T>(
  path: string,
  options?: RequestInit,
  token?: string | null
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options?.headers as Record<string, string>) || {}),
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${getApiBaseUrl()}${path}`, {
    ...options,
    headers,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Erro ao comunicar com o servidor.');
  }
  return data as T;
}

export async function apiGetLiveStatus(): Promise<LiveStatusResponse> {
  return apiJson<LiveStatusResponse>('/api/youtube/live-status');
}

export async function apiGetUserProgress(token: string): Promise<{ progress: UserProgressData }> {
  return apiJson<{ progress: UserProgressData }>('/api/user/progress', undefined, token);
}

export async function apiSaveUserProgress(
  token: string,
  progress: Partial<UserProgressData>
): Promise<{ ok: boolean; progress: UserProgressData }> {
  return apiJson<{ ok: boolean; progress: UserProgressData }>(
    '/api/user/progress',
    { method: 'PUT', body: JSON.stringify(progress) },
    token
  );
}

export async function apiGetCoupleState(token: string): Promise<{ couple: CoupleSpaceState | null }> {
  return apiJson<{ couple: CoupleSpaceState | null }>('/api/couple/state', undefined, token);
}

export async function apiCreateCouple(token: string): Promise<{ ok: boolean; couple: CoupleSpaceState }> {
  return apiJson<{ ok: boolean; couple: CoupleSpaceState }>(
    '/api/couple/create',
    { method: 'POST', body: JSON.stringify({}) },
    token
  );
}

export async function apiJoinCouple(
  token: string,
  code: string
): Promise<{ ok: boolean; couple: CoupleSpaceState }> {
  return apiJson<{ ok: boolean; couple: CoupleSpaceState }>(
    '/api/couple/join',
    { method: 'POST', body: JSON.stringify({ code }) },
    token
  );
}

export async function apiMarkCoupleDevotionalDone(
  token: string
): Promise<{ ok: boolean; couple: CoupleSpaceState | null }> {
  return apiJson<{ ok: boolean; couple: CoupleSpaceState | null }>(
    '/api/couple/devotional-done',
    { method: 'POST', body: JSON.stringify({}) },
    token
  );
}

export async function apiSendCoupleLetter(
  token: string,
  title: string,
  body: string
): Promise<{ ok: boolean; couple: CoupleSpaceState }> {
  return apiJson<{ ok: boolean; couple: CoupleSpaceState }>(
    '/api/couple/letters',
    { method: 'POST', body: JSON.stringify({ title, body }) },
    token
  );
}

export async function apiAddCoupleGoal(
  token: string,
  text: string
): Promise<{ ok: boolean; couple: CoupleSpaceState }> {
  return apiJson<{ ok: boolean; couple: CoupleSpaceState }>(
    '/api/couple/goals',
    { method: 'POST', body: JSON.stringify({ text }) },
    token
  );
}

export async function apiToggleCoupleGoalAnswer(
  token: string,
  goalId: string
): Promise<{ ok: boolean; goal: CoupleGoalItem; couple: CoupleSpaceState }> {
  return apiJson<{ ok: boolean; goal: CoupleGoalItem; couple: CoupleSpaceState }>(
    `/api/couple/goals/${encodeURIComponent(goalId)}/answer`,
    { method: 'PATCH', body: JSON.stringify({}) },
    token
  );
}

export async function apiGetPrayers(token?: string | null) {
  return apiJson<{ prayers: any[] }>('/api/prayers', undefined, token);
}

export async function apiCreatePrayer(
  payload: { text: string; isAnonymous: boolean; author?: string; tag?: string; track?: string },
  token?: string | null
) {
  return apiJson<{ ok: boolean; prayer: any }>(
    '/api/prayers',
    { method: 'POST', body: JSON.stringify(payload) },
    token
  );
}

export async function apiTogglePrayerCount(id: string, clientId: string, token?: string | null) {
  return apiJson<{ ok: boolean; id: string; count: number; prayed: boolean }>(
    `/api/prayers/${encodeURIComponent(id)}/pray`,
    { method: 'POST', body: JSON.stringify({ clientId }) },
    token
  );
}

export async function apiGetTestimonies(token?: string | null) {
  return apiJson<{ testimonies: TestimonyItem[] }>('/api/testimonies', undefined, token);
}

export async function apiCreateTestimony(
  payload: { text: string; isAnonymous: boolean; author?: string },
  token?: string | null
) {
  return apiJson<{ ok: boolean; testimony: TestimonyItem }>(
    '/api/testimonies',
    { method: 'POST', body: JSON.stringify(payload) },
    token
  );
}

export async function apiToggleTestimonyAmen(id: string, clientId: string, token?: string | null) {
  return apiJson<{ ok: boolean; id: string; amens: number; amened: boolean }>(
    `/api/testimonies/${encodeURIComponent(id)}/amen`,
    { method: 'POST', body: JSON.stringify({ clientId }) },
    token
  );
}

export async function apiGetQuestions() {
  return apiJson<{ questions: QuestionItem[] }>('/api/questions');
}

export async function apiCreateQuestion(
  payload: { category: 'eles' | 'elas' | 'casal'; text: string; isAnonymous: boolean; author?: string },
  token?: string | null
) {
  return apiJson<{ ok: boolean; question: QuestionItem }>(
    '/api/questions',
    { method: 'POST', body: JSON.stringify(payload) },
    token
  );
}

export async function apiGetActivePoll(voterId: string, token?: string | null) {
  return apiJson<{ poll: PollItem | null }>(
    `/api/polls/active?voterId=${encodeURIComponent(voterId)}`,
    undefined,
    token
  );
}

export async function apiVotePoll(
  pollId: string,
  optionId: string,
  voterId: string,
  token?: string | null
) {
  return apiJson<{ ok: boolean; poll: PollItem }>(
    `/api/polls/${encodeURIComponent(pollId)}/vote`,
    { method: 'POST', body: JSON.stringify({ optionId, voterId }) },
    token
  );
}

export async function apiGetNotifications() {
  return apiJson<{ notifications: any[] }>('/api/notifications');
}
