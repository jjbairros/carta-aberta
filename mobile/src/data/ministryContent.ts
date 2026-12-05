import { TrackKey } from '../theme/tokens';

export type PersonaKey = 'eles' | 'elas' | 'casal';

export type SeriesKey =
  | 'podcast-t3'
  | 'dele-para-eles'
  | 'dele-para-elas'
  | 'casamento-lar'
  | 'lives-vigilia'
  | 'podcast-arquivo';

export interface SeriesMeta {
  key: SeriesKey;
  title: string;
  subtitle: string;
  track: TrackKey;
}

export interface DevotionalItem {
  persona: PersonaKey;
  greetingName: string;
  ribbonText: string;
  chipLabel: string;
  track: TrackKey;
  meta: string;
  title: string;
  verse: string;
  verseRef: string;
  hostLabel: string;
  hostBadge: string;
  openingPrayer: string;
  paragraphs: string[];
  tableQuestion: string;
}

export interface TrilhaItem {
  id: string;
  category: 'eles' | 'elas' | 'casal' | 'biblia';
  track: TrackKey;
  badge: string;
  title: string;
  description: string;
  countLabel: string;
  progress: number;
  episodes: string[];
  questions: string[];
}

export interface EpisodeChapter {
  label: string;
  time: string;
}

export interface EpisodeVerse {
  ref: string;
  text: string;
}

export interface EpisodeItem {
  id: string;
  code: string;
  type: 'podcast' | 'eles' | 'elas' | 'live';
  series: SeriesKey;
  seriesLabel: string;
  track: TrackKey;
  badge: string;
  title: string;
  host: string;
  duration: string;
  publishedAt: string;       // ISO YYYY-MM-DD para ordenação cronológica exata
  publishedLabel: string;    // Exibição amigável (ex.: "03 Dez 2026")
  scripture: string;
  youtubeId?: string;
  thumbnailUrl?: string;
  youtubeUrl: string;
  isScheduled?: boolean;
  chapters: EpisodeChapter[];
  verses: EpisodeVerse[];
}

export type NotificationKind = 'live_now' | 'scheduled' | 'custom';
export type NotificationAudience = 'all' | 'eles' | 'elas' | 'casal' | 'vigilia';

export interface AppNotification {
  id: string;
  kind: NotificationKind;
  title: string;
  body: string;
  createdAtLabel: string;
  audience: NotificationAudience;
  read: boolean;
  actionLabel?: string;
  actionType?: 'open_live' | 'open_episode' | 'open_devotional' | 'open_altar' | 'open_youtube';
  actionTarget?: string;
  scheduledFor?: string;
  reminderSet?: boolean;
}

export interface NotificationPrefs {
  liveOnline: boolean;
  liveScheduled: boolean;
  customMessages: boolean;
}

export interface PilulaItem {
  id: string;
  tag: string;
  quote: string;
  meta: string;
  reflection: string;
  verseRef: string;
  gradient: [string, string];
}

export interface CoupleLetter {
  id: string;
  title: string;
  body: string;
  from: string;
  date: string;
}

export interface PrayerRequest {
  id: string;
  author: string;
  tag: string;
  track: TrackKey;
  text: string;
  count: number;
  prayed: boolean;
  prayedByHosts?: boolean;
  createdAtLabel?: string;
}

export interface GuidedPlanStep {
  day: number;
  title: string;
  verseRef: string;
  action: string;
}

export interface GuidedPlan {
  id: string;
  category: 'eles' | 'elas' | 'casal';
  track: TrackKey;
  badge: string;
  title: string;
  subtitle: string;
  totalDays: number;
  hasSosButton?: boolean;
  steps: GuidedPlanStep[];
}

export interface StudyGuide {
  summaryPoints: string[];
  reflectionQuestions: string[];
}

export interface BibleReadingPlan {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  totalChapters: number;
  chapters: { day: number; ref: string; focus: string }[];
}

export interface FastingPreset {
  id: string;
  label: string;
  hours: number;
  verseRef: string;
  description: string;
  openingPrayer: string;
}

export interface JournalNote {
  id: string;
  type: 'Reflexão' | 'Memória de Betel' | 'Oração';
  date: string;
  source: string;
  text: string;
}

export const SERIES_CATALOG: SeriesMeta[] = [
  {
    key: 'lives-vigilia',
    title: 'Lives de Oração & Quarta Vigília',
    subtitle: 'Série Lucas até o Natal · Quartas 12h · Madrugada 03:00',
    track: 'vigilia',
  },
  {
    key: 'podcast-t3',
    title: 'Carta Aberta Cast — Temporada 2 & 3',
    subtitle: 'Episódios quinzenais em estúdio com Rai, Lu e casais convidados',
    track: 'casal',
  },
  {
    key: 'dele-para-eles',
    title: 'Dele para Eles & Eles para Ele (Rai)',
    subtitle: 'Palavra bíblica e formação espiritual para homens',
    track: 'eles',
  },
  {
    key: 'dele-para-elas',
    title: 'Dele para Elas & Elas para Ele (Lu)',
    subtitle: 'Ensinos de identidade, liberdade da religiosidade e coração restaurado',
    track: 'elas',
  },
  {
    key: 'casamento-lar',
    title: 'Casamento, Família & Altar no Lar',
    subtitle: 'Respeito no casamento, pais & filhos, escuta e vida de oração em casa',
    track: 'casal',
  },
  {
    key: 'podcast-arquivo',
    title: 'Temporada 1 — Fundamentos do Carta Aberta',
    subtitle: 'Do recomeço da história aos episódios clássicos #02 a #18',
    track: 'casal',
  },
];

