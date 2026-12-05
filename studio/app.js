/* ==========================================================================
   CARTA ABERTA · STUDIO CELESTIAL (v2) — APP LOGIC & LIVE API SYNC
   Curated Design Engineer UI/UX connected 100% to the live VPS backend API
   ========================================================================== */

const API_BASE =
  window.location.protocol.startsWith('http') &&
  window.location.hostname !== 'localhost' &&
  window.location.hostname !== '127.0.0.1'
    ? window.location.origin
    : 'https://cartaaberta.76.13.174.70.sslip.io';

const STORE_KEYS = {
  jwt: 'carta_v2_jwt',
  persona: 'carta_v2_persona',
  pillars: 'carta_v2_pillars',
  activeFast: 'carta_v2_active_fast',
  progress: 'carta_v2_progress',
  notes: 'carta_v2_notes',
  clientId: 'carta_v2_client_id',
  vigilia: 'carta_v2_vigilia',
};

const DEVOTIONALS = {
  eles: {
    kicker: 'PALAVRA DE HOJE · COM RAI (ELES)',
    title: 'Homem segundo o coração de Deus',
    verse: '“Vigiai, estai firmes na fé, portai-vos varonilmente, fortalecei-vos. Todos os vossos atos sejam feitos com amor.”',
    ref: '1 Coríntios 16:13-14 · ARA',
    prayer: '“Antes de começarmos, Senhor, esvaziamo-nos dos nossos achismos e colocamos este momento diante de Ti. Fala conosco pela Tua Palavra, em nome de Jesus. Amém.”',
    paragraphs: [
      'Ser o homem segundo o coração de Deus não significa ser perfeito, mas ter o coração ensinável, disposto a corrigir a rota quando a Palavra confronta.',
      'Somos corpo, alma e espírito. Quando o espírito conectado a Deus governa, vencemos os impulsos e lideramos o lar com firmeza mansa.',
      'Hoje, escolha servir, ouvir e proteger a paz da sua casa antes de cobrar qualquer coisa.',
    ],
    question: 'Qual atitude prática você precisa ajustar hoje para liderar sua casa com firmeza e amor?',
  },
  elas: {
    kicker: 'PALAVRA DE HOJE · COM LU (ELAS)',
    title: 'Filha, não escrava da religiosidade',
    verse: '“Assim, já não és escravo, porém filho; e, sendo filho, também herdeiro por Deus.”',
    ref: 'Gálatas 4:7 · ARA',
    prayer: '“Senhor, esvaziamo-nos dos nossos achismos. Que a Tua verdade nos liberte de todo peso religioso e nos faça descansar como filhas amadas. Amém.”',
    paragraphs: [
      'A religiosidade faz você parar por medo de ser punida; a filiação faz você obedecer por amor a quem já te amou primeiro.',
      'Você tem acesso direto a Jesus. O relacionamento diário com Deus traz clareza onde os olhos naturais não acessam.',
      'Descansa hoje o coração: Deus é autoridade, não autoritário. Ele te molda com graça e paz.',
    ],
    question: 'Em que área você tem agido por culpa religiosa em vez de descansar na sua identidade de filha?',
  },
  casal: {
    kicker: 'PALAVRA DE HOJE · RAI & LU (CASAL)',
    title: 'Nossa casa, um verdadeiro altar',
    verse: '“Melhor é serem dois do que um... o cordão de três dobras não se rebenta com facilidade.”',
    ref: 'Eclesiastes 4:9-12 · ARA',
    prayer: '“Senhor, entregamos o nosso casamento e a nossa casa nas Tuas mãos. Sê o centro da nossa mesa e ensina-nos a caminhar como cordão de três dobras. Amém.”',
    paragraphs: [
      'O casamento não se sustenta apenas com força humana. Quando Cristo é a terceira dobra, até os dias de cansaço se tornam lugar de graça.',
      'Não há limites para o respeito no casamento — e o respeito começa quando passamos de apenas “ouvir” para realmente “escutar” o coração do cônjuge.',
      'Separem 5 minutos hoje à mesa, de mãos dadas, para orar e agradecer pela vida um do outro.',
    ],
    question: 'Em que momento desta semana podemos tirar 10 minutos sem celular para orar juntos pela nossa casa?',
  },
};

const BIBLE_PLANS = [
  {
    id: 'biblia-lucas',
    badge: '📖 Leitura do Canal · 12 Capítulos',
    title: 'Evangelho de Lucas — Vida de Jesus',
    subtitle: 'Um capítulo por dia no ritmo das Lives de Oração do Rai & Lu.',
    items: [
      { day: 1, title: 'Lucas 1', focus: 'Para Deus não há impossíveis em Suas promessas.' },
      { day: 2, title: 'Lucas 2', focus: 'Glória a Deus nas maiores alturas e paz na terra.' },
      { day: 3, title: 'Lucas 3', focus: 'Preparai o caminho do Senhor, endireitai Suas veredas.' },
      { day: 4, title: 'Lucas 4', focus: 'Jesus vence no deserto com “Está escrito”.' },
      { day: 5, title: 'Lucas 5', focus: 'Lança a rede sob a Tua Palavra.' },
      { day: 6, title: 'Lucas 6', focus: 'A casa firmada sobre a rocha permanece firme.' },
      { day: 7, title: 'Lucas 7', focus: 'Fé que surpreende Jesus e restaura famílias.' },
      { day: 8, title: 'Lucas 8', focus: 'Boa terra: ouvir, reter e frutificar com perseverança.' },
      { day: 9, title: 'Lucas 9', focus: 'Negar-se a si mesmo e seguir a Cristo diariamente.' },
      { day: 10, title: 'Lucas 10', focus: 'Maria escolheu a boa parte aos pés de Jesus.' },
      { day: 11, title: 'Lucas 11', focus: 'Senhor, ensina-nos a orar.' },
      { day: 12, title: 'Lucas 12', focus: 'Buscai primeiro o Reino de Deus sem ansiedade.' },
    ],
  },
  {
    id: 'biblia-proverbios',
    badge: '📖 Sabedoria no Lar · 10 Capítulos',
    title: 'Provérbios — Sabedoria para a Casa',
    subtitle: 'Decisões, finanças, palavras mansas e proteção para a família.',
    items: [
      { day: 1, title: 'Provérbios 1', focus: 'O temor do Senhor é o princípio do saber.' },
      { day: 2, title: 'Provérbios 3', focus: 'Confia no Senhor de todo o teu coração.' },
      { day: 3, title: 'Provérbios 4', focus: 'A vereda dos justos é como a luz da aurora (Pv 4:18).' },
      { day: 4, title: 'Provérbios 10', focus: 'A bênção do Senhor enriquece e não acrescenta dores.' },
      { day: 5, title: 'Provérbios 14', focus: 'A mulher sábia edifica a sua casa.' },
      { day: 6, title: 'Provérbios 15', focus: 'A resposta branda desvia o furor.' },
      { day: 7, title: 'Provérbios 16', focus: 'Consagra ao Senhor as tuas obras.' },
      { day: 8, title: 'Provérbios 18', focus: 'A morte e a vida estão no poder da língua.' },
      { day: 9, title: 'Provérbios 22', focus: 'Ensina a criança no caminho em que deve andar.' },
      { day: 10, title: 'Provérbios 31', focus: 'Honra, virtude e temor ao Senhor no lar.' },
    ],
  },
  {
    id: 'biblia-salmos',
    badge: '📖 Paz & Secreto · 7 Capítulos',
    title: 'Salmos de Paz & Refúgio em Deus',
    subtitle: 'Para acalmar a mente, blindar o lar e descansar no Altíssimo.',
    items: [
      { day: 1, title: 'Salmo 1', focus: 'Prazer na Palavra dia e noite.' },
      { day: 2, title: 'Salmo 23', focus: 'O Senhor é o meu pastor; nada me faltará.' },
      { day: 3, title: 'Salmo 27', focus: 'O Senhor é a minha luz e a minha salvação.' },
      { day: 4, title: 'Salmo 46', focus: 'Aquietai-vos e sabei que Eu sou Deus.' },
      { day: 5, title: 'Salmo 91', focus: 'Habitar no esconderijo do Altíssimo.' },
      { day: 6, title: 'Salmo 121', focus: 'O meu socorro vem do Senhor.' },
      { day: 7, title: 'Salmo 127', focus: 'Se o Senhor não edificar a casa, em vão trabalham.' },
    ],
  },
];

const GUIDED_PLANS = [
  {
    id: 'plan-eles-21',
    badge: '🗓️ 21 Dias · Dele para Eles (Rai)',
    title: 'Homem Segundo o Coração de Deus',
    subtitle: 'Tricotomia (espírito, alma e corpo), disciplina e sacerdócio no lar.',
    items: Array.from({ length: 21 }, (_, i) => ({
      day: i + 1,
      title: `Dia ${i + 1} · Firmeza e Mansidão`,
      focus: 'Separe 10 minutos no secreto, leia 1 capítulo de Provérbios e sirva sua casa hoje.',
    })),
  },
  {
    id: 'plan-elas-14',
    badge: '🗓️ 14 Dias · Dele para Elas (Lu)',
    title: 'Livre da Religiosidade & Identidade',
    subtitle: 'Troque o peso religioso pelo descanso e intimidade direta com Jesus.',
    items: Array.from({ length: 14 }, (_, i) => ({
      day: i + 1,
      title: `Dia ${i + 1} · Identidade de Filha`,
      focus: 'Converse com Deus sem fórmulas, libere perdão e registre uma gratidão na Minha Carta.',
    })),
  },
  {
    id: 'plan-casal-21',
    badge: '🗓️ 21 Dias · Cordão de Três Dobras',
    title: 'Oração e Altar no Lar',
    subtitle: '21 passos práticos para marido e esposa orarem juntos e fortalecerem o respeito.',
    items: Array.from({ length: 21 }, (_, i) => ({
      day: i + 1,
      title: `Dia ${i + 1} · Juntos no Altar`,
      focus: 'Deem as mãos por 2 minutos à mesa e agradeçam por algo específico um no outro.',
    })),
  },
];

const TRILHAS_CAST = [
  { id: 'tr-eles', badge: '👨 Dele para Eles · Rai', title: 'Formação Espiritual para Homens', subtitle: 'Tricotomia, pureza no secreto e atitudes do homem cristão.', query: 'eles' },
  { id: 'tr-elas', badge: '👩 Dele para Elas · Lu', title: 'Fé Real, Perdão & Submissão Bíblica', subtitle: 'Cura emocional, liberdade da religiosidade e propósito.', query: 'elas' },
  { id: 'tr-casal', badge: '💑 Casais · Rai & Lu', title: 'Juntos no Altar — Casamento & Filhos', subtitle: 'Respeito no casamento, ouvir vs. escutar e vida de oração em casa.', query: 'casamento' },
  { id: 'tr-vigilia', badge: '🕯️ Quarta Vigília', title: 'Lives de Oração & Série Lucas', subtitle: 'Encontros de oração nas quartas 12h e madrugadas às 03h.', query: 'live' },
];

