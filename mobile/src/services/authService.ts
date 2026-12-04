import { Platform } from 'react-native';

export type GenderKey = 'masculino' | 'feminino' | '';
export type MaritalStatusKey = 'solteiro' | 'noivo' | 'casado' | '';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  provider?: string;
  avatarUrl?: string;
  gender?: GenderKey;
  maritalStatus?: MaritalStatusKey;
  whatsapp?: string;
  whatsappOptIn?: boolean;
  city?: string;
  profileCompleted?: boolean;
  createdAt?: string;
}

export interface ProfileUpdatePayload {
  name?: string;
  avatarUrl?: string;
  gender?: GenderKey;
  maritalStatus?: MaritalStatusKey;
  whatsapp?: string;
  whatsappOptIn?: boolean;
  city?: string;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

export interface ForgotPasswordResponse {
  ok: boolean;
  emailSent: boolean;
  mode?: string;
  message: string;
  previewResetUrl?: string;
  etherealEmailPreview?: string;
}

export interface ProvidersStatus {
  smtpConfigured: boolean;
  providers: {
    google: boolean;
    facebook: boolean;
    apple: boolean;
  };
}

const DEFAULT_VPS_ORIGIN = 'https://cartaaberta.76.13.174.70.sslip.io';

export function getApiBaseUrl(): string {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    const host = window.location.hostname;
    if (host && host !== 'localhost' && host !== '127.0.0.1') {
      return window.location.origin;
    }
  }
  return DEFAULT_VPS_ORIGIN;
}

async function requestJson<T>(path: string, options?: RequestInit): Promise<T> {
  const url = `${getApiBaseUrl()}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers || {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Não foi possível concluir sua solicitação.');
  }
  return data as T;
}

export async function apiRegister(payload: {
  name: string;
  email: string;
  password: string;
}): Promise<AuthResponse> {
  return requestJson<AuthResponse>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function apiLogin(payload: {
  email: string;
  password: string;
}): Promise<AuthResponse> {
  return requestJson<AuthResponse>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function apiGetMe(token: string): Promise<{ user: AuthUser }> {
  return requestJson<{ user: AuthUser }>('/api/auth/me', {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function apiUpdateProfile(
  token: string,
  payload: ProfileUpdatePayload
): Promise<{ ok: boolean; user: AuthUser }> {
  return requestJson<{ ok: boolean; user: AuthUser }>('/api/auth/profile', {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export async function apiForgotPassword(email: string): Promise<ForgotPasswordResponse> {
  return requestJson<ForgotPasswordResponse>('/api/auth/forgot-password', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}

export async function apiResetPassword(payload: {
  token: string;
  newPassword: string;
}): Promise<{ ok: boolean; message: string }> {
  return requestJson<{ ok: boolean; message: string }>('/api/auth/reset-password', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function apiGetProviders(): Promise<ProvidersStatus> {
  return requestJson<ProvidersStatus>('/api/auth/providers');
}

export function getSocialOAuthUrl(provider: 'google' | 'facebook' | 'apple'): string {
  return `${getApiBaseUrl()}/api/auth/oauth/${provider}`;
}