export const DEVOTIONALS_BY_PERSONA: Record<PersonaKey, DevotionalItem> = {
  eles: {
    persona: 'eles',
    greetingName: 'Rafael',
    ribbonText: 'Jornada: Dele para Eles · com Rai',
    chipLabel: 'Momento Diário · Homens',
    track: 'eles',
    meta: '5 min · Áudio do Rai + ARA',
    title: 'Homem segundo o coração de Deus',
    verse:
      '“Vigiai, estai firmes na fé, portai-vos varonilmente, fortalecei-vos. Todos os vossos atos sejam feitos com amor.”',
    verseRef: '1 Coríntios 16:13-14 ARA',
    hostLabel: 'Com Rai (Rainero)',
    hostBadge: 'Rai',
    openingPrayer:
      '“Antes de começarmos, Senhor, esvaziamo-nos dos nossos achismos e colocamos este momento diante de Ti. Fala conosco pela Tua Palavra, em nome de Jesus. Amém.”',
    paragraphs: [
      'Ser o homem segundo o coração de Deus não significa ser perfeito, mas ter o coração ensinável, disposto a corrigir a rota quando a Palavra confronta.',
      'Somos uma tricotomia: corpo, alma e espírito. Quando o espírito conectado a Deus não governa, os impulsos da carne e o cansaço assumem o controle do lar.',
      'Hoje, antes de cobrar respeito, escolha servir, ouvir e educar a própria vontade diante de Deus.',
    ],
    tableQuestion:
      'Qual atitude prática você precisa ajustar hoje para liderar sua casa com firmeza e amor — sem autoritarismo?',
  },
  elas: {
    persona: 'elas',
    greetingName: 'Camila',
    ribbonText: 'Jornada: Dele para Elas · com Lu',
    chipLabel: 'Momento Diário · Mulheres',
    track: 'elas',
    meta: '6 min · Áudio da Lu + ARA',
    title: 'Filha, não escrava da religiosidade',
    verse: '“Assim, já não és escravo, porém filho; e, sendo filho, também herdeiro por Deus.”',
    verseRef: 'Gálatas 4:7 ARA',
    hostLabel: 'Com Lu (Luana)',
    hostBadge: 'Lu',
    openingPrayer:
      '“Antes de começarmos, Senhor, esvaziamo-nos dos nossos achismos e colocamos este momento diante de Ti. Que a Tua verdade nos liberte de todo peso religioso, em nome de Jesus. Amém.”',
    paragraphs: [
      'A religiosidade faz você parar por medo de ser punida; a filiação faz você obedecer por amor a quem já te amou primeiro.',
      'Você não precisa de intermediadores humanos para chegar a Jesus. O relacionamento com Deus traz clareza onde os olhos naturais não acessam.',
      'Descansa hoje o coração: Deus é autoridade, não autoritário. Ele te molda com graça, como madeira de acácia revestida de ouro.',
    ],
    tableQuestion:
      'Em que área você tem agido por culpa ou medo religioso em vez de descansar na sua identidade de filha?',
  },
  casal: {
    persona: 'casal',
    greetingName: 'Lucas & Mariana',
    ribbonText: 'Jornada: Cordão de Três Dobras · Rai & Lu',
    chipLabel: 'Momento Diário · Casais',
    track: 'casal',
    meta: '6 min · Áudio Rai & Lu + ARA',
    title: 'Nossa casa, um verdadeiro altar',
    verse:
      '“Melhor é serem dois do que um... o cordão de três dobras não se rebenta com facilidade.”',
    verseRef: 'Eclesiastes 4:9-12 ARA',
    hostLabel: 'Com Rai & Lu',
    hostBadge: 'R&L',
    openingPrayer:
      '“Senhor, entregamos o nosso casamento e a nossa casa nas Tuas mãos. Sê o centro da nossa mesa e ensina-nos a caminhar como cordão de três dobras, em nome de Jesus. Amém.”',
    paragraphs: [
      'O casamento não se sustenta apenas com força de vontade humana. Quando Cristo é a terceira dobra, até os dias de cansaço se tornam lugar de graça.',
      'Não há limites para o respeito no casamento — e o respeito começa quando passamos de apenas “ouvir” no piloto automático para realmente “escutar” o coração do cônjuge.',
      'Separem 5 minutos hoje à noite, de mãos dadas à mesa, para agradecer por algo específico um no outro.',
    ],
    tableQuestion:
      'Em que momento desta semana podemos tirar 10 minutos sem celular para orar juntos pela nossa casa?',
  },
};

export const TRILHAS: TrilhaItem[] = [
  {
    id: 't-eles',
    category: 'eles',
    track: 'eles',
    badge: 'Dele para Eles · Rai',
    title: 'Como Ser o Homem Segundo o Coração de Deus',
    description:
      'Tricotomia (corpo, alma e espírito), atitudes do homem cristão no mundo atual, disciplina e sacerdócio no lar.',
    countLabel: '5 episódios · Guia prático',
    progress: 60,
    episodes: [
      'Dele para Eles: Como Ser o Homem Segundo o Coração de Deus? (56 min)',
      'Dele para Ele: As Atitudes do Homem Cristão no Mundo Atual (1h 04)',
      'Eles para Ele: Nosso Relacionamento com Deus (1h 48)',
      'Posições e ações para corrigir a rota',
      'Encarando a pornografia como vício e estratégias para desintoxicar',
    ],
    questions: [
      'Qual área (corpo, alma ou espírito) tem estado mais negligenciada na sua rotina?',
      'Você tem buscado a Deus no secreto antes de tentar resolver tudo na própria força?',
    ],
  },
  {
    id: 't-elas',
    category: 'elas',
    track: 'elas',
    badge: 'Dele para Elas · Lu',
    title: 'Fé Livre de Religiosidade & Identidade',
    description:
      'Submissão à luz da Palavra sem distorções, cura pela liberação de perdão, recomeço e valorização dos dons.',
    countLabel: '5 episódios · Guia prático',
    progress: 40,
    episodes: [
      'Dele para Elas: Religiosidade (1h 03)',
      'É Dele para Elas: Submissão à luz da Palavra (1h 30)',
      'Elas para Ele: Nosso Relacionamento com Deus (1h 31)',
      'O recomeço de uma história — Testemunho (1h 15)',
      'PODCAST #15: Falta de Perdão (1h 18)',
    ],
    questions: [
      'Quais pesos religiosos você precisa entregar a Jesus hoje?',
      'Existe alguém que precisa ser liberado em perdão para que sua vida destrave?',
    ],
  },
  {
    id: 't-casal',
    category: 'casal',
    track: 'casal',
    badge: 'Casais · Rai & Lu',
    title: 'Juntos no Altar — Cordão de Três Dobras',
    description:
      'Respeito sem limites no casamento, ouvir vs. escutar, posição do homem e da mulher, pais & filhos e oração no lar.',
    countLabel: '7 episódios · Perguntas da mesa',
    progress: 72,
    episodes: [
      'PODCAST #16: Juntos no Altar (2h 03)',
      'Não há limites para o respeito no casamento (7 min)',
      'Vida de oração no seu lar! Bora praticar? (9 min)',
      'PODCAST #17: Ouvir e escutar na prática (1h 13)',
      'PODCAST #03: A posição do homem e da mulher no casamento',
      'PODCAST #05: Pais & Filhos (1h 31)',
      'Mesa Aberta: Rainero & Luana com Garcia & Raquel',
    ],
    questions: [
      'Nossa casa tem sido apenas um lugar de tarefas ou um verdadeiro altar a Deus?',
      'Como podemos ser mais aliados do que cobradores nesta semana?',
    ],
  },
  {
    id: 't-biblia',
    category: 'biblia',
    track: 'vigilia',
    badge: 'Estudos Bíblicos · ARA',
    title: 'Jornadas na Palavra: Êxodo, Lucas e Betel',
    description:
      'Exposições bíblicas aplicadas ao hoje: Ouro do Egito, Êxodo 16, Madeira de Acácia, 1 Reis 13 e Série Lucas até o Natal.',
    countLabel: '6 estudos · Versículos ARA',
    progress: 50,
    episodes: [
      'PODCAST #22: O que você tem feito com o ouro do Egito? (1h 07)',
      'PODCAST #21: Êxodo 16 — Olhos no futuro, coração na fidelidade (54 min)',
      'Nós, Madeira de Acácia — O processo da santificação',
      'Não esqueça de voltar a Betel',
      '1 Reis 13: Permanecer na direção de Deus e não ouvir outras vozes',
      'Série Lucas 1–4: Momentos de oração até a véspera de Natal',
    ],
    questions: [
      'Você tem usado os recursos e dons que Deus te entregou para construir o altar ou ídolos?',
    ],
  },
];