const FASTING_PRESETS = [
  { id: 'f12', label: 'Parcial (12h)', hours: 12, ref: 'Mateus 6:17-18 · ARA', desc: 'Consagração das primeiras 12 horas do dia buscando direção e paz.', prayer: '“Senhor, separo estas 12 horas para silenciar a carne e inclinar meu espírito à Tua voz. Guarda minha casa, em nome de Jesus. Amém.”' },
  { id: 'f6', label: 'Madrugada (6h)', hours: 6, ref: 'Salmo 63:1 · ARA', desc: 'Entrega unida à Quarta Vigília (03:00 AM).', prayer: '“Ó Deus, Tu és o meu Deus forte; eu Te busco ansiosamente nesta madrugada. Enche meu lar da Tua luz. Amém.”' },
  { id: 'fdan', label: 'Daniel (24h)', hours: 24, ref: 'Daniel 10:2-3 · ARA', desc: 'Abstinência de manjares e doces para clareza espiritual e discernimento.', prayer: '“Pai, como Daniel, busco sabedoria do alto. Revela a Tua vontade perfeita para minha família. Amém.”' },
  { id: 'fest', label: 'Ester (24h)', hours: 24, ref: 'Ester 4:16 · ARA', desc: 'Clamor intenso por livramento, cura e causas impossíveis.', prayer: '“Senhor dos Exércitos, coloco diante do Teu trono esta causa impossível. Age com favor onde nossas mãos não alcançam. Amém.”' },
  { id: 'ftel', label: 'Telas & Redes (12h)', hours: 12, ref: 'Salmo 46:10 · ARA', desc: 'Silenciar notificações e redes sociais para ouvir Deus e a família.', prayer: '“Senhor, desconecto do barulho do mundo para me conectar à Tua Palavra e à minha casa hoje. Amém.”' },
];

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function jsArg(str) {
  return escapeHtml(JSON.stringify(String(str ?? '')));
}

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {}
}

// ==================== APP STATE ====================
const state = {
  view: 'inicio',
  palavraTab: 'biblia',
  altarTab: 'oracao',
  castTab: 'recent',
  cartaFilter: 'all',
  journalType: 'Reflexão',
  persona: localStorage.getItem(STORE_KEYS.persona) || 'casal',
  jwt: localStorage.getItem(STORE_KEYS.jwt) || '',
  clientId: localStorage.getItem(STORE_KEYS.clientId) || (() => {
    const id = `v2-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    try { localStorage.setItem(STORE_KEYS.clientId, id); } catch {}
    return id;
  })(),
  user: null,
  vigiliaReminded: localStorage.getItem(STORE_KEYS.vigilia) === 'true',
  pillars: (() => {
    const saved = loadJson(STORE_KEYS.pillars, { date: todayKey(), word: false, fast: false, prayer: false, streak: 1 });
    if (saved.date !== todayKey()) {
      const had = saved.word || saved.fast || saved.prayer;
      return { date: todayKey(), word: false, fast: false, prayer: false, streak: had ? (saved.streak || 1) + 1 : 1 };
    }
    return saved;
  })(),
  activeFast: loadJson(STORE_KEYS.activeFast, null),
  selectedFastId: 'f12',
  progress: loadJson(STORE_KEYS.progress, {
    watchedEpisodeIds: [],
    favoriteEpisodeIds: [],
    planCheckins: {},
    fastingLogs: [],
    highlightedVerses: [],
  }),
  notes: loadJson(STORE_KEYS.notes, [
    { id: 'n1', type: 'Memória de Betel', date: 'Recente', text: 'Deus trouxe paz para nossa mesa quando começamos a orar juntos todos os dias.' },
    { id: 'n2', type: 'Reflexão', date: 'Hoje', text: '“O cordão de três dobras não se rebenta com facilidade.” — Eclesiastes 4:12' },
  ]),
  videos: [],
  poll: null,
  prayers: [],
  testimonies: [],
  questions: [],
  notifications: [],
  couple: null,
  coupleGoals: [
    { id: 'g1', text: 'Orar juntos à mesa 3x esta semana', answered: false },
    { id: 'g2', text: 'Sabedoria e provisão para nossa família', answered: false },
  ],
  coupleLetters: [
    { id: 'cl1', title: 'Obrigado por caminhar comigo ♥', body: 'Oro todos os dias para que Cristo permaneça como o centro do nosso lar.', from: 'Casal Carta Aberta', date: 'Recente' },
  ],
  prayerPresetMin: 20,
  prayerRemainingSec: 20 * 60,
  prayerRunning: false,
  prayerInterval: null,
  cardPayload: { quote: '', ref: '' },
  cardStyle: 'celestial',
};

// ==========================================================================
// MODERN-WEB-GUIDANCE: TOP-LAYER EXIT FALLBACK & CLOSEDBY FALLBACK
// ==========================================================================
let supportsDisplayTransitionCache;
function canTransitionDisplay() {
  if (supportsDisplayTransitionCache !== undefined) return supportsDisplayTransitionCache;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) return false;
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransitionCache = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransitionCache;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

async function closeTopLayer(dialog) {
  if (!dialog || !dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const anims = dialog.getAnimations ? dialog.getAnimations({ subtree: true }) : [];
    if (anims.length > 0) {
      await Promise.race([
        Promise.allSettled(anims.map(a => a.finished)),
        new Promise(r => setTimeout(r, 450)),
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }
  dialog.close();
}

function openDialogById(id) {
  const dlg = document.getElementById(id);
  if (!dlg) return;
  dlg.removeAttribute('data-closing');
  if (!dlg.open) dlg.showModal();
  window.CartaSound?.chime('tap');
}

function initDialogFallbacks() {
  const dialogs = document.querySelectorAll('dialog[closedby="any"]');
  const outside = (e, d) => {
    const r = d.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  dialogs.forEach(dlg => {
    dlg.addEventListener('cancel', e => {
      e.preventDefault();
      if (dlg.id === 'dlgPlayer') closePlayerDialog();
      else closeTopLayer(dlg);
    });
    dlg.addEventListener('close', () => {
      dlg.returnValue = '';
    });
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      dlg.addEventListener('pointerdown', e => { pressedOutside = outside(e, dlg); });
      dlg.addEventListener('pointerup', e => {
        if (pressedOutside && outside(e, dlg)) {
          if (dlg.id === 'dlgPlayer') closePlayerDialog();
          else closeTopLayer(dlg);
        }
      });
    }
  });
}

// ==========================================================================
// MODERN-WEB-GUIDANCE: DARK MODE TWO-STATE + THREE-STATE TOGGLE
// ==========================================================================
function getSystemScheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredScheme() {
  try {
    const s = localStorage.getItem('carta-color-scheme');
    return s === 'light' || s === 'dark' ? s : null;
  } catch {
    return null;
  }
}

function applyScheme(value) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) meta.setAttribute('content', value || 'light dark');
  try {
    if (value === 'light' || value === 'dark') localStorage.setItem('carta-color-scheme', value);
    else localStorage.removeItem('carta-color-scheme');
  } catch {}
  window.CartaShader?.redrawOnce();
}

function toggleThemeScheme() {
  const stored = getStoredScheme();
  const sys = getSystemScheme();
  const rendered = stored || sys;
  const target = rendered === 'dark' ? 'light' : 'dark';
  applyScheme(target === sys ? null : target);
  window.CartaSound?.chime('tap');
  showToast(target === 'dark' ? '🌙 Quarta Vigília ativado' : '☀️ Branco Celestial ativado');
}

function setExplicitScheme(mode) {
  applyScheme(mode === 'system' ? null : mode);
  renderAccountModal();
  window.CartaSound?.chime('tap');
}

window.addEventListener('storage', e => {
  if (e.key === 'carta-color-scheme') {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.setAttribute('content', e.newValue || 'light dark');
    window.CartaShader?.redrawOnce();
  }
});

// ==========================================================================
// AMBIENT MOTION PAUSE (WCAG 2.2.2) & TACTILE CHIME SOUND TOGGLE
// ==========================================================================
function toggleAmbientMotion() {
  const nextPaused = !window.CartaShader?.isPaused();
  window.CartaShader?.setPaused(nextPaused);
  const btn = document.getElementById('btnToggleMotion');
  const icon = document.getElementById('motionIcon');
  if (icon) icon.className = nextPaused ? 'ph ph-play' : 'ph ph-pause';
  if (btn) btn.setAttribute('aria-label', nextPaused ? 'Retomar animações de fundo' : 'Pausar animações de fundo');
  showToast(nextPaused ? 'Animações de fundo pausadas' : '✨ Brilho celestial retomado');
}

function toggleSoundFx() {
  const enabled = window.CartaSound?.toggle();
  const icon = document.getElementById('soundIcon');
  const btn = document.getElementById('btnToggleSound');
  if (icon) icon.className = enabled ? 'ph-duotone ph-speaker-high' : 'ph ph-speaker-simple-slash';
  if (btn) btn.setAttribute('aria-label', enabled ? 'Silenciar sons de toque' : 'Ativar sons suaves ao toque');
  showToast(enabled ? '🎵 Sons suaves ativados' : 'Sons de toque silenciados');
}

// ==========================================================================
// API CLIENT & SYNC
// ==========================================================================
async function apiReq(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (state.jwt) headers.Authorization = `Bearer ${state.jwt}`;
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Erro ao comunicar com o servidor.');
  return data;
}

async function syncAllFromApi() {
  // Handle OAuth return token (?oauth_token=...)
  const params = new URLSearchParams(window.location.search);
  const oauthToken = params.get('oauth_token');
  if (oauthToken) {
    state.jwt = oauthToken;
    try { localStorage.setItem(STORE_KEYS.jwt, oauthToken); } catch {}
    window.history.replaceState({}, document.title, window.location.pathname);
  }

  if (state.jwt) {
    apiReq('/api/auth/me')
      .then(({ user }) => {
        state.user = user;
        updateHeaderUser();
      })
      .catch(() => {});

    apiReq('/api/user/progress')
      .then(({ progress }) => {
        if (progress) {
          state.progress = { ...state.progress, ...progress };
          saveJson(STORE_KEYS.progress, state.progress);
          renderPalavra();
          renderCast();
          renderFasting();
        }
      })
      .catch(() => {});

    apiReq('/api/couple/state')
      .then(({ couple }) => {
        if (couple) {
          state.couple = couple;
          if (couple.goals?.length) state.coupleGoals = couple.goals;
          if (couple.letters?.length) state.coupleLetters = couple.letters;
          renderCouple();
        }
      })
      .catch(() => {});
  }

  apiReq('/api/youtube/live-status')
    .then(st => {
      const rib = document.getElementById('liveRibbon');
      if (rib) {
        rib.hidden = !st.isLiveNow;
        if (st.liveUrl) rib.href = st.liveUrl;
        if (st.title) document.getElementById('liveRibbonTitle').textContent = st.title;
      }
    })
    .catch(() => {});

  apiReq('/api/youtube/videos')
    .then(({ videos }) => {
      if (Array.isArray(videos) && videos.length > 0) {
        state.videos = videos;
        renderHomeFeaturedVideo();
        renderCast();
      }
    })
    .catch(() => {});

  apiReq(`/api/polls/active?voterId=${encodeURIComponent(state.user?.id || state.clientId)}`)
    .then(({ poll }) => {
      state.poll = poll;
      renderPoll();
    })
    .catch(() => {});

  apiReq('/api/prayers')
    .then(({ prayers }) => {
      if (Array.isArray(prayers)) {
        state.prayers = prayers;
        renderPrayers();
      }
    })
    .catch(() => {});

  apiReq('/api/testimonies')
    .then(({ testimonies }) => {
      if (Array.isArray(testimonies)) state.testimonies = testimonies;
    })
    .catch(() => {});

  apiReq('/api/questions')
    .then(({ questions }) => {
      if (Array.isArray(questions)) state.questions = questions;
    })
    .catch(() => {});

  apiReq('/api/notifications')
    .then(({ notifications }) => {
      if (Array.isArray(notifications)) {
        state.notifications = notifications;
        renderNotifications();
      }
    })
    .catch(() => {});
}

function saveProgressToServer() {
  saveJson(STORE_KEYS.progress, state.progress);
  if (state.jwt) {
    apiReq('/api/user/progress', { method: 'PUT', body: JSON.stringify(state.progress) }).catch(() => {});
  }
}

// ==========================================================================
// NAVIGATION, SLIDING PILLS & SPOTLIGHT TRACKING
// ==========================================================================
function positionThumb(containerSelector, activeSelector, thumbSelector) {
  const box = document.querySelector(containerSelector);
  if (!box) return;
  const active = box.querySelector(activeSelector);
  const thumb = box.querySelector(thumbSelector);
  if (!active || !thumb) return;
  thumb.style.width = `${active.offsetWidth}px`;
  thumb.style.transform = `translateX(${active.offsetLeft}px)`;
}

function positionAllSlidingThumbs() {
  positionThumb('#floatingDock', '.dock-item.active', '#dockIndicator');
  document.querySelectorAll('.segmented-bar').forEach(bar => {
    const active = bar.querySelector('.seg-btn.active');
    const thumb = bar.querySelector('.segmented-thumb');
    if (active && thumb) {
      thumb.style.width = `${active.offsetWidth}px`;
      thumb.style.transform = `translateX(${active.offsetLeft}px)`;
    }
  });
}

function switchView(view) {
  state.view = view;
  document.querySelectorAll('.view-section').forEach(sec => {
    sec.classList.toggle('active', sec.id === `view-${view}`);
  });
  document.querySelectorAll('.dock-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === view);
  });
  requestAnimationFrame(positionAllSlidingThumbs);
  window.scrollTo({ top: 0, behavior: 'smooth' });
  window.CartaSound?.chime('tap');
}

function initSpotlightPointer() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.addEventListener('pointermove', e => {
    const card = e.target.closest?.('.spotlight-card');
    if (card) {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);

      if (!prefersReduced && card.classList.contains('tilt-card') && !window.CartaShader?.isPaused()) {
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-ny * 5.5).toFixed(2)}deg) rotateY(${(nx * 5.5).toFixed(2)}deg) translateY(-4px)`;
      }
    }
  }, { passive: true });

  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

