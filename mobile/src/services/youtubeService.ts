import { EPISODES, EpisodeItem } from '../data/ministryContent';

// ============================================================================
// SERVIÇO DE SINCRONIZAÇÃO DO CANAL @cartabertacast
// Em produção, conecte ao Supabase (alimentado pelo Painel Rai & Lu) ou à
// YouTube Data API v3. Enquanto offline/sem chave, usa o acervo local curado.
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

export async function fetchChannelEpisodes(apiEndpoint?: string): Promise<EpisodeItem[]> {
  if (!apiEndpoint) {
    return sortEpisodesChronologically(EPISODES, 'newest');
  }
  try {
    const res = await fetch(apiEndpoint);
    if (!res.ok) throw new Error('Falha ao sincronizar vídeos do canal');
    const remote: EpisodeItem[] = await res.json();
    return remote.length > 0 ? sortEpisodesChronologically(remote, 'newest') : EPISODES;
  } catch {
    return sortEpisodesChronologically(EPISODES, 'newest');
  }
}