// Catálogo real completo do canal @cartabertacast (ordenável cronologicamente ou agrupado por séries)
export const EPISODES: EpisodeItem[] = [
  {
    id: 'ep-live-lucas4',
    code: '03:00',
    type: 'live',
    series: 'lives-vigilia',
    seriesLabel: 'Lives de Oração & Quarta Vigília',
    track: 'vigilia',
    badge: 'Programada · Quarta Vigília',
    title: 'Live de Oração: Buscando Deus na Madrugada — Lucas 4 e Quarta Vigília',
    host: 'Rai & Lu · Programado',
    duration: '03:00 AM',
    publishedAt: '2026-12-04',
    publishedLabel: '04 Dez 2026 · 03:00',
    scripture: 'Lucas 4 · Quarta Vigília',
    youtubeUrl: 'https://www.youtube.com/@cartabertacast/streams',
    isScheduled: true,
    chapters: [
      { label: '01. Entrega da madrugada e oração inicial', time: '00:00' },
      { label: '02. Exposição de Lucas 4', time: '10:00' },
      { label: '03. Clamor pelas famílias e pedidos', time: '25:00' },
    ],
    verses: [
      {
        ref: 'Lucas 4:4 ARA',
        text: '“Está escrito: Não só de pão viverá o homem, mas de toda palavra de Deus.”',
      },
    ],
  },
  {
    id: 'ep-live-lucas3',
    code: 'LC 3',
    type: 'live',
    series: 'lives-vigilia',
    seriesLabel: 'Lives de Oração & Quarta Vigília',
    track: 'vigilia',
    badge: 'Série Natal · Ao Vivo',
    title: 'Live de Oração: Lucas 3 (Momentos até a véspera de Natal)',
    host: 'Rai & Lu',
    duration: '21:23',
    publishedAt: '2026-12-03',
    publishedLabel: '03 Dez 2026',
    scripture: 'Lucas 3:1-22',
    youtubeUrl: 'https://www.youtube.com/@cartabertacast/streams',
    chapters: [
      { label: '01. Leitura comentada de Lucas 3', time: '00:00' },
      { label: '02. Intercessão pelos lares e famílias', time: '12:40' },
    ],
    verses: [
      {
        ref: 'Lucas 3:4 ARA',
        text: '“Preparai o caminho do Senhor, endireitai as suas veredas.”',
      },
    ],
  },
  {
    id: 'ep-live-lucas2',
    code: 'LC 2',
    type: 'live',
    series: 'lives-vigilia',
    seriesLabel: 'Lives de Oração & Quarta Vigília',
    track: 'vigilia',
    badge: 'Série Natal',
    title: 'Live de Oração: Lucas 2 (Momentos até a véspera de Natal)',
    host: 'Rai & Lu',
    duration: '31:41',
    publishedAt: '2026-12-02',
    publishedLabel: '02 Dez 2026',
    scripture: 'Lucas 2:1-20',
    youtubeUrl: 'https://www.youtube.com/@cartabertacast/streams',
    chapters: [
      { label: '01. Oração de abertura à mesa', time: '00:00' },
      { label: '02. Meditação em Lucas 2', time: '06:15' },
    ],
    verses: [
      {
        ref: 'Lucas 2:14 ARA',
        text: '“Glória a Deus nas maiores alturas, e paz na terra entre os homens, a quem ele quer bem.”',
      },
    ],
  },
  {
    id: 'ep-live-lucas1',
    code: 'LC 1',
    type: 'live',
    series: 'lives-vigilia',
    seriesLabel: 'Lives de Oração & Quarta Vigília',
    track: 'vigilia',
    badge: 'Série Natal · 704 views',
    title: 'Live de Oração: Lucas 1 (Momentos de oração e palavra até o Natal)',
    host: 'Rai & Lu',
    duration: '21:10',
    publishedAt: '2026-12-01',
    publishedLabel: '01 Dez 2026',
    scripture: 'Lucas 1',
    youtubeUrl: 'https://www.youtube.com/@cartabertacast/streams',
    chapters: [
      { label: '01. Promessa cumprida no tempo de Deus', time: '00:00' },
      { label: '02. Oração pelas famílias', time: '14:00' },
    ],
    verses: [
      {
        ref: 'Lucas 1:37 ARA',
        text: '“Porque para Deus não haverá impossíveis em todas as suas promessas.”',
      },
    ],
  },
  {
    id: 'ep-live-acoes',
    code: 'LIVE',
    type: 'live',
    series: 'lives-vigilia',
    seriesLabel: 'Lives de Oração & Quarta Vigília',
    track: 'vigilia',
    badge: 'Oração · 724 views',
    title: 'Live de Oração: O que são Ações de Graças?',
    host: 'Rai & Lu',
    duration: '41:35',
    publishedAt: '2026-11-25',
    publishedLabel: '25 Nov 2026',
    scripture: '1 Ts 5:18 · Salmos 100',
    youtubeUrl: 'https://www.youtube.com/@cartabertacast/streams',
    chapters: [
      { label: '01. Gratidão em todo tempo', time: '00:00' },
      { label: '02. Intercessão ao vivo', time: '24:00' },
    ],
    verses: [
      {
        ref: '1 Tessalonicenses 5:18 ARA',
        text: '“Em tudo, dai graças, porque esta é a vontade de Deus em Cristo Jesus para convosco.”',
      },
    ],
  },
  {
    id: 'ep-live-pv418',
    code: 'PV 4',
    type: 'live',
    series: 'lives-vigilia',
    seriesLabel: 'Lives de Oração & Quarta Vigília',
    track: 'vigilia',
    badge: 'Oração · 655 views',
    title: 'Live de Oração: Vivendo Provérbios 4:18',
    host: 'Rai & Lu',
    duration: '33:01',
    publishedAt: '2026-11-18',
    publishedLabel: '18 Nov 2026',
    scripture: 'Provérbios 4:18',
    youtubeUrl: 'https://www.youtube.com/@cartabertacast/streams',
    chapters: [{ label: '01. A vereda dos justos como luz da aurora', time: '00:00' }],
    verses: [
      {
        ref: 'Provérbios 4:18 ARA',
        text: '“Mas a vereda dos justos é como a luz da aurora, que vai brilhando mais e mais até ser dia perfeito.”',
      },
    ],
  },
  {
    id: 'ep-filho',
    code: 'T3',
    type: 'podcast',
    series: 'podcast-t3',
    seriesLabel: 'Carta Aberta Cast — Temporada 2 & 3',
    track: 'casal',
    badge: 'Temp. 3 · Destaque',
    title: 'Filho, Não Escravo: A Diferença Entre Parar por Medo e Parar por Amor',
    host: 'Rai & Lu',
    duration: '1:05:18',
    publishedAt: '2026-10-29',
    publishedLabel: '29 Out 2026',
    scripture: 'Gálatas 4:7 · Lucas 15',
    youtubeUrl: 'https://www.youtube.com/@cartabertacast/streams',
    chapters: [
      { label: '01. A raiz do medo na vida cristã', time: '00:00' },
      { label: '02. Mentalidade de escravo vs. filho', time: '18:10' },
      { label: '03. Santidade que nasce do amor', time: '41:30' },
    ],
    verses: [
      {
        ref: 'Gálatas 4:7 ARA',
        text: '“Assim, já não és escravo, porém filho; e, sendo filho, também herdeiro por Deus.”',
      },
    ],
  },
  {
    id: 'ep-garcia-raquel',
    code: 'T3',
    type: 'podcast',
    series: 'podcast-t3',
    seriesLabel: 'Carta Aberta Cast — Temporada 2 & 3',
    track: 'casal',
    badge: 'Convidados · 296 views',
    title: 'PODCAST: Relacionamento com Deus (com Garcia & Raquel)',
    host: 'Rai & Lu + Garcia & Raquel',
    duration: '1:07:12',
    publishedAt: '2026-09-21',
    publishedLabel: '21 Set 2026',
    scripture: 'João 15 · Eclesiastes 4:12',
    youtubeUrl: 'https://www.youtube.com/@cartabertacast/streams',
    chapters: [
      { label: '01. Mesa com dois casais', time: '00:00' },
      { label: '02. Relacionamento real vs. aparência', time: '22:00' },
    ],
    verses: [
      {
        ref: 'Eclesiastes 4:12 ARA',
        text: '“O cordão de três dobras não se rebenta com facilidade.”',
      },
    ],
  },
  {
    id: 'ep-conhece-deus',
    code: 'T3',
    type: 'podcast',
    series: 'podcast-t3',
    seriesLabel: 'Carta Aberta Cast — Temporada 2 & 3',
    track: 'casal',
    badge: 'Temp. 3 · 182 views',
    title: 'CARTA ABERTA | Você Conhece Deus Verdadeiramente?',
    host: 'Rai & Lu',
    duration: '55:10',
    publishedAt: '2026-08-27',
    publishedLabel: '27 Ago 2026',
    scripture: 'Oséias 6:3 · João 17:3',
    youtubeUrl: 'https://www.youtube.com/@cartabertacast/streams',
    chapters: [{ label: '01. Conhecer de ouvir falar vs. andar junto', time: '00:00' }],
    verses: [
      {
        ref: 'Oséias 6:3 ARA',
        text: '“Conheçamos e prossigamos em conhecer ao Senhor.”',
      },
    ],
  },
  {
    id: 'ep-22',
    code: '#22',
    type: 'podcast',
    series: 'podcast-t3',
    seriesLabel: 'Carta Aberta Cast — Temporada 2 & 3',
    track: 'casal',
    badge: 'Podcast #22',
    title: 'PODCAST #22 — O que você tem feito com o ouro do Egito?',
    host: 'Rai & Lu',
    duration: '1:07:52',
    publishedAt: '2026-07-30',
    publishedLabel: '30 Jul 2026',
    scripture: 'Êxodo 11:1 · Êxodo 35',
    youtubeUrl: 'https://www.youtube.com/@cartabertacast/videos',
    chapters: [
      { label: '01. Oração de abertura à mesa', time: '00:00' },
      { label: '02. O que significa o Ouro do Egito?', time: '14:20' },
      { label: '03. Altar de adoração vs. ídolos no lar', time: '33:45' },
      { label: '04. Aplicação prática e oração final', time: '56:10' },
    ],
    verses: [
      {
        ref: 'Êxodo 35:21-22 ARA',
        text: '“E veio todo homem cujo coração o moveu... trazendo oferta ao Senhor para a obra da tenda.”',
      },
    ],
  },
  {
    id: 'ep-21',
    code: '#21',
    type: 'podcast',
    series: 'podcast-t3',
    seriesLabel: 'Carta Aberta Cast — Temporada 2 & 3',
    track: 'casal',
    badge: 'Podcast #21',
    title: 'PODCAST #21 — Êxodo 16: Olhos no futuro, coração na fidelidade de Deus',
    host: 'Rai & Lu',
    duration: '54:40',
    publishedAt: '2026-06-24',
    publishedLabel: '24 Jun 2026',
    scripture: 'Êxodo 16',
    youtubeUrl: 'https://www.youtube.com/@cartabertacast/videos',
    chapters: [
      { label: '01. O perigo da murmuração', time: '00:00' },
      { label: '02. O maná de cada dia', time: '24:50' },
    ],
    verses: [
      {
        ref: 'Êxodo 16:4 ARA',
        text: '“Eis que vos farei chover do céu pão, e o povo sairá e colherá diariamente a porção para cada dia.”',
      },
    ],
  },
  {
    id: 'ep-20',
    code: '#20',
    type: 'podcast',
    series: 'podcast-t3',
    seriesLabel: 'Carta Aberta Cast — Temporada 2 & 3',
    track: 'casal',
    badge: 'Podcast #20',
    title: 'PODCAST #20 — Maturidade Espiritual',
    host: 'Rai & Lu',
    duration: '59:12',
    publishedAt: '2026-03-02',
    publishedLabel: '02 Mar 2026',
    scripture: 'Hebreus 5:14',
    youtubeUrl: 'https://www.youtube.com/@cartabertacast/videos',
    chapters: [{ label: '01. Sinais de maturidade em Cristo', time: '00:00' }],
    verses: [
      {
        ref: 'Hebreus 5:14 ARA',
        text: '“Mas o alimento sólido é para os adultos, para aqueles que, pela prática, têm as suas faculdades exercitadas.”',
      },
    ],
  },
  {
    id: 'ep-19',
    code: '#19',
    type: 'podcast',
    series: 'podcast-t3',
    seriesLabel: 'Carta Aberta Cast — Temporada 2 & 3',
    track: 'casal',
    badge: 'Podcast #19',
    title: 'PODCAST #19 — Controle: Ou você confia em Deus ou tenta controlar',
    host: 'Rai & Lu',
    duration: '58:58',
    publishedAt: '2026-02-05',
    publishedLabel: '05 Fev 2026',
    scripture: 'Provérbios 3:5-6',
    youtubeUrl: 'https://www.youtube.com/@cartabertacast/videos',
    chapters: [{ label: '01. Entregando o controle da casa a Deus', time: '00:00' }],
    verses: [
      {
        ref: 'Provérbios 3:5 ARA',
        text: '“Confia no Senhor de todo o teu coração e não te estribes no teu próprio entendimento.”',
      },
    ],
  },
  {
    id: 'ep-elas-1',
    code: 'ELAS',
    type: 'elas',
    series: 'dele-para-elas',
    seriesLabel: 'Dele para Elas & Elas para Ele (Lu)',
    track: 'elas',
    badge: 'Dele para Elas',
    title: 'Dele para Elas: Religiosidade & Relacionamento Real',
    host: 'Lu (Luana)',
    duration: '1:03:48',
    publishedAt: '2026-01-14',
    publishedLabel: '14 Jan 2026',
    scripture: 'Mateus 11:28-30',
    youtubeUrl: 'https://www.youtube.com/@cartabertacast/videos',
    chapters: [
      { label: '01. Quando a rotina religiosa seca a alma', time: '00:00' },
      { label: '02. Relacionamento direto com Jesus', time: '26:15' },
    ],
    verses: [
      {
        ref: 'Mateus 11:28 ARA',
        text: '“Vinde a mim, todos os que estais cansados e sobrecarregados, e eu vos aliviarei.”',
      },
    ],
  },
  {
    id: 'ep-eles-1',
    code: 'ELES',
    type: 'eles',
    series: 'dele-para-eles',
    seriesLabel: 'Dele para Eles & Eles para Ele (Rai)',
    track: 'eles',
    badge: 'Dele para Eles',
    title: 'Dele para Eles: Como Ser o Homem Segundo o Coração de Deus?',
    host: 'Rai (Rainero)',
    duration: '56:47',
    publishedAt: '2026-01-08',
    publishedLabel: '08 Jan 2026',
    scripture: '1 Samuel 13:14 · 1 Ts 5:23',
    youtubeUrl: 'https://www.youtube.com/@cartabertacast/videos',
    chapters: [
      { label: '01. O coração ensinável de Davi', time: '00:00' },
      { label: '02. Tricotomia: espírito, alma e corpo', time: '22:05' },
      { label: '03. Passos práticos para corrigir a rota', time: '42:00' },
    ],
    verses: [
      {
        ref: '1 Tessalonicenses 5:23 ARA',
        text: '“O mesmo Deus da paz vos santifique em tudo; e o vosso espírito, alma e corpo sejam conservados íntegros.”',
      },
    ],
  },
  {
    id: 'ep-elas-2',
    code: 'ELAS',
    type: 'elas',
    series: 'dele-para-elas',
    seriesLabel: 'Dele para Elas & Elas para Ele (Lu)',
    track: 'elas',
    badge: 'Dele para Elas · 149 views',
    title: 'É Dele para Elas: Submissão à Luz da Palavra',
    host: 'Luana, Cristina & Adriane',
    duration: '1:30:45',
    publishedAt: '2025-11-18',
    publishedLabel: '18 Nov 2025',
    scripture: 'Efésios 5:21-25',
    youtubeUrl: 'https://www.youtube.com/@cartabertacast/streams',
    chapters: [{ label: '01. O que a Bíblia realmente ensina sobre submissão', time: '00:00' }],
    verses: [
      {
        ref: 'Efésios 5:21 ARA',
        text: '“Sujeitando-vos uns aos outros no temor de Cristo.”',
      },
    ],
  },
  {
    id: 'ep-eles-2',
    code: 'ELES',
    type: 'eles',
    series: 'dele-para-eles',
    seriesLabel: 'Dele para Eles & Eles para Ele (Rai)',
    track: 'eles',
    badge: 'Dele para Eles',
    title: 'Dele para Ele: As Atitudes do Homem Cristão no Mundo Atual',
    host: 'Rai (Rainero)',
    duration: '1:04:12',
    publishedAt: '2025-11-10',
    publishedLabel: '10 Nov 2025',
    scripture: '1 Coríntios 16:13-14',
    youtubeUrl: 'https://www.youtube.com/@cartabertacast/streams',
    chapters: [{ label: '01. Firmeza sem dureza no mundo atual', time: '00:00' }],
    verses: [
      {
        ref: '1 Coríntios 16:13 ARA',
        text: '“Vigiai, estai firmes na fé, portai-vos varonilmente, fortalecei-vos.”',
      },
    ],
  },
  {
    id: 'ep-respeito',
    code: 'LAR',
    type: 'podcast',
    series: 'casamento-lar',
    seriesLabel: 'Casamento, Família & Altar no Lar',
    track: 'casal',
    badge: 'Casamento · 166 views',
    title: 'Não há limites para o respeito no casamento',
    host: 'Rai & Lu',
    duration: '07:46',
    publishedAt: '2025-10-12',
    publishedLabel: '12 Out 2025',
    scripture: 'Efésios 5:33',
    youtubeUrl: 'https://www.youtube.com/@cartabertacast/videos',
    chapters: [{ label: '01. Honra e respeito no dia a dia do casal', time: '00:00' }],
    verses: [
      {
        ref: 'Efésios 5:33 ARA',
        text: '“Ame cada um a sua própria esposa como a si mesmo, e a esposa respeite a seu marido.”',
      },
    ],
  },
  {
    id: 'ep-oracao-lar',
    code: 'LAR',
    type: 'podcast',
    series: 'casamento-lar',
    seriesLabel: 'Casamento, Família & Altar no Lar',
    track: 'casal',
    badge: 'Altar no Lar',
    title: 'Vida de oração no seu lar! Bora praticar?',
    host: 'Rai & Lu',
    duration: '09:49',
    publishedAt: '2025-09-20',
    publishedLabel: '20 Set 2025',
    scripture: 'Josué 24:15',
    youtubeUrl: 'https://www.youtube.com/@cartabertacast/videos',
    chapters: [{ label: '01. Como começar a orar juntos em casa hoje', time: '00:00' }],
    verses: [
      {
        ref: 'Josué 24:15 ARA',
        text: '“Eu e a minha casa serviremos ao Senhor.”',
      },
    ],
  },
  {
    id: 'ep-16',
    code: '#16',
    type: 'podcast',
    series: 'casamento-lar',
    seriesLabel: 'Casamento, Família & Altar no Lar',
    track: 'casal',
    badge: 'Podcast #16 · 207 views',
    title: 'PODCAST #16 — Juntos no Altar',
    host: 'Rai & Lu',
    duration: '2:03:15',
    publishedAt: '2025-08-14',
    publishedLabel: '14 Ago 2025',
    scripture: 'Eclesiastes 4:9-12',
    youtubeUrl: 'https://www.youtube.com/@cartabertacast/videos',
    chapters: [{ label: '01. Construindo o altar conjugal', time: '00:00' }],
    verses: [
      {
        ref: 'Eclesiastes 4:9 ARA',
        text: '“Melhor é serem dois do que um, porque têm melhor paga do seu trabalho.”',
      },
    ],
  },
  {
    id: 'ep-15',
    code: '#15',
    type: 'podcast',
    series: 'podcast-arquivo',
    seriesLabel: 'Temporada 1 — Fundamentos do Carta Aberta',
    track: 'elas',
    badge: 'Mais assistido · 424 views',
    title: 'PODCAST #15 — Falta de Perdão',
    host: 'Rai & Lu',
    duration: '1:18:28',
    publishedAt: '2025-07-10',
    publishedLabel: '10 Jul 2025',
    scripture: 'Efésios 4:31-32',
    youtubeUrl: 'https://www.youtube.com/@cartabertacast/videos',
    chapters: [
      { label: '01. Por que o perdão libera a sua vida', time: '00:00' },
      { label: '02. Raiz de amargura no casamento', time: '31:00' },
      { label: '03. Oração de liberação de perdão', time: '1:04:12' },
    ],
    verses: [
      {
        ref: 'Efésios 4:32 ARA',
        text: '“Antes, sede uns para com os outros benignos, compassivos, perdoando-vos uns aos outros.”',
      },
    ],
  },
  {
    id: 'ep-05',
    code: '#05',
    type: 'podcast',
    series: 'casamento-lar',
    seriesLabel: 'Casamento, Família & Altar no Lar',
    track: 'casal',
    badge: 'Podcast #05 · 174 views',
    title: 'PODCAST #05 — Pais & Filhos',
    host: 'Rai & Lu',
    duration: '1:31:10',
    publishedAt: '2025-02-15',
    publishedLabel: '15 Fev 2025',
    scripture: 'Provérbios 22:6 · Efésios 6:1-4',
    youtubeUrl: 'https://www.youtube.com/@cartabertacast/streams',
    chapters: [{ label: '01. Educando filhos com amor e princípios', time: '00:00' }],
    verses: [
      {
        ref: 'Provérbios 22:6 ARA',
        text: '“Ensina a criança no caminho em que deve andar, e, ainda quando for velho, não se desviará dele.”',
      },
    ],
  },
  {
    id: 'ep-03',
    code: '#03',
    type: 'podcast',
    series: 'podcast-arquivo',
    seriesLabel: 'Temporada 1 — Fundamentos do Carta Aberta',
    track: 'casal',
    badge: 'Podcast #03',
    title: 'PODCAST #03 — A Posição do Homem e da Mulher no Casamento',
    host: 'Rai & Lu',
    duration: '1:25:49',
    publishedAt: '2024-11-20',
    publishedLabel: '20 Nov 2024',
    scripture: 'Gênesis 2:18 · Efésios 5',
    youtubeUrl: 'https://www.youtube.com/@cartabertacast/streams',
    chapters: [{ label: '01. Complementaridade e aliança', time: '00:00' }],
    verses: [
      {
        ref: 'Gênesis 2:18 ARA',
        text: '“Não é bom que o homem esteja só; far-lhe-ei uma auxiliadora que lhe seja idônea.”',
      },
    ],
  },
  {
    id: 'ep-recomeco',
    code: '#01',
    type: 'podcast',
    series: 'podcast-arquivo',
    seriesLabel: 'Temporada 1 — Fundamentos do Carta Aberta',
    track: 'elas',
    badge: 'Testemunho · 245 views',
    title: 'O recomeço de uma história',
    host: 'Luana & Rainero',
    duration: '1:15:48',
    publishedAt: '2024-10-05',
    publishedLabel: '05 Out 2024',
    scripture: '2 Coríntios 5:17',
    youtubeUrl: 'https://www.youtube.com/@cartabertacast/videos',
    chapters: [{ label: '01. Como Deus reescreveu a nossa história', time: '00:00' }],
    verses: [
      {
        ref: '2 Coríntios 5:17 ARA',
        text: '“E, assim, se alguém está em Cristo, é nova criatura; as coisas antigas já passaram.”',
      },
    ],
  },
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    kind: 'scheduled',
    title: 'Live Programada: Quarta Vigília (03:00 AM)',
    body: 'Rai & Lu programaram “Buscando Deus na Madrugada — Lucas 4 e Quarta Vigília”. Ative seu lembrete suave!',
    createdAtLabel: 'Hoje · 10:15',
    audience: 'all',
    read: false,
    actionLabel: 'Ativar lembrete',
    actionType: 'open_altar',
    scheduledFor: 'Sexta · 03:00 AM',
    reminderSet: false,
  },
  {
    id: 'notif-2',
    kind: 'custom',
    title: 'Palavra no coração do Rai & da Lu ♥',
    body: '“Não pare de orar pela sua casa hoje! Separamos um Momento Diário especial sobre Eclesiastes 4:12 para vocês lerem à mesa.”',
    createdAtLabel: 'Ontem · 19:30',
    audience: 'all',
    read: false,
    actionLabel: 'Abrir Momento Diário',
    actionType: 'open_devotional',
  },
  {
    id: 'notif-3',
    kind: 'live_now',
    title: 'Rai & Lu entraram ao vivo: Lucas 3',
    body: 'Momentos de oração e palavra até a véspera de Natal. Já disponível completo no Cast para você ouvir!',
    createdAtLabel: '03 Dez · 12:00',
    audience: 'all',
    read: true,
    actionLabel: 'Ouvir gravação',
    actionType: 'open_episode',
    actionTarget: 'ep-live-lucas3',
  },
];