// ==========================================================================
// HEADER, HERO & 3 PILLARS
// ==========================================================================
function updateHeaderUser() {
  const name = state.user?.name || 'Família';
  const first = name.split(' ')[0];
  document.getElementById('headerGreeting').textContent = `Paz, ${first}`;
  const btn = document.getElementById('btnAvatar');
  if (state.user?.avatarUrl) {
    btn.innerHTML = `<img src="${escapeHtml(state.user.avatarUrl)}" alt="${escapeHtml(name)}" />`;
  } else {
    const ini = name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('') || 'CA';
    btn.innerHTML = `<span>${escapeHtml(ini)}</span>`;
  }
}

function setPersona(p) {
  state.persona = p;
  try { localStorage.setItem(STORE_KEYS.persona, p); } catch {}
  renderHero();
  window.CartaSound?.chime('tap');
}

function renderHero() {
  const dev = DEVOTIONALS[state.persona] || DEVOTIONALS.casal;
  document.getElementById('heroPersonaKicker').textContent = dev.kicker;
  document.getElementById('heroTitle').textContent = dev.title;
  document.getElementById('heroVerse').textContent = dev.verse;
  document.getElementById('heroRef').textContent = dev.ref;
  document.querySelectorAll('[data-persona]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.persona === state.persona);
  });
}

function persistPillars() {
  saveJson(STORE_KEYS.pillars, state.pillars);
  renderPillars();
}

function togglePillar(key) {
  state.pillars[key] = !state.pillars[key];
  persistPillars();
  const doneCount = (state.pillars.word ? 1 : 0) + (state.pillars.fast || state.activeFast ? 1 : 0) + (state.pillars.prayer ? 1 : 0);
  window.CartaSound?.chime(doneCount === 3 ? 'celestial' : 'soft');
  if (doneCount === 3) showToast('✨ Base de Hoje Consagrada! Palavra + Jejum + Oração');
}

function markPillarDone(key) {
  if (!state.pillars[key]) {
    state.pillars[key] = true;
    persistPillars();
  }
}

function renderPillars() {
  const fastActive = Boolean(state.activeFast);
  const wordDone = Boolean(state.pillars.word);
  const fastDone = Boolean(state.pillars.fast || fastActive);
  const prayerDone = Boolean(state.pillars.prayer);
  const count = (wordDone ? 1 : 0) + (fastDone ? 1 : 0) + (prayerDone ? 1 : 0);

  document.getElementById('pillarsBadge').textContent =
    count === 3 ? `✦ 3 / 3 · ${state.pillars.streak}d` : `${count} / 3 hoje`;
  document.getElementById('pillarsProgressFill').style.width = `${Math.round((count / 3) * 100)}%`;

  document.getElementById('pillarRowWord').classList.toggle('done', wordDone);
  document.getElementById('pillarWordTag').textContent = wordDone ? '✓ Lida hoje' : 'Marcar lida';

  document.getElementById('pillarRowFast').classList.toggle('done', fastDone);
  document.getElementById('pillarFastTag').textContent = fastActive ? '✦ Em andamento' : state.pillars.fast ? '✓ Consagrado' : 'Consagrar';

  document.getElementById('pillarRowPrayer').classList.toggle('done', prayerDone);
  document.getElementById('pillarPrayerTag').textContent = prayerDone ? '✓ Feita hoje' : 'Marcar feita';

  document.getElementById('vigiliaStripSub').textContent = state.vigiliaReminded
    ? '🔔 Lembrete ativo · Sexta 03:00'
    : 'Sexta · Lucas 4 · Ativar lembrete';
}

function toggleVigiliaAlert() {
  state.vigiliaReminded = !state.vigiliaReminded;
  try { localStorage.setItem(STORE_KEYS.vigilia, String(state.vigiliaReminded)); } catch {}
  renderPillars();
  window.CartaSound?.chime('soft');
  showToast(state.vigiliaReminded ? '🔔 Lembrete da Quarta Vigília (03h) ativado!' : 'Lembrete desativado.');
}

// ==========================================================================
// HOME YOUTUBE FEATURED VIDEO & POLL
// ==========================================================================
function renderHomeFeaturedVideo() {
  const wrap = document.getElementById('homeFeaturedVideo');
  const ep = state.videos[0];
  if (!ep) {
    wrap.innerHTML = `<p class="card-lead">Acesse o canal <a href="https://www.youtube.com/@cartabertacast" target="_blank" rel="noopener">@cartabertacast</a> no YouTube.</p>`;
    return;
  }
  wrap.innerHTML = `
    <button type="button" class="yt-hero-box" onclick="openVideoPlayer('${escapeHtml(ep.id)}')">
      <div class="yt-thumb-stage">
        <img src="${escapeHtml(ep.thumbnailUrl)}" alt="${escapeHtml(ep.title)}" loading="lazy" />
        <span class="yt-play-orb" aria-hidden="true"><i class="ph-duotone ph-play"></i></span>
      </div>
      <div class="yt-meta-pad">
        <h4>${escapeHtml(ep.title)}</h4>
        <p>${escapeHtml(ep.publishedLabel || '')} · ${escapeHtml(ep.seriesLabel || 'Carta Aberta Cast')}</p>
      </div>
    </button>
  `;
}

function renderPoll() {
  const card = document.getElementById('homePollCard');
  if (!state.poll) {
    card.style.display = 'none';
    return;
  }
  card.style.display = '';
  document.getElementById('pollQuestion').textContent = state.poll.question;
  const wrap = document.getElementById('pollOptionsWrap');
  const total = state.poll.totalVotes || 0;
  wrap.innerHTML = (state.poll.options || [])
    .map(opt => {
      const pct = total > 0 ? Math.round(((opt.votes || 0) / total) * 100) : 0;
      return `
        <button type="button" class="poll-opt-btn" ${state.poll.hasVoted ? 'disabled' : ''} onclick="votePoll('${escapeHtml(opt.id)}')">
          <div class="poll-opt-head">
            <span>${escapeHtml(opt.label)}</span>
            ${state.poll.hasVoted ? `<span>${pct}%</span>` : ''}
          </div>
          ${state.poll.hasVoted ? `<div class="progress-shell" style="margin-top:8px;"><div class="progress-fill" style="width:${pct}%"></div></div>` : ''}
        </button>`;
    })
    .join('');
  document.getElementById('pollFooter').textContent = state.poll.hasVoted
    ? `✓ Obrigado por participar · ${total} votos`
    : 'Toque em uma opção para votar no próximo tema';
}

