import { EPISODES, EpisodeItem } from '../data/ministryContent';
import { getApiBaseUrl } from './authService';

// ============================================================================
// SERVIÇO DE SINCRONIZAÇÃO DO CANAL @cartabertacast
// Puxa vídeos e capas HD reais do YouTube via /api/youtube/videos (sem hospedar mídia!)
// ============================================================================

export const CHANNEL_HANDLE = '@cartabertacast';
export const CHANNEL_URL = 'https://www.youtube.com/@cartabertacast';

export function sortEpisodesChronologically(
  episodes: EpisodeItem[],
  direction: 'newest' | 'oldest' = 'newest'
): EpisodeItem[] {
  return [...episodes].sort((a, b) => {
    const diff = b.publishedAt.localeCompare(a.publishedAt);
    return direction === 'newest' ? diff : -diff;
  });
}

export async function fetchChannelEpisodes(): Promise<EpisodeItem[]> {
  try {
    const res = await fetch(`${getApiBaseUrl()}/api/youtube/videos`);
    if (!res.ok) throw new Error('Falha ao sincronizar YouTube');
    const data = await res.json();
    const liveVideos: EpisodeItem[] = Array.isArray(data?.videos) ? data.videos : [];
    if (liveVideos.length === 0) {
      return sortEpisodesChronologically(EPISODES, 'newest');
    }

    // Mescla os vídeos reais mais recentes do YouTube com o acervo histórico organizado (sem duplicar títulos)
    const liveTitles = new Set(liveVideos.map(v => v.title.toLowerCase().slice(0, 28)));
    const historical = EPISODES.filter(
      ep => !liveTitles.has(ep.title.toLowerCase().slice(0, 28))
    );
    return sortEpisodesChronologically([...liveVideos, ...historical], 'newest');
  } catch {
    return sortEpisodesChronologically(EPISODES, 'newest');
  }
}