export const PILULAS: PilulaItem[] = [
  {
    id: 'p1',
    tag: 'Autoridade',
    quote: '“Deus é autoridade. Não autoritário.”',
    meta: '▶ 0:54 · 7,5k views',
    reflection:
      'A autoridade de Deus protege e direciona com amor — nunca oprime ou manipula. Isso transforma também como exercemos liderança no lar.',
    verseRef: 'Mateus 20:25-28 ARA',
    gradient: ['#1E2C3A', '#10161F'],
  },
  {
    id: 'p2',
    tag: 'Intimidade',
    quote: '“Você pode ter relacionamento direto com Jesus.”',
    meta: '▶ 0:48 · 6,8k views',
    reflection:
      'O véu se rasgou. Você não precisa viver de fé emprestada — pode caminhar diariamente na presença de Cristo.',
    verseRef: 'Hebreus 4:16 ARA',
    gradient: ['#6E3B36', '#2D1816'],
  },
  {
    id: 'p3',
    tag: 'Lar',
    quote: '“Nossa casa tem sido um verdadeiro altar?”',
    meta: '▶ 1:02 · 4,7k views',
    reflection:
      'A fé não acaba no culto de domingo. O verdadeiro altar começa na maneira como tratamos, ouvimos e oramos por quem vive em casa.',
    verseRef: 'Josué 24:15 ARA',
    gradient: ['#6A4B24', '#2B1E10'],
  },
  {
    id: 'p4',
    tag: 'Eles',
    quote: '“Somos corpo, alma e espírito.”',
    meta: '▶ 0:58 · 5,7k views',
    reflection:
      'Para ser o homem segundo o coração de Deus, o espírito guiado pela Palavra precisa governar a alma e educar o corpo.',
    verseRef: '1 Tessalonicenses 5:23 ARA',
    gradient: ['#3A4B33', '#192217'],
  },
];