async function votePoll(optionId) {
  if (!state.poll || state.poll.hasVoted) return;
  window.CartaSound?.chime('soft');
  try {
    const res = await apiReq(`/api/polls/${encodeURIComponent(state.poll.id)}/vote`, {
      method: 'POST',
      body: JSON.stringify({ optionId, voterId: state.user?.id || state.clientId }),
    });
    if (res.poll) {
      state.poll = res.poll;
      renderPoll();
      showToast('Voto registrado! ✨');
    }
  } catch {
    showToast('Não foi possível registrar seu voto agora.');
  }
}

// ==========================================================================
// PALAVRA (PILAR 1: BÍBLIA · PLANOS 14/21D · TRILHAS)
// ==========================================================================
function setPalavraTab(tab) {
  state.palavraTab = tab;
  document.querySelectorAll('[data-segmented="palavra"] .seg-btn').forEach(b => {
    const active = b.dataset.segVal === tab;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', String(active));
  });
  positionAllSlidingThumbs();
  renderPalavra();
  window.CartaSound?.chime('tap');
}

function renderPalavra() {
  const grid = document.getElementById('palavraGrid');
  if (state.palavraTab === 'biblia') {
    grid.innerHTML = BIBLE_PLANS.map((bp, i) => {
      const done = (state.progress.planCheckins?.[bp.id] || []).length;
      const pct = Math.round((done / bp.items.length) * 100);
      return `
        <button type="button" class="beam-card spotlight-card plan-card reveal-item" style="--stagger:${i}" onclick="openPlanModal('biblia','${bp.id}')">
          <div>
            <span class="sacred-kicker accent">${escapeHtml(bp.badge)}</span>
            <h3 class="card-h3">${escapeHtml(bp.title)}</h3>
            <p class="card-lead">${escapeHtml(bp.subtitle)}</p>
          </div>
          <div>
            <div class="card-head-row" style="align-items:center;">
              <span class="sacred-footnote" style="margin:0;">${done}/${bp.items.length} capítulos</span>
              <span class="sacred-kicker accent">${pct}%</span>
            </div>
            <div class="progress-shell" style="margin-top:8px;"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
        </button>`;
    }).join('');
  } else if (state.palavraTab === 'planos') {
    grid.innerHTML = GUIDED_PLANS.map((pl, i) => {
      const done = (state.progress.planCheckins?.[pl.id] || []).length;
      const pct = Math.round((done / pl.items.length) * 100);
      return `
        <button type="button" class="beam-card spotlight-card plan-card reveal-item" style="--stagger:${i}" onclick="openPlanModal('planos','${pl.id}')">
          <div>
            <span class="sacred-kicker accent">${escapeHtml(pl.badge)}</span>
            <h3 class="card-h3">${escapeHtml(pl.title)}</h3>
            <p class="card-lead">${escapeHtml(pl.subtitle)}</p>
          </div>
          <div>
            <div class="card-head-row" style="align-items:center;">
              <span class="sacred-footnote" style="margin:0;">${done}/${pl.items.length} dias</span>
              <span class="sacred-kicker accent">${pct}%</span>
            </div>
            <div class="progress-shell" style="margin-top:8px;"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
        </button>`;
    }).join('');
  } else {
    grid.innerHTML = TRILHAS_CAST.map((tr, i) => `
      <button type="button" class="surface-card spotlight-card plan-card reveal-item" style="--stagger:${i}" onclick="openTrilhaInCast('${tr.query}')">
        <div>
          <span class="sacred-kicker accent">${escapeHtml(tr.badge)}</span>
          <h3 class="card-h3">${escapeHtml(tr.title)}</h3>
          <p class="card-lead">${escapeHtml(tr.subtitle)}</p>
        </div>
        <span class="sacred-kicker accent">Abrir vídeos no Cast →</span>
      </button>`).join('');
  }
}

function openTrilhaInCast(q) {
  switchView('cast');
  const inp = document.getElementById('castSearchInput');
  if (inp) inp.value = q;
  renderCast();
}

function openPlanModal(kind, id) {
  const list = kind === 'biblia' ? BIBLE_PLANS : GUIDED_PLANS;
  const plan = list.find(p => p.id === id);
  if (!plan) return;
  document.getElementById('dlgPlanKicker').textContent = plan.badge;
  renderPlanModalBody(plan);
  openDialogById('dlgPlanDetail');
}

function renderPlanModalBody(plan) {
  const checked = state.progress.planCheckins?.[plan.id] || [];
  const pct = Math.round((checked.length / plan.items.length) * 100);
  const body = document.getElementById('dlgPlanBody');
  body.innerHTML = `
    <h1 id="dlgPlanTitle" class="dialog-h1">${escapeHtml(plan.title)}</h1>
    <p class="reading-p">${escapeHtml(plan.subtitle)}</p>
    <div class="progress-shell" style="margin:0 0 18px;"><div class="progress-fill" style="width:${pct}%"></div></div>
    <div class="stack-list">
      ${plan.items.map(item => {
        const isDone = checked.includes(item.day);
        return `
          <button type="button" class="pillar-row ${isDone ? 'done' : ''}" onclick="togglePlanStep('${plan.id}', ${item.day})">
            <span class="pillar-check">${isDone ? '✓' : item.day}</span>
            <span class="pillar-info">
              <strong>${escapeHtml(item.title)}</strong>
              <span style="white-space:normal;">${escapeHtml(item.focus)}</span>
            </span>
          </button>`;
      }).join('')}
    </div>
  `;
}

function togglePlanStep(planId, day) {
  const cur = state.progress.planCheckins?.[planId] || [];
  const next = cur.includes(day) ? cur.filter(d => d !== day) : [...cur, day].sort((a, b) => a - b);
  state.progress.planCheckins = { ...(state.progress.planCheckins || {}), [planId]: next };
  saveProgressToServer();
  markPillarDone('word');
  window.CartaSound?.chime('soft');
  const plan = [...BIBLE_PLANS, ...GUIDED_PLANS].find(p => p.id === planId);
  if (plan) renderPlanModalBody(plan);
  renderPalavra();
}