export const INITIAL_COUPLE_LETTERS: CoupleLetter[] = [
  {
    id: 'l1',
    title: 'Obrigado por ser meu abrigo, meu bem',
    body: 'Hoje ouvi o episódio sobre respeito no casamento e agradeci a Deus pela sua paciência comigo nesta semana corrida. Quero te ouvir melhor e orar mais com você, com a permissão de Deus.',
    from: 'Lucas para Mariana',
    date: 'Hoje · 08:15',
  },
  {
    id: 'l2',
    title: 'Oração pela sua semana no trabalho',
    body: 'Orei hoje cedo citando Êxodo 16 sobre você: que seus olhos estejam no futuro e seu coração descansado na fidelidade de Deus. Estou ao seu lado!',
    from: 'Mariana para Lucas',
    date: 'Ontem · 21:40',
  },
];

export const INITIAL_PRAYER_REQUESTS: PrayerRequest[] = [
  {
    id: 'pr1',
    author: 'Irmã Ana Paula',
    tag: 'Casamento',
    track: 'casal',
    text: 'Peço oração para restaurar o diálogo e o respeito no meu casamento. Estamos começando a orar juntos em casa esta semana.',
    count: 14,
    prayed: false,
  },
  {
    id: 'pr2',
    author: 'Anônimo',
    tag: 'Libertação',
    track: 'eles',
    text: 'Estou no dia 9 do plano de desintoxicação e pureza. Peço força e clareza na mente para permanecer firme como filho e não escravo.',
    count: 23,
    prayed: false,
  },
  {
    id: 'pr3',
    author: 'Família Oliveira',
    tag: 'Filhos',
    track: 'vigilia',
    text: 'Orem pela sabedoria na criação dos nossos dois filhos adolescentes e por paz dentro do nosso lar.',
    count: 19,
    prayed: false,
  },
];