// ==========================================================================
// ALTAR: ORAÇÃO, JEJUM AO VIVO & CASAL
// ==========================================================================
function openAltarTab(tab) {
  if (state.view !== 'altar') switchView('altar');
  state.altarTab = tab;
  document.querySelectorAll('[data-segmented="altar"] .seg-btn').forEach(b => {
    const active = b.dataset.segVal === tab;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll('.altar-pane').forEach(p => {
    p.classList.toggle('active', p.id === `altar-${tab}`);
  });
  requestAnimationFrame(positionAllSlidingThumbs);
  if (tab === 'jejum') renderFasting();
  if (tab === 'casal') renderCouple();
}

function toggleDrawerBox(id) {
  const el = document.getElementById(id);
  if (el) el.hidden = !el.hidden;
  window.CartaSound?.chime('tap');
}

// Prayer Clock
function updatePrayerClockUi() {
  const m = String(Math.floor(state.prayerRemainingSec / 60)).padStart(2, '0');
  const s = String(state.prayerRemainingSec % 60).padStart(2, '0');
  document.getElementById('prayerDigits').textContent = `${m}:${s}`;
  const ratio = state.prayerRemainingSec / (state.prayerPresetMin * 60);
  document.getElementById('prayerPhaseLabel').textContent =
    ratio > 0.75 ? 'Silêncio & Adoração' : ratio > 0.48 ? 'Palavra · Lucas 4' : ratio > 0.2 ? 'Intercessão pelo Lar' : 'Ações de Graças';
  document.getElementById('prayerToggleLabel').textContent = state.prayerRunning ? '⏸ Pausar Oração' : '▶ Iniciar Oração ✨';
  document.getElementById('prayerBreathHint').textContent = state.prayerRunning
    ? 'Inspire a paz do Espírito · Entregue sua casa'
    : 'Feche a porta e ore ao Pai em secreto (Mateus 6:6)';
}

function selectPrayerPreset(mins) {
  clearInterval(state.prayerInterval);
  state.prayerRunning = false;
  state.prayerPresetMin = mins;
  state.prayerRemainingSec = mins * 60;
  document.querySelectorAll('[data-pmin]').forEach(b => {
    b.classList.toggle('active', Number(b.dataset.pmin) === mins);
  });
  updatePrayerClockUi();
  window.CartaSound?.chime('tap');
}

function togglePrayerTimer() {
  if (state.prayerRunning) {
    clearInterval(state.prayerInterval);
    state.prayerRunning = false;
  } else {
    markPillarDone('prayer');
    state.prayerRunning = true;
    window.CartaSound?.chime('celestial');
    state.prayerInterval = setInterval(() => {
      if (state.prayerRemainingSec <= 1) {
        clearInterval(state.prayerInterval);
        state.prayerRunning = false;
        state.prayerRemainingSec = 0;
        showToast('✨ Momento de oração concluído! Paz no seu lar ♥');
      } else {
        state.prayerRemainingSec -= 1;
      }
      updatePrayerClockUi();
    }, 1000);
  }
  updatePrayerClockUi();
}

function resetPrayerTimer() {
  selectPrayerPreset(state.prayerPresetMin);
}

// Prayers Mural
function renderPrayers() {
  const wrap = document.getElementById('prayersList');
  if (!state.prayers.length) {
    wrap.innerHTML = `<p class="card-lead">Seja o primeiro a compartilhar um pedido de oração.</p>`;
    return;
  }
  wrap.innerHTML = state.prayers.map(p => `
    <div class="list-item-card">
      <div class="card-head-row" style="align-items:center;">
        <h4>${escapeHtml(p.author)}</h4>
        <span class="sacred-footnote" style="margin:0;">${escapeHtml(p.createdAtLabel || '')}</span>
      </div>
      ${p.prayedByHosts ? `<span class="hosts-tag">♥ Rai &amp; Lu oraram por você</span>` : ''}
      <p>${escapeHtml(p.text)}</p>
      <button type="button" class="mini-pill-btn" onclick="prayForRequest('${escapeHtml(p.id)}')">
        🙏 ${p.prayed ? 'Orei por você' : 'Orar agora'} · ${p.count || 0}
      </button>
    </div>
  `).join('');
}

async function submitPrayer() {
  const text = document.getElementById('prayerInput').value.trim();
  const isAnonymous = document.getElementById('prayerAnonCheck').checked;
  if (text.length < 4) return showToast('Escreva seu pedido de oração.');
  try {
    const res = await apiReq('/api/prayers', {
      method: 'POST',
      body: JSON.stringify({ text, isAnonymous, author: state.user?.name || 'Irmão(ã)' }),
    });
    if (res.prayer) state.prayers.unshift(res.prayer);
    document.getElementById('prayerInput').value = '';
    document.getElementById('prayerComposerBox').hidden = true;
    markPillarDone('prayer');
    renderPrayers();
    window.CartaSound?.chime('celestial');
    showToast('🙏 Pedido enviado ao Mural!');
  } catch {
    showToast('Erro ao enviar pedido agora.');
  }
}

async function prayForRequest(id) {
  const item = state.prayers.find(p => p.id === id);
  if (item) {
    item.prayed = !item.prayed;
    item.count = Math.max(0, (item.count || 0) + (item.prayed ? 1 : -1));
    renderPrayers();
  }
  markPillarDone('prayer');
  window.CartaSound?.chime('soft');
  apiReq(`/api/prayers/${encodeURIComponent(id)}/pray`, {
    method: 'POST',
    body: JSON.stringify({ clientId: state.user?.id || state.clientId }),
  }).catch(() => {});
}

// Fasting Live Stage
function formatHms(ms) {
  const sec = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function renderFasting() {
  const card = document.getElementById('fastingStageCard');
  if (state.activeFast) {
    const elapsed = Date.now() - state.activeFast.startedAt;
    const pct = Math.min(100, Math.round((elapsed / (state.activeFast.targetHours * 3600000)) * 100));
    card.innerHTML = `
      <img src="assets/pillar-jejum.jpg" alt="" class="sanctuary-bg-art" aria-hidden="true" />
      <div class="sanctuary-bg-scrim" aria-hidden="true"></div>
      <div class="sanctuary-fg">
        <span class="sacred-kicker accent">✦ JEJUM EM ANDAMENTO · ${escapeHtml(state.activeFast.typeLabel)}</span>
        <div class="celestial-ring-stage">
          <div class="ring-wave wave-1" aria-hidden="true"></div>
          <div class="ring-wave wave-2" aria-hidden="true"></div>
          <div class="ring-core">
            <span class="ring-digits sm" id="liveFastDigits">${formatHms(elapsed)}</span>
            <span class="sacred-kicker accent" id="liveFastMeta">Meta ${state.activeFast.targetHours}h · ${pct}%</span>
          </div>
        </div>
        <blockquote class="timer-hint">“${escapeHtml(state.activeFast.purpose)}”</blockquote>
        <div class="progress-shell luminous" style="width:100%;margin:12px 0 18px;">
          <div class="progress-fill" id="liveFastFill" style="width:${pct}%"></div>
        </div>
        <div class="timer-cta-row">
          <button type="button" class="celestial-btn" onclick="finishFast()">
            <span class="btn-beam" aria-hidden="true"></span>
            <span class="btn-inner">✦ Entregar e Concluir</span>
          </button>
          <button type="button" class="icon-orb" onclick="cancelFast()" aria-label="Cancelar jejum">
            <i class="ph ph-x" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    `;
  } else {
    const preset = FASTING_PRESETS.find(f => f.id === state.selectedFastId) || FASTING_PRESETS[0];
    card.innerHTML = `
      <img src="assets/pillar-jejum.jpg" alt="" class="sanctuary-bg-art" aria-hidden="true" />
      <div class="sanctuary-bg-scrim" aria-hidden="true"></div>
      <div class="sanctuary-fg">
        <span class="sacred-kicker accent">✦ PILAR II · CONSAGRAÇÃO NO SECRETO</span>
        <h3 class="card-h2" style="margin:8px 0 4px;">Consagre seu propósito hoje</h3>
        <p class="card-lead" style="margin-top:0;">“Teu Pai, que vê em secreto, te recompensará.” — Mt 6:18</p>
        <div class="preset-pills">
          ${FASTING_PRESETS.map(p => `
            <button type="button" class="micro-pill ${p.id === preset.id ? 'active' : ''}" onclick="selectFastPreset('${p.id}')">${escapeHtml(p.label)}</button>
          `).join('')}
        </div>
        <div class="fast-detail-box">
          <span class="sacred-kicker accent">✦ ${escapeHtml(preset.ref)}</span>
          <p>${escapeHtml(preset.desc)}</p>
          <blockquote>${escapeHtml(preset.prayer)}</blockquote>
        </div>
        <input type="text" id="fastPurposeInput" placeholder="Seu propósito diante de Deus (ex.: direção, família...)" style="width:100%;padding:12px 14px;border-radius:14px;border:1px solid var(--border-subtle);background:var(--bg-surface-solid);margin-bottom:14px;font-size:13.5px;" />
        <button type="button" class="celestial-btn" onclick="startFast()">
          <span class="btn-beam" aria-hidden="true"></span>
          <span class="btn-inner">✦ Iniciar ${escapeHtml(preset.label)}</span>
        </button>
      </div>
    `;
  }

  const hist = document.getElementById('fastingHistoryList');
  const logs = state.progress.fastingLogs || [];
  hist.innerHTML = logs.length
    ? logs.map(f => `
        <div class="list-item-card">
          <h4>🕊️ ${escapeHtml(f.purpose)}</h4>
          <span class="sacred-footnote">${escapeHtml(f.period)} · ${escapeHtml(f.date)}</span>
        </div>`).join('')
    : `<p class="card-lead">Seus jejuns concluídos ficarão registrados aqui e na sua Minha Carta.</p>`;
}

function selectFastPreset(id) {
  state.selectedFastId = id;
  renderFasting();
  window.CartaSound?.chime('tap');
}

function startFast() {
  const preset = FASTING_PRESETS.find(f => f.id === state.selectedFastId) || FASTING_PRESETS[0];
  const purpose = document.getElementById('fastPurposeInput')?.value.trim() || 'Direção e paz para minha casa';
  state.activeFast = {
    id: `af-${Date.now()}`,
    typeLabel: preset.label,
    purpose,
    startedAt: Date.now(),
    targetHours: preset.hours,
  };
  saveJson(STORE_KEYS.activeFast, state.activeFast);
  markPillarDone('fast');
  renderFasting();
  window.CartaSound?.chime('celestial');
  showToast('🕊️ Jejum iniciado e consagrado no secreto!');
}

function finishFast() {
  if (!state.activeFast) return;
  const hrs = Math.max(1, Math.round((Date.now() - state.activeFast.startedAt) / 3600000));
  const entry = {
    id: `fast-${Date.now()}`,
    purpose: state.activeFast.purpose,
    period: `${state.activeFast.typeLabel} (${hrs}h)`,
    date: new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }),
  };
  state.progress.fastingLogs = [entry, ...(state.progress.fastingLogs || [])];
  saveProgressToServer();
  addNoteInternal('Oração', `Consagrei um jejum (${entry.period}): ${entry.purpose}`);
  state.activeFast = null;
  try { localStorage.removeItem(STORE_KEYS.activeFast); } catch {}
  renderPillars();
  renderFasting();
  window.CartaSound?.chime('celestial');
  showToast('✨ Jejum entregue e registrado na Minha Carta!');
}

function cancelFast() {
  state.activeFast = null;
  try { localStorage.removeItem(STORE_KEYS.activeFast); } catch {}
  renderPillars();
  renderFasting();
}

setInterval(() => {
  if (!state.activeFast) return;
  const digits = document.getElementById('liveFastDigits');
  const meta = document.getElementById('liveFastMeta');
  const fill = document.getElementById('liveFastFill');
  if (!digits) return;
  const elapsed = Date.now() - state.activeFast.startedAt;
  const pct = Math.min(100, Math.round((elapsed / (state.activeFast.targetHours * 3600000)) * 100));
  digits.textContent = formatHms(elapsed);
  if (meta) meta.textContent = `Meta ${state.activeFast.targetHours}h · ${pct}%`;
  if (fill) fill.style.width = `${pct}%`;
}, 1000);

// Couple
function renderCouple() {
  const code = state.couple?.code || 'CARTA-412';
  const pill = document.getElementById('coupleStatusPill');
  const names = state.couple?.memberNames ? Object.values(state.couple.memberNames) : [];
  pill.textContent = names.length >= 2
    ? `💑 Conectado (${names.join(' & ')}) · ${code}`
    : `🔗 Código do lar: ${code}`;

  document.getElementById('coupleGoalsList').innerHTML = state.coupleGoals.map(g => `
    <div class="list-item-card">
      <h4 style="${g.answered ? 'text-decoration:line-through;opacity:0.75;' : ''}">${g.answered ? '✨' : '🙏'} ${escapeHtml(g.text)}</h4>
      <button type="button" class="mini-pill-btn" onclick="toggleGoalAnswer('${escapeHtml(g.id)}')">
        ${g.answered ? '✓ Guardado em Betel' : 'Deus respondeu! ✨'}
      </button>
    </div>`).join('');

  document.getElementById('coupleLettersList').innerHTML = state.coupleLetters.map(l => `
    <div class="list-item-card">
      <h4 style="font-family:var(--font-script);font-size:26px;color:var(--gold);">${escapeHtml(l.title)}</h4>
      <p style="font-family:var(--font-editorial);font-style:italic;font-size:17.5px;color:var(--text-primary);">${escapeHtml(l.body)}</p>
      <span class="sacred-footnote">${escapeHtml(l.from)} · ${escapeHtml(l.date)}</span>
    </div>`).join('');
}

async function handleCreateCouple() {
  if (!state.jwt) return showToast('Entre com sua conta (topo direito) para gerar seu código sincronizado.');
  try {
    const res = await apiReq('/api/couple/create', { method: 'POST', body: '{}' });
    state.couple = res.couple;
    renderCouple();
    document.getElementById('couplePairMsg').textContent = `Código ${res.couple.code} pronto para compartilhar!`;
  } catch (e) {
    document.getElementById('couplePairMsg').textContent = e.message;
  }
}

async function handleJoinCouple() {
  const code = document.getElementById('joinCoupleInput').value.trim();
  if (!code) return;
  if (!state.jwt) return showToast('Entre com sua conta para parear com seu cônjuge.');
  try {
    const res = await apiReq('/api/couple/join', { method: 'POST', body: JSON.stringify({ code }) });
    state.couple = res.couple;
    if (res.couple.goals?.length) state.coupleGoals = res.couple.goals;
    if (res.couple.letters?.length) state.coupleLetters = res.couple.letters;
    renderCouple();
    document.getElementById('couplePairMsg').textContent = '✨ Casal conectado com sucesso!';
  } catch (e) {
    document.getElementById('couplePairMsg').textContent = e.message;
  }
}

async function submitCoupleGoal() {
  const text = document.getElementById('goalInput').value.trim();
  if (!text) return;
  const g = { id: `g-${Date.now()}`, text, answered: false };
  state.coupleGoals.unshift(g);
  document.getElementById('goalInput').value = '';
  document.getElementById('goalComposerBox').hidden = true;
  renderCouple();
  if (state.jwt) {
    apiReq('/api/couple/goals', { method: 'POST', body: JSON.stringify({ text }) }).catch(() => {});
  }
  showToast('🎯 Alvo de oração adicionado!');
}

function toggleGoalAnswer(id) {
  const target = state.coupleGoals.find(g => g.id === id);
  if (!target) return;
  target.answered = !target.answered;
  if (target.answered) {
    addNoteInternal('Memória de Betel', `✨ Deus respondeu nossa oração: “${target.text}”. Louvado seja o Senhor!`);
    window.CartaSound?.chime('celestial');
    showToast('✨ Resposta salva em Memórias de Betel!');
  }
  renderCouple();
  if (state.jwt) {
    apiReq(`/api/couple/goals/${encodeURIComponent(id)}/answer`, { method: 'PATCH', body: '{}' }).catch(() => {});
  }
}

function submitCoupleLetter() {
  const title = document.getElementById('letterTitleInput').value.trim() || 'Carta Aberta de Hoje ♥';
  const body = document.getElementById('letterBodyInput').value.trim();
  if (!body) return;
  state.coupleLetters.unshift({ id: `cl-${Date.now()}`, title, body, from: state.user?.name || 'Você', date: 'Agora' });
  document.getElementById('letterTitleInput').value = '';
  document.getElementById('letterBodyInput').value = '';
  document.getElementById('letterComposerBox').hidden = true;
  renderCouple();
  if (state.jwt) {
    apiReq('/api/couple/letters', { method: 'POST', body: JSON.stringify({ title, body }) }).catch(() => {});
  }
  window.CartaSound?.chime('celestial');
  showToast('✉️ Carta enviada com amor!');
}

// ==========================================================================
// CAST (100% YOUTUBE + GUIA DE ESTUDO + FAVORITOS)
// ==========================================================================
function setCastTab(tab) {
  state.castTab = tab;
  document.querySelectorAll('[data-segmented="cast"] .seg-btn').forEach(b => {
    const active = b.dataset.segVal === tab;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', String(active));
  });
  positionAllSlidingThumbs();
  renderCast();
  window.CartaSound?.chime('tap');
}

function renderCast() {
  const grid = document.getElementById('castGrid');
  const q = (document.getElementById('castSearchInput')?.value || '').trim().toLowerCase();
  let list = [...state.videos];
  if (state.castTab === 'saved') {
    list = list.filter(v => (state.progress.favoriteEpisodeIds || []).includes(v.id));
  }
  if (q) {
    list = list.filter(v =>
      `${v.title} ${v.seriesLabel || ''} ${v.scripture || ''} ${v.track || ''}`.toLowerCase().includes(q)
    );
  }
  if (state.castTab === 'series') {
    list.sort((a, b) => String(a.seriesLabel || '').localeCompare(String(b.seriesLabel || '')));
  }

  if (!list.length) {
    grid.innerHTML = `<p class="card-lead">${state.castTab === 'saved' ? 'Toque na estrelinha de qualquer vídeo para salvar seus favoritos.' : 'Nenhum vídeo encontrado para esta busca.'}</p>`;
    return;
  }

  grid.innerHTML = list.map((ep, idx) => {
    const watched = (state.progress.watchedEpisodeIds || []).includes(ep.id);
    const fav = (state.progress.favoriteEpisodeIds || []).includes(ep.id);
    return `
      <article class="cast-card reveal-item" style="--stagger:${Math.min(idx, 6)}">
        <button type="button" class="cast-thumb-btn" onclick="openVideoPlayer('${escapeHtml(ep.id)}')">
          <div class="yt-thumb-stage">
            <img src="${escapeHtml(ep.thumbnailUrl)}" alt="${escapeHtml(ep.title)}" loading="lazy" />
            <span class="yt-play-orb" aria-hidden="true"><i class="ph-duotone ph-play"></i></span>
            ${watched ? '<span class="watched-dot">✓ Visto</span>' : ''}
          </div>
        </button>
        <div class="cast-card-foot">
          <div>
            <h4>${escapeHtml(ep.title)}</h4>
            <small>${escapeHtml(ep.publishedLabel || '')} · ${escapeHtml(ep.seriesLabel || 'YouTube')}</small>
          </div>
          <button type="button" class="icon-orb sm" onclick="toggleFavEpisode('${escapeHtml(ep.id)}')" aria-label="Favoritar vídeo">
            <i class="${fav ? 'ph-duotone ph-star' : 'ph ph-star'}" style="${fav ? 'color:var(--gold);' : ''}"></i>
          </button>
        </div>
      </article>`;
  }).join('');
}

function toggleFavEpisode(id) {
  const list = state.progress.favoriteEpisodeIds || [];
  state.progress.favoriteEpisodeIds = list.includes(id) ? list.filter(x => x !== id) : [...list, id];
  saveProgressToServer();
  renderCast();
  window.CartaSound?.chime('soft');
}

function toggleWatchedEpisode(id) {
  const list = state.progress.watchedEpisodeIds || [];
  state.progress.watchedEpisodeIds = list.includes(id) ? list.filter(x => x !== id) : [...list, id];
  saveProgressToServer();
  renderCast();
  window.CartaSound?.chime('soft');
  openVideoPlayer(id, false);
}

function openVideoPlayer(id, openModal = true) {
  const ep = state.videos.find(v => v.id === id);
  if (!ep) return;
  const watched = (state.progress.watchedEpisodeIds || []).includes(ep.id);
  const fav = (state.progress.favoriteEpisodeIds || []).includes(ep.id);
  const verseText = ep.verses?.[0]?.text || '“O cordão de três dobras não se rebenta com facilidade.”';
  const verseRef = ep.verses?.[0]?.ref || 'Eclesiastes 4:12 · ARA';

  document.getElementById('dlgPlayerBody').innerHTML = `
    <div class="yt-embed-wrap">
      <iframe src="https://www.youtube.com/embed/${encodeURIComponent(ep.youtubeId)}?rel=0" title="${escapeHtml(ep.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
    </div>
    <span class="sacred-kicker accent">${escapeHtml(ep.seriesLabel || 'CARTA ABERTA CAST')}</span>
    <h1 id="dlgPlayerTitle" class="dialog-h1" style="margin-top:4px;">${escapeHtml(ep.title)}</h1>
    <div class="preset-pills" style="justify-content:flex-start;margin:12px 0 18px;">
      <button type="button" class="micro-pill ${watched ? 'active' : ''}" onclick="toggleWatchedEpisode(${jsArg(ep.id)})">${watched ? '✓ Assistido' : '○ Marcar visto'}</button>
      <button type="button" class="micro-pill ${fav ? 'active' : ''}" onclick="toggleFavEpisode(${jsArg(ep.id)}); openVideoPlayer(${jsArg(ep.id)}, false)">${fav ? '⭐ Salvo' : '☆ Salvar'}</button>
      <button type="button" class="micro-pill" onclick="openVerseCard(${jsArg(verseText)}, ${jsArg(verseRef)})">🖼️ Cartão</button>
      <a class="micro-pill" style="text-decoration:none;" href="${escapeHtml(ep.youtubeUrl)}" target="_blank" rel="noopener">YouTube ↗</a>
    </div>
    <div class="list-item-card" style="margin-bottom:12px;">
      <span class="sacred-kicker accent">✦ GUIA DE ESTUDO · 3 PONTOS</span>
      <p style="margin-top:8px;">1. A Palavra de Deus realinha nossa casa da aparência para o relacionamento real com Cristo.</p>
      <p>2. Oração no secreto, jejum e escuta mútua protegem o lar contra o cansaço e a religiosidade.</p>
      <p>3. Aplique hoje: converse à mesa sem celular e entregue 1 pedido específico a Deus.</p>
    </div>
    <div class="list-item-card">
      <span class="sacred-kicker accent">✦ VERSÍCULO EM DESTAQUE</span>
      <p class="highlight-verse marked" style="margin:8px 0 4px;" onclick="highlightVerse(${jsArg(verseRef)}, ${jsArg(verseText)})">${escapeHtml(verseText)}</p>
      <span class="sacred-footnote">${escapeHtml(verseRef)} · Toque para guardar nos Grifos 💛</span>
    </div>
  `;
  if (openModal) openDialogById('dlgPlayer');
}

function closePlayerDialog() {
  const dlg = document.getElementById('dlgPlayer');
  closeTopLayer(dlg).then(() => {
    const body = document.getElementById('dlgPlayerBody');
    if (body) body.innerHTML = '';
  });
}

// ==========================================================================
// DEVOTIONAL, HIGHLIGHTER, JOURNAL & PNG VERSE CARD
// ==========================================================================
function openDevotionalDialog() {
  const dev = DEVOTIONALS[state.persona] || DEVOTIONALS.casal;
  const marked = (state.progress.highlightedVerses || []).some(v => v.ref === dev.ref);
  document.getElementById('dlgDevBody').innerHTML = `
    <span class="sacred-kicker accent">${escapeHtml(dev.kicker)}</span>
    <h1 id="dlgDevTitle" class="dialog-h1" style="margin-top:6px;">${escapeHtml(dev.title)}</h1>
    <p class="highlight-verse ${marked ? 'marked' : ''}" id="devVerseMark" onclick="toggleDevVerseMark()">${escapeHtml(dev.verse)}</p>
    <div class="card-head-row" style="align-items:center;margin-bottom:18px;">
      <span class="sacred-kicker accent">${escapeHtml(dev.ref)}</span>
      <div style="display:flex;gap:8px;">
        <button type="button" class="mini-pill-btn" onclick="toggleDevVerseMark()">💛 Grifar</button>
        <button type="button" class="mini-pill-btn" onclick="openVerseCardFromHero()">🖼️ Cartão</button>
      </div>
    </div>
    <div class="list-item-card" style="margin-bottom:16px;">
      <span class="sacred-kicker">✦ ORAÇÃO DE ABERTURA</span>
      <p style="margin-top:6px;font-style:italic;">${escapeHtml(dev.prayer)}</p>
    </div>
    ${dev.paragraphs.map(p => `<p class="reading-p">${escapeHtml(p)}</p>`).join('')}
    <div class="list-item-card" style="margin:18px 0;">
      <span class="sacred-kicker accent">✦ PERGUNTA DA MESA</span>
      <p style="font-family:var(--font-editorial);font-style:italic;font-size:19.5px;color:var(--text-primary);margin-top:6px;">${escapeHtml(dev.question)}</p>
    </div>
    <button type="button" class="celestial-btn" style="width:100%;" onclick="completeDevotionalToday()">
      <span class="btn-beam" aria-hidden="true"></span>
      <span class="btn-inner">✦ Concluir leitura e iluminar Pilar I</span>
    </button>
  `;
  openDialogById('dlgDevotional');
}

function toggleDevVerseMark() {
  const dev = DEVOTIONALS[state.persona] || DEVOTIONALS.casal;
  highlightVerse(dev.ref, dev.verse);
  const el = document.getElementById('devVerseMark');
  if (el) el.classList.toggle('marked');
}

function highlightVerse(ref, text) {
  const list = state.progress.highlightedVerses || [];
  const exists = list.some(v => v.ref === ref);
  if (exists) {
    state.progress.highlightedVerses = list.filter(v => v.ref !== ref);
    showToast('Grifo removido.');
  } else {
    state.progress.highlightedVerses = [{ id: `hv-${Date.now()}`, ref, text }, ...list];
    addNoteInternal('Reflexão', `💛 ${text} (${ref})`);
    showToast('💛 Versículo grifado e salvo em Minha Carta!');
  }
  saveProgressToServer();
  renderJournal();
  window.CartaSound?.chime('soft');
}

function completeDevotionalToday() {
  markPillarDone('word');
  if (state.jwt) apiReq('/api/couple/devotional-done', { method: 'POST', body: '{}' }).catch(() => {});
  closeTopLayer(document.getElementById('dlgDevotional'));
  window.CartaSound?.chime('celestial');
  showToast('📖 Pilar da Palavra concluído hoje! Que esta Palavra frutifique ♥');
}

function finishSosPrayer() {
  markPillarDone('prayer');
  closeTopLayer(document.getElementById('dlgSos'));
  window.CartaSound?.chime('celestial');
  showToast('🕊️ Que a paz de Cristo guarde seu coração agora ♥');
}

// Verse Card PNG Generator
function openVerseCardFromHero() {
  const dev = DEVOTIONALS[state.persona] || DEVOTIONALS.casal;
  openVerseCard(dev.verse, dev.ref);
}

function openVerseCard(quote, ref) {
  state.cardPayload = { quote, ref };
  document.getElementById('cardPreviewQuote').textContent = quote;
  document.getElementById('cardPreviewRef').textContent = ref;
  openDialogById('dlgVerseCard');
}

function setCardStyle(style) {
  state.cardStyle = style;
  document.querySelectorAll('[data-cstyle]').forEach(b => b.classList.toggle('active', b.dataset.cstyle === style));
  const box = document.getElementById('verseCardPreview');
  box.className = `verse-card-preview style-${style}`;
  window.CartaSound?.chime('tap');
}

function downloadVerseCardPng(format) {
  const w = 1080;
  const h = format === 'stories' ? 1920 : 1080;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  const palettes = {
    celestial: { stops: ['#FFFFFF', '#FFFAF0', '#ECF4FF'], halo: 'rgba(232, 194, 114, 0.24)', text: '#1F1A14', gold: '#A6792D', muted: '#695E4F' },
    vigilia: { stops: ['#080C15', '#151F33', '#292014'], halo: 'rgba(233, 196, 124, 0.20)', text: '#F9F6EF', gold: '#E9C47C', muted: '#B5AE9F' },
    altar: { stops: ['#231510', '#3B2316', '#5A3A1E'], halo: 'rgba(247, 222, 164, 0.22)', text: '#FFF8EF', gold: '#F2D69A', muted: '#DFD2C3' },
  };
  const pal = palettes[state.cardStyle] || palettes.celestial;
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, pal.stops[0]);
  g.addColorStop(0.55, pal.stops[1]);
  g.addColorStop(1, pal.stops[2]);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // Celestial Halo Glow
  const rad = ctx.createRadialGradient(w / 2, h * 0.44, 40, w / 2, h * 0.44, w * 0.62);
  rad.addColorStop(0, pal.halo);
  rad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, w, h);

  // Double Illuminated Sanctuary Frame + Corner Accents
  ctx.strokeStyle = pal.gold;
  ctx.globalAlpha = 0.44;
  ctx.lineWidth = 3;
  ctx.strokeRect(52, 52, w - 104, h - 104);
  ctx.globalAlpha = 0.22;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(72, 72, w - 144, h - 144);
  ctx.globalAlpha = 1;

  ctx.textAlign = 'center';
  ctx.fillStyle = pal.gold;
  ctx.font = '700 32px "Cinzel", Georgia, serif';
  ctx.fillText('✦   C A R T A   A B E R T A   ✦', w / 2, format === 'stories' ? 248 : 156);

  const fs = format === 'stories' ? 58 : 48;
  ctx.font = `italic 600 ${fs}px "Playfair Display", Georgia, serif`;
  ctx.fillStyle = pal.text;
  const words = state.cardPayload.quote.split(/\s+/);
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > w - 230 && line) {
      lines.push(line);
      line = word;
    } else line = test;
  }
  if (line) lines.push(line);

  let y = h * 0.47 - (lines.length * fs * 1.42) / 2;
  lines.forEach(l => { ctx.fillText(l, w / 2, y); y += fs * 1.42; });

  ctx.font = '700 30px "Cinzel", Georgia, serif';
  ctx.fillStyle = pal.gold;
  ctx.fillText(state.cardPayload.ref.toUpperCase(), w / 2, y + 54);

  ctx.font = '400 72px "Great Vibes", Georgia, serif';
  ctx.fillText('Deus nosso centro', w / 2, h - (format === 'stories' ? 210 : 148));
  ctx.font = '500 26px "Outfit", sans-serif';
  ctx.fillStyle = pal.muted;
  ctx.fillText('@cartaabertacast_  ·  YouTube @cartabertacast', w / 2, h - (format === 'stories' ? 136 : 92));

  const a = document.createElement('a');
  a.href = c.toDataURL('image/png');
  a.download = `carta-aberta-${format}.png`;
  a.click();
  window.CartaSound?.chime('celestial');
  showToast('🖼️ Cartão PNG baixado! Pronto para Status e Stories ✨');
}