export const INITIAL_JOURNAL_NOTES: JournalNote[] = [
  {
    id: 'n1',
    type: 'Reflexão',
    date: 'Hoje · 07:20',
    source: 'PODCAST #22 · 28:14',
    text: '“O relacionamento com Deus traz clareza onde os olhos naturais não acessam.” Preciso entregar o controle dessa decisão hoje.',
  },
  {
    id: 'n2',
    type: 'Memória de Betel',
    date: '29 Nov · 22:10',
    source: 'Altar do Lar',
    text: 'Deus respondeu nossa oração da Quarta Vigília! Conseguimos conversar com paz e liberar perdão em casa.',
  },
  {
    id: 'n3',
    type: 'Oração',
    date: '24 Nov · 03:15',
    source: 'Quarta Vigília · Provérbios 4:18',
    text: 'Senhor, que a nossa casa seja um altar vivo. Ensina-nos a ouvir a Tua voz e não outras vozes (1 Reis 13).',
  },
];

// ============================================================================
// PLANOS GUIADOS DE 14 E 21 DIAS (CHECK-INS INTERATIVOS)
// ============================================================================
function buildPlanSteps(seed: { title: string; verseRef: string; action: string }[], totalDays: number): GuidedPlanStep[] {
  return Array.from({ length: totalDays }, (_, i) => {
    const base = seed[i % seed.length];
    return {
      day: i + 1,
      title: i < seed.length ? base.title : `Dia ${i + 1}: ${base.title}`,
      verseRef: base.verseRef,
      action: base.action,
    };
  });
}

export const GUIDED_PLANS: GuidedPlan[] = [
  {
    id: 'plan-eles-21',
    category: 'eles',
    track: 'eles',
    badge: '21 Dias · Dele para Eles (Rai)',
    title: 'Homem Segundo o Coração de Deus',
    subtitle: 'Disciplina espiritual, tricotomia (espírito, alma e corpo) e liderança servidora no lar.',
    totalDays: 21,
    steps: buildPlanSteps(
      [
        { title: 'Coração ensinável diante da Palavra', verseRef: '1 Samuel 13:14 ARA', action: 'Ore 5 min pedindo a Deus onde você precisa corrigir a rota hoje.' },
        { title: 'O espírito governando a alma e o corpo', verseRef: '1 Ts 5:23 ARA', action: 'Recuse um impulso de impaciência hoje e responda com mansidão.' },
        { title: 'Autoridade sem autoritarismo', verseRef: '1 Co 16:13-14 ARA', action: 'Sirva alguém da sua casa em algo prático sem esperar elogios.' },
        { title: 'Vigiar os olhos e a mente', verseRef: 'Salmos 101:3 ARA', action: 'Faça um jejum de redes sociais por 2 horas e leia 1 capítulo de Provérbios.' },
        { title: 'Sacerdócio à mesa', verseRef: 'Josué 24:15 ARA', action: 'Conduza uma breve oração de gratidão em casa hoje.' },
        { title: 'Firmeza nas batalhas em secreto', verseRef: 'Mateus 6:6 ARA', action: 'Reserve 10 min no quarto fechado só com Deus antes de dormir.' },
        { title: 'Honra e escuta ativa', verseRef: 'Efésios 5:25 ARA', action: 'Ouça sem interromper quem você ama por 10 minutos hoje.' },
      ],
      21
    ),
  },
  {
    id: 'plan-pureza-21',
    category: 'eles',
    track: 'eles',
    badge: '21 Dias · Firmeza no Secreto (Rai)',
    title: 'Desintoxicação & Pureza',
    subtitle: 'Plano discreto de 21 dias com passos diários e botão SOS para vencer tentações com a graça de Cristo.',
    totalDays: 21,
    hasSosButton: true,
    steps: buildPlanSteps(
      [
        { title: 'Filho, não escravo', verseRef: 'Gálatas 4:7 ARA', action: 'Declare hoje: “Não paro por medo, paro por amor ao Pai.”' },
        { title: 'Identificando gatilhos de cansaço', verseRef: '1 Pedro 5:8 ARA', action: 'Deixe o celular fora do quarto ou longe da cama esta noite.' },
        { title: 'Renovação da mente pela Palavra', verseRef: 'Romanos 12:2 ARA', action: 'Leia Filipenses 4:8 em voz alta sempre que vier um pensamento invasivo.' },
        { title: 'Fugir e buscar refúgio', verseRef: '2 Timóteo 2:22 ARA', action: 'Troque o tempo ocioso por uma caminhada ou episódio do Cast.' },
        { title: 'Prestação de contas e luz', verseRef: 'Tiago 5:16 ARA', action: 'Peça oração anônima no Mural de Intercessão hoje.' },
      ],
      21
    ),
  },
  {
    id: 'plan-elas-14',
    category: 'elas',
    track: 'elas',
    badge: '14 Dias · Dele para Elas (Lu)',
    title: 'Livre da Religiosidade & Identidade',
    subtitle: 'Troque o peso da culpa religiosa pelo descanso e intimidade direta com Jesus.',
    totalDays: 14,
    steps: buildPlanSteps(
      [
        { title: 'Relacionamento direto com Jesus', verseRef: 'Hebreus 4:16 ARA', action: 'Converse com Deus hoje com suas próprias palavras, sem fórmulas.' },
        { title: 'Descanso para a alma cansada', verseRef: 'Mateus 11:28-30 ARA', action: 'Escreva na Minha Carta um peso que você entrega a Jesus hoje.' },
        { title: 'Madeira de acácia revestida de ouro', verseRef: '2 Co 4:7 ARA', action: 'Agradeça a Deus pelo processo que Ele está moldando em você.' },
        { title: 'Liberação de perdão que destrava', verseRef: 'Efésios 4:32 ARA', action: 'Ore abençoando o nome de alguém que te feriu no passado.' },
        { title: 'Mulher sábia edifica o lar', verseRef: 'Provérbios 14:1 ARA', action: 'Envie uma palavra de encorajamento e paz para alguém da sua família.' },
        { title: 'Submissão à luz da Palavra', verseRef: 'Efésios 5:21 ARA', action: 'Medite no amor de Cristo que honra e valoriza sua identidade.' },
        { title: 'Voltando a Betel', verseRef: 'Gênesis 35:3 ARA', action: 'Relembre uma oração que Deus já respondeu e registre em Memórias de Betel.' },
      ],
      14
    ),
  },
  {
    id: 'plan-casal-21',
    category: 'casal',
    track: 'casal',
    badge: '21 Dias · Cordão de Três Dobras',
    title: 'Oração e Altar no Lar',
    subtitle: '21 dias simples para marido e esposa orarem juntos, fortalecerem o respeito e ouvirem o coração um do outro.',
    totalDays: 21,
    steps: buildPlanSteps(
      [
        { title: 'O Cordão de Três Dobras', verseRef: 'Eclesiastes 4:12 ARA', action: 'Deem as mãos por 2 minutos hoje e entreguem a semana a Cristo.' },
        { title: 'Ouvir vs. Escutar na prática', verseRef: 'Tiago 1:19 ARA', action: 'Pergunte: “Como está o seu coração hoje?” e apenas escute.' },
        { title: 'Respeito sem limites', verseRef: 'Efésios 5:33 ARA', action: 'Envie uma Carta Aberta no Altar agradecendo por uma virtude do cônjuge.' },
        { title: 'Perdão rápido antes do pôr do sol', verseRef: 'Efésios 4:26 ARA', action: 'Não deixem nenhuma mágoa dormir com vocês hoje.' },
        { title: 'Oração pelos filhos e pela casa', verseRef: 'Provérbios 22:6 ARA', action: 'Cadastrem juntos um novo Alvo de Oração da Família na aba Altar.' },
        { title: 'Mesa sem celular', verseRef: 'Salmos 128:3 ARA', action: 'Façam uma refeição juntos hoje com os celulares guardados.' },
        { title: 'Gratidão pela aliança', verseRef: '1 Ts 5:18 ARA', action: 'Compartilhem uma memória feliz do casamento e agradeçam a Deus.' },
      ],
      21
    ),
  },
];

// ============================================================================
// GUIA DE ESTUDO AUTOMÁTICO POR EPISÓDIO & PARSER DE CAPÍTULOS DO YOUTUBE
// ============================================================================
export function parseChapterSeconds(timeStr: string): number {
  const parts = String(timeStr || '0:00')
    .split(':')
    .map(n => parseInt(n, 10) || 0);
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return parts[0] || 0;
}

export function getStudyGuideForEpisode(ep: EpisodeItem): StudyGuide {
  if (ep.track === 'eles') {
    return {
      summaryPoints: [
        'O homem segundo o coração de Deus não é perfeito, mas mantém um coração ensinável diante da Palavra.',
        'Espírito conectado a Cristo governa a alma e educa o corpo — vencendo impulsos e passividade.',
        'Liderança bíblica no lar é serviço, escuta e firmeza mansa, nunca autoritarismo.',
      ],
      reflectionQuestions: [
        'Em qual área da sua casa Deus está te chamando hoje para assumir o sacerdócio com amor?',
        'Qual hábito precisa ser ajustado nesta semana para você guardar mais tempo no secreto com Deus?',
      ],
    };
  }
  if (ep.track === 'elas') {
    return {
      summaryPoints: [
        'A fé verdadeira nasce da identidade de filha amada, não do medo ou culpa religiosa.',
        'Você tem acesso direto a Jesus — o relacionamento diário traz clareza onde a ansiedade confunde.',
        'Liberar perdão e descansar no processo de Deus restaura a paz no coração e na casa.',
      ],
      reflectionQuestions: [
        'Qual peso de religiosidade ou autocobrança você pode entregar aos pés de Jesus hoje?',
        'Como você pode cultivar um momento real e leve de intimidade com Deus na sua rotina?',
      ],
    };
  }
  if (ep.track === 'vigilia') {
    return {
      summaryPoints: [
        'Separar a madrugada ou o meio-dia para orar realinha nossa casa à direção de Deus.',
        'A Palavra de Deus é lâmpada prática para decisões da família e proteção espiritual do lar.',
        'A oração perseverante gera Memórias de Betel — marcos de fidelidade que fortalecem nossa fé.',
      ],
      reflectionQuestions: [
        'Qual pedido específico da sua família você vai colocar diante de Deus nesta vigília?',
        'O que Deus já respondeu no passado que renova sua confiança para o hoje?',
      ],
    };
  }
  return {
    summaryPoints: [
      'Quando Cristo é a terceira dobra, o casamento encontra graça até nos dias de cansaço.',
      'Respeito e escuta verdadeira transformam a casa de um lugar de cobranças em um verdadeiro altar.',
      'Orar juntos e conversar à mesa sem distrações protege a aliança e abençoa as próximas gerações.',
    ],
    reflectionQuestions: [
      'Qual atitude prática de honra ou escuta podemos viver em casa ainda hoje?',
      'Como podemos proteger 10 minutos desta semana para orar de mãos dadas pelo nosso lar?',
    ],
  };
}