// Journal
function setJournalType(type) {
  state.journalType = type;
  document.querySelectorAll('[data-jtype]').forEach(b => b.classList.toggle('active', b.dataset.jtype === type));
}

function setCartaFilter(f) {
  state.cartaFilter = f;
  document.querySelectorAll('[data-segmented="carta"] .seg-btn').forEach(b => {
    const active = b.dataset.segVal === f;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', String(active));
  });
  positionAllSlidingThumbs();
  renderJournal();
  window.CartaSound?.chime('tap');
}

function addNoteInternal(type, text) {
  state.notes.unshift({ id: `n-${Date.now()}`, type, date: 'Agora', text });
  saveJson(STORE_KEYS.notes, state.notes);
  renderJournal();
}

function submitJournalNote() {
  const txt = document.getElementById('journalInput').value.trim();
  if (!txt) return;
  addNoteInternal(state.journalType, txt);
  document.getElementById('journalInput').value = '';
  document.getElementById('journalComposerBox').hidden = true;
  window.CartaSound?.chime('soft');
  showToast('✒️ Salvo na sua Minha Carta!');
}

function renderJournal() {
  const wrap = document.getElementById('journalList');
  if (state.cartaFilter === 'grifos') {
    const hv = state.progress.highlightedVerses || [];
    wrap.innerHTML = hv.length
      ? hv.map(v => `
          <article class="surface-card">
            <p class="highlight-verse marked">${escapeHtml(v.text)}</p>
            <div class="card-head-row" style="align-items:center;margin-top:10px;">
              <span class="sacred-kicker accent">${escapeHtml(v.ref)}</span>
              <button type="button" class="mini-pill-btn" onclick="openVerseCard(${jsArg(v.text)}, ${jsArg(v.ref)})">🖼️ Cartão</button>
            </div>
          </article>`).join('')
      : `<p class="card-lead">Toque em qualquer versículo na Palavra de Hoje ou no Cast para grifar em amarelo 💛</p>`;
    return;
  }

  const list = state.cartaFilter === 'betel'
    ? state.notes.filter(n => n.type === 'Memória de Betel')
    : state.notes;

  wrap.innerHTML = list.map(n => `
    <article class="surface-card">
      <div class="card-head-row" style="margin-bottom:8px;">
        <span class="sacred-kicker accent">${n.type === 'Memória de Betel' ? '✦ ' : ''}${escapeHtml(n.type)}</span>
        <span class="sacred-footnote" style="margin:0;">${escapeHtml(n.date)}</span>
      </div>
      <p class="reading-p" style="margin:0;color:var(--text-primary);">${escapeHtml(n.text)}</p>
    </article>`).join('');
}

// ==========================================================================
// COMMUNITY MODAL (TESTEMUNHOS & CAIXINHA RAI & LU) & NOTIFICATIONS
// ==========================================================================
function openCommunityDialog(tab) {
  renderCommunityModal(tab);
  openDialogById('dlgCommunity');
}

function renderCommunityModal(tab) {
  document.getElementById('commTabTest').classList.toggle('active', tab === 'testimonies');
  document.getElementById('commTabQuest').classList.toggle('active', tab === 'questions');
  const body = document.getElementById('dlgCommBody');

  if (tab === 'testimonies') {
    body.innerHTML = `
      <div class="inline-composer">
        <textarea id="testimonyInput" rows="3" placeholder="Conte uma vitória, cura ou resposta de oração..."></textarea>
        <div class="composer-foot">
          <label class="check-inline"><input type="checkbox" id="testimonyAnon" /> Anônimo</label>
          <button type="button" class="celestial-btn compact" onclick="submitTestimony()">
            <span class="btn-beam" aria-hidden="true"></span>
            <span class="btn-inner">Publicar ✨</span>
          </button>
        </div>
      </div>
      <div class="stack-list">
        ${(state.testimonies || []).map(t => `
          <div class="list-item-card">
            <div class="card-head-row">
              <h4>${escapeHtml(t.author)}</h4>
              <span class="sacred-footnote" style="margin:0;">${escapeHtml(t.createdAtLabel || '')}</span>
            </div>
            ${t.featuredByHosts ? '<span class="hosts-tag">♥ Destaque do Rai &amp; da Lu</span>' : ''}
            <p>${escapeHtml(t.text)}</p>
            <button type="button" class="mini-pill-btn" onclick="amenTestimony('${escapeHtml(t.id)}')">🙏 Amém! · ${t.amens || 0}</button>
          </div>`).join('')}
      </div>`;
  } else {
    body.innerHTML = `
      <div class="inline-composer">
        <select id="questionCategory">
          <option value="casal">💑 Para Casais (Rai &amp; Lu)</option>
          <option value="eles">👨 Para Homens (Rai)</option>
          <option value="elas">👩 Para Mulheres (Lu)</option>
        </select>
        <textarea id="questionInput" rows="3" placeholder="Qual pergunta ou tema você quer ver no Carta Aberta Cast?"></textarea>
        <div class="composer-foot">
          <label class="check-inline"><input type="checkbox" id="questionAnon" /> Anônimo</label>
          <button type="button" class="celestial-btn compact" onclick="submitQuestion()">
            <span class="btn-beam" aria-hidden="true"></span>
            <span class="btn-inner">Enviar 💬</span>
          </button>
        </div>
      </div>
      <div class="stack-list">
        ${(state.questions || []).map(q => `
          <div class="list-item-card">
            <div class="card-head-row">
              <span class="sacred-kicker accent">${q.category === 'eles' ? '👨 Eles' : q.category === 'elas' ? '👩 Elas' : '💑 Casal'}</span>
              <span class="sacred-footnote" style="margin:0;">${q.status === 'selected' ? '🎙️ Escolhida' : q.status === 'answered' ? '✓ Respondida' : 'Recebida'}</span>
            </div>
            <p style="color:var(--text-primary);margin-top:6px;">${escapeHtml(q.text)}</p>
            <span class="sacred-footnote">Por ${escapeHtml(q.author)}</span>
          </div>`).join('')}
      </div>`;
  }
}