// ============================================================================
// OS 3 PILARES DA BASE: LEITURA DA PALAVRA, JEJUM E ORAÇÃO
// ============================================================================
export const BIBLE_READING_PLANS: BibleReadingPlan[] = [
  {
    id: 'biblia-lucas',
    badge: '📖 Leitura do Canal · 24 Capítulos',
    title: 'Evangelho de Lucas — Vida de Jesus',
    subtitle: 'Um capítulo por dia no ritmo das Lives de Oração do Rai & Lu.',
    totalChapters: 12,
    chapters: [
      { day: 1, ref: 'Lucas 1', focus: 'Para Deus não há impossíveis em Suas promessas.' },
      { day: 2, ref: 'Lucas 2', focus: 'Glória a Deus nas maiores alturas e paz na terra.' },
      { day: 3, ref: 'Lucas 3', focus: 'Preparai o caminho do Senhor, endireitai Suas veredas.' },
      { day: 4, ref: 'Lucas 4', focus: 'Jesus vence no deserto com “Está escrito”.' },
      { day: 5, ref: 'Lucas 5', focus: 'Lança a rede sob a Tua Palavra.' },
      { day: 6, ref: 'Lucas 6', focus: 'A casa firmada sobre a rocha permanece firme.' },
      { day: 7, ref: 'Lucas 7', focus: 'Fé que surpreende Jesus e restaura famílias.' },
      { day: 8, ref: 'Lucas 8', focus: 'Boa terra: ouvir, reter e frutificar com perseverança.' },
      { day: 9, ref: 'Lucas 9', focus: 'Negar-se a si mesmo e seguir a Cristo diariamente.' },
      { day: 10, ref: 'Lucas 10', focus: 'Maria escolheu a boa parte aos pés de Jesus.' },
      { day: 11, ref: 'Lucas 11', focus: 'Senhor, ensina-nos a orar.' },
      { day: 12, ref: 'Lucas 12', focus: 'Buscai primeiro o Reino de Deus sem ansiedade.' },
    ],
  },
  {
    id: 'biblia-proverbios',
    badge: '📖 Sabedoria no Lar · 15 Dias',
    title: 'Provérbios — Sabedoria para a Casa',
    subtitle: 'Um capítulo por dia para decisões, finanças, palavras e paz em família.',
    totalChapters: 10,
    chapters: [
      { day: 1, ref: 'Provérbios 1', focus: 'O temor do Senhor é o princípio do saber.' },
      { day: 2, ref: 'Provérbios 3', focus: 'Confia no Senhor de todo o teu coração.' },
      { day: 3, ref: 'Provérbios 4', focus: 'A vereda dos justos é como a luz da aurora (Pv 4:18).' },
      { day: 4, ref: 'Provérbios 10', focus: 'A bênção do Senhor enriquece e não acrescenta dores.' },
      { day: 5, ref: 'Provérbios 14', focus: 'A mulher sábia edifica a sua casa.' },
      { day: 6, ref: 'Provérbios 15', focus: 'A resposta branda desvia o furor.' },
      { day: 7, ref: 'Provérbios 16', focus: 'Consagra ao Senhor as tuas obras.' },
      { day: 8, ref: 'Provérbios 18', focus: 'A morte e a vida estão no poder da língua.' },
      { day: 9, ref: 'Provérbios 22', focus: 'Ensina a criança no caminho em que deve andar.' },
      { day: 10, ref: 'Provérbios 31', focus: 'Honra, virtude e temor ao Senhor no lar.' },
    ],
  },
  {
    id: 'biblia-salmos',
    badge: '📖 Paz & Secreto · 7 Dias',
    title: 'Salmos de Paz & Refúgio em Deus',
    subtitle: 'Para acalmar a mente, blindar o lar e descansar na presença do Altíssimo.',
    totalChapters: 7,
    chapters: [
      { day: 1, ref: 'Salmo 1', focus: 'Bem-aventurado quem tem prazer na Palavra dia e noite.' },
      { day: 2, ref: 'Salmo 23', focus: 'O Senhor é o meu pastor; nada me faltará.' },
      { day: 3, ref: 'Salmo 27', focus: 'O Senhor é a minha luz e a minha salvação.' },
      { day: 4, ref: 'Salmo 46', focus: 'Aquietai-vos e sabei que Eu sou Deus.' },
      { day: 5, ref: 'Salmo 91', focus: 'Aquele que habita no esconderijo do Altíssimo.' },
      { day: 6, ref: 'Salmo 121', focus: 'O meu socorro vem do Senhor, que fez o céu e a terra.' },
      { day: 7, ref: 'Salmo 127', focus: 'Se o Senhor não edificar a casa, em vão trabalham os que a edificam.' },
    ],
  },
];

export const FASTING_PRESETS: FastingPreset[] = [
  {
    id: 'fast-12h',
    label: 'Jejum Parcial (12h)',
    hours: 12,
    verseRef: 'Mateus 6:17-18 ARA',
    description: 'Entrega das primeiras 12 horas do dia em oração e dependência de Deus.',
    openingPrayer:
      '“Senhor, separo estas 12 horas para silenciar a carne e inclinar o meu espírito à Tua voz. Fala ao meu coração e guarda a minha casa, em nome de Jesus. Amém.”',
  },
  {
    id: 'fast-madrugada',
    label: 'Vigília da Madrugada (6h)',
    hours: 6,
    verseRef: 'Salmo 63:1 ARA',
    description: 'Consagração especial unida à Quarta Vigília (03:00 AM).',
    openingPrayer:
      '“Ó Deus, Tu és o meu Deus forte; eu Te busco ansiosamente nesta madrugada. Enche meu lar da Tua paz e direção. Amém.”',
  },
  {
    id: 'fast-daniel',
    label: 'Jejum de Daniel (24h)',
    hours: 24,
    verseRef: 'Daniel 10:2-3 ARA',
    description: 'Abstinência de manjares, doces e carnes — foco em clareza espiritual e santificação.',
    openingPrayer:
      '“Pai, como Daniel, entrego minhas preferências para buscar sabedoria e discernimento do alto. Revela a Tua vontade para minha família. Amém.”',
  },
  {
    id: 'fast-ester',
    label: 'Clamor de Ester (24h)',
    hours: 24,
    verseRef: 'Ester 4:16 ARA',
    description: 'Jejum de intercessão intensa por livramento, restauração e causas impossíveis.',
    openingPrayer:
      '“Senhor dos Exércitos, coloco diante do Teu trono esta causa impossível. Age com favor e graça onde nossas mãos não alcançam. Amém.”',
  },
  {
    id: 'fast-telas',
    label: 'Jejum de Telas & Redes (12h)',
    hours: 12,
    verseRef: 'Salmo 46:10 ARA',
    description: 'Pausa das redes sociais e distrações para ler a Palavra e ouvir a família.',
    openingPrayer:
      '“Senhor, desconecto do barulho do mundo para me conectar totalmente à Tua presença e à minha casa hoje. Amém.”',
  },
];