async function submitTestimony() {
  const text = document.getElementById('testimonyInput').value.trim();
  const isAnonymous = document.getElementById('testimonyAnon').checked;
  if (text.length < 6) return showToast('Conte um pouco mais do que Deus fez.');
  const res = await apiReq('/api/testimonies', {
    method: 'POST',
    body: JSON.stringify({ text, isAnonymous, author: state.user?.name || 'Irmão(ã)' }),
  }).catch(() => null);
  if (res?.testimony) state.testimonies.unshift(res.testimony);
  renderCommunityModal('testimonies');
  window.CartaSound?.chime('celestial');
  showToast('✨ Glória a Deus! Testemunho publicado.');
}

function amenTestimony(id) {
  const t = state.testimonies.find(x => x.id === id);
  if (t) { t.amens = (t.amens || 0) + 1; renderCommunityModal('testimonies'); }
  window.CartaSound?.chime('soft');
  apiReq(`/api/testimonies/${encodeURIComponent(id)}/amen`, {
    method: 'POST',
    body: JSON.stringify({ clientId: state.user?.id || state.clientId }),
  }).catch(() => {});
}

async function submitQuestion() {
  const category = document.getElementById('questionCategory').value;
  const text = document.getElementById('questionInput').value.trim();
  const isAnonymous = document.getElementById('questionAnon').checked;
  if (text.length < 6) return showToast('Escreva sua pergunta ou tema.');
  const res = await apiReq('/api/questions', {
    method: 'POST',
    body: JSON.stringify({ category, text, isAnonymous, author: state.user?.name || 'Irmão(ã)' }),
  }).catch(() => null);
  if (res?.question) state.questions.unshift(res.question);
  renderCommunityModal('questions');
  window.CartaSound?.chime('soft');
  showToast('💬 Pergunta enviada ao painel do Rai & Lu!');
}

function renderNotifications() {
  const dot = document.getElementById('notifDot');
  if (dot) dot.hidden = state.notifications.length === 0;
  document.getElementById('notificationsList').innerHTML = state.notifications.length
    ? state.notifications.map(n => `
        <div class="list-item-card">
          <h4>${escapeHtml(n.title)}</h4>
          <p>${escapeHtml(n.body)}</p>
          <span class="sacred-footnote">${escapeHtml(n.createdAtLabel || 'Recente')}</span>
        </div>`).join('')
    : `<p class="card-lead">Nenhuma notificação no momento.</p>`;
}

// ==========================================================================
// ACCOUNT, PROFILE & THREE-STATE THEME PREFERENCE DIALOG
// ==========================================================================
function openAccountDialog() {
  renderAccountModal();
  openDialogById('dlgAccount');
}

function renderAccountModal() {
  const body = document.getElementById('dlgAccountBody');
  const stored = getStoredScheme();
  const sysLabel = getSystemScheme() === 'dark' ? 'Escuro' : 'Claro';
  const schemeControlHtml = `
    <div class="list-item-card" style="margin-top:16px;">
      <span class="sacred-kicker accent">✦ APARÊNCIA (3 MODOS)</span>
      <div class="preset-pills" style="justify-content:flex-start;margin:10px 0 0;">
        <button type="button" class="micro-pill ${!stored ? 'active' : ''}" onclick="setExplicitScheme('system')">Sistema (${sysLabel})</button>
        <button type="button" class="micro-pill ${stored === 'light' ? 'active' : ''}" onclick="setExplicitScheme('light')">☀️ Branco Celestial</button>
        <button type="button" class="micro-pill ${stored === 'dark' ? 'active' : ''}" onclick="setExplicitScheme('dark')">🌙 Quarta Vigília</button>
      </div>
    </div>
  `;

  if (!state.user) {
    body.innerHTML = `
      <h1 id="dlgAccTitle" class="dialog-h1">Entrar na Família Carta Aberta</h1>
      <p class="reading-p">Salve seus 3 pilares, perfil com WhatsApp, favoritos do Cast e conexão de casal na nuvem.</p>
      <a class="celestial-btn" style="width:100%;text-decoration:none;margin-bottom:14px;" href="${API_BASE}/api/auth/oauth/google?returnTo=/v2/">
        <span class="btn-beam" aria-hidden="true"></span>
        <span class="btn-inner"><i class="ph-duotone ph-google-logo"></i> Continuar com Google ✨</span>
      </a>
      <div class="form-field"><label>E-mail</label><input type="email" id="v2LoginEmail" placeholder="seu@email.com" /></div>
      <div class="form-field"><label>Senha</label><input type="password" id="v2LoginPass" placeholder="Sua senha" /></div>
      <button type="button" class="mini-pill-btn full" onclick="handleEmailLogin()">Entrar com E-mail</button>
      ${schemeControlHtml}
    `;
    return;
  }

  const u = state.user;
  body.innerHTML = `
    <h1 id="dlgAccTitle" class="dialog-h1">Meu Perfil</h1>
    <p class="sacred-footnote" style="margin:0 0 16px;">${escapeHtml(u.email)}</p>
    <div class="form-field"><label>Nome</label><input type="text" id="profName" value="${escapeHtml(u.name)}" /></div>
    <div class="form-field">
      <label>Sexo (ajusta trilha Eles / Elas)</label>
      <select id="profGender">
        <option value="">Selecionar</option>
        <option value="masculino" ${u.gender === 'masculino' ? 'selected' : ''}>👨 Masculino</option>
        <option value="feminino" ${u.gender === 'feminino' ? 'selected' : ''}>👩 Feminino</option>
      </select>
    </div>
    <div class="form-field">
      <label>Estado Civil</label>
      <select id="profMarital">
        <option value="">Selecionar</option>
        <option value="solteiro" ${u.maritalStatus === 'solteiro' ? 'selected' : ''}>Solteiro(a)</option>
        <option value="noivo" ${u.maritalStatus === 'noivo' ? 'selected' : ''}>Noivo(a)</option>
        <option value="casado" ${u.maritalStatus === 'casado' ? 'selected' : ''}>💑 Casado(a)</option>
      </select>
    </div>
    <div class="form-field"><label>WhatsApp</label><input type="text" id="profWhatsapp" value="${escapeHtml(u.whatsapp || '')}" placeholder="(11) 99999-9999" /></div>
    <div class="form-field"><label>Cidade</label><input type="text" id="profCity" value="${escapeHtml(u.city || '')}" placeholder="Sua cidade" /></div>
    <label class="check-inline" style="margin-bottom:14px;">
      <input type="checkbox" id="profWaOptIn" ${u.whatsappOptIn !== false ? 'checked' : ''} /> Aceito receber avisos no WhatsApp
    </label>
    <button type="button" class="celestial-btn" style="width:100%;" onclick="saveProfileV2()">
      <span class="btn-beam" aria-hidden="true"></span>
      <span class="btn-inner">Salvar Perfil ✨</span>
    </button>
    ${schemeControlHtml}
    <button type="button" class="text-link-btn" style="margin-top:16px;color:var(--live-red);" onclick="logoutV2()">Sair da conta</button>
  `;
}

async function handleEmailLogin() {
  const email = document.getElementById('v2LoginEmail').value.trim();
  const password = document.getElementById('v2LoginPass').value;
  if (!email || !password) return showToast('Preencha e-mail e senha.');
  try {
    const res = await apiReq('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
    state.jwt = res.token;
    state.user = res.user;
    try { localStorage.setItem(STORE_KEYS.jwt, res.token); } catch {}
    updateHeaderUser();
    closeTopLayer(document.getElementById('dlgAccount'));
    syncAllFromApi();
    showToast(`Paz, ${res.user.name}! ✨`);
  } catch (e) {
    showToast(e.message);
  }
}

async function saveProfileV2() {
  try {
    const res = await apiReq('/api/auth/profile', {
      method: 'PUT',
      body: JSON.stringify({
        name: document.getElementById('profName').value.trim(),
        gender: document.getElementById('profGender').value,
        maritalStatus: document.getElementById('profMarital').value,
        whatsapp: document.getElementById('profWhatsapp').value.trim(),
        city: document.getElementById('profCity').value.trim(),
        whatsappOptIn: document.getElementById('profWaOptIn').checked,
      }),
    });
    state.user = res.user;
    updateHeaderUser();
    closeTopLayer(document.getElementById('dlgAccount'));
    window.CartaSound?.chime('celestial');
    showToast('Perfil salvo com sucesso! ✨');
  } catch (e) {
    showToast(e.message);
  }
}

function logoutV2() {
  state.jwt = '';
  state.user = null;
  try { localStorage.removeItem(STORE_KEYS.jwt); } catch {}
  updateHeaderUser();
  closeTopLayer(document.getElementById('dlgAccount'));
  showToast('Você saiu da conta.');
}

// ==========================================================================
// TOAST & BOOTSTRAP
// ==========================================================================
let toastHandle = null;
function showToast(msg) {
  const el = document.getElementById('v2Toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastHandle);
  toastHandle = setTimeout(() => el.classList.remove('show'), 2800);
}

document.addEventListener('DOMContentLoaded', () => {
  initDialogFallbacks();
  initSpotlightPointer();
  updateHeaderUser();
  renderHero();
  renderPillars();
  renderPalavra();
  renderFasting();
  renderCouple();
  renderJournal();
  updatePrayerClockUi();
  requestAnimationFrame(positionAllSlidingThumbs);
  window.addEventListener('resize', positionAllSlidingThumbs);
  syncAllFromApi();
});
