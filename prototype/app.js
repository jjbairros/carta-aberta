/* ==========================================================================
   CARTA ABERTA — INTERACTIVE PROTOTYPE LOGIC & REAL MINISTRY CONTENT
   ========================================================================== */

let currentPersona = 'casal'; // 'eles' | 'elas' | 'casal'
let currentTheme = 'light';   // 'light' | 'dark'
let currentTab = 'inicio';
let currentEpisodeIdx = 0;
let isAudioPlaying = false;
let audioProgress = 42;
let audioSpeed = 1;
let audioMode = 'audio'; // 'audio' | 'video'
let audioInterval = null;
let vigiliaReminded = false;
let fontScaleIndex = 1; // 0=0.92, 1=1, 2=1.16

// Prayer Timer State
let timerTotalSeconds = 20 * 60;
let timerRemaining = 20 * 60;
let timerInterval = null;
let timerRunning = false;

// ==========================================================================
// REAL CONTENT CURATED FROM @cartabertacast & @cartaabertacast_
// ==========================================================================
const PERSONA_DATA = {
  eles: {
    greeting: 'Paz, Rafael',
    ribbonText: 'Jornada: Dele para Eles · com Rai',
    ribbonClass: 'eles',
    devChip: '✦ Momento Diário · Homens',
    devChipClass: 'eles',
    devMeta: '5 min · Áudio do Rai + ARA',
    devTitle: 'Homem segundo o coração de Deus',
    devVerse: '“Vigiai, estai firmes na fé, portai-vos varonilmente, fortalecei-vos. Todos os vossos atos sejam feitos com amor.” — 1 Co 16:13-14',
    devHost: 'Com Rai (Rainero)',
    devAvatarText: 'Rai',
    devAvatarClass: 'rai',
    devBody: [
      'Ser o homem segundo o coração de Deus não significa ser perfeito, mas ter o coração ensinável, disposto a corrigir a rota quando a Palavra confronta.',
      'Somos uma tricotomia: corpo, alma e espírito. Quando o espírito conectado a Deus não governa, os impulsos da carne e o cansaço da alma assumem o controle da nossa casa.',
      'Hoje, antes de cobrar respeito, escolha servir e educar a própria vontade diante de Deus.'
    ],
    devQuestion: 'Qual atitude prática você precisa ajustar hoje para liderar sua casa com firmeza e amor — sem autoritarismo?'
  },
  elas: {
    greeting: 'Paz, Camila',
    ribbonText: 'Jornada: Dele para Elas · com Lu',
    ribbonClass: 'elas',
    devChip: '✦ Momento Diário · Mulheres',
    devChipClass: 'elas',
    devMeta: '6 min · Áudio da Lu + ARA',
    devTitle: 'Filha, não escrava da religiosidade',
    devVerse: '“Assim, já não és escravo, porém filho; e, sendo filho, também herdeiro por Deus.” — Gl 4:7 ARA',
    devHost: 'Com Lu (Luana)',
    devAvatarText: 'Lu',
    devAvatarClass: 'lu',
    devBody: [
      'A religiosidade faz você parar por medo de ser punida; a filiação faz você obedecer por amor a quem já te amou primeiro.',
      'Você não precisa de intermediadores humanos para chegar a Jesus. O relacionamento com Deus traz clareza onde os olhos naturais não acessam.',
      'Descansa hoje o coração: Deus é autoridade, não autoritário. Ele não te despreza no processo — Ele te molda como madeira de acácia revestida de ouro.'
    ],
    devQuestion: 'Em que área você tem agido por culpa ou medo religioso em vez de descansar na sua identidade de filha?'
  },
  casal: {
    greeting: 'Paz, Lucas & Mariana',
    ribbonText: 'Jornada: Cordão de Três Dobras · Rai & Lu',
    ribbonClass: 'casal',
    devChip: '✦ Momento Diário · Casais',
    devChipClass: 'casal',
    devMeta: '6 min · Áudio Rai & Lu + ARA',
    devTitle: 'Nossa casa, um verdadeiro altar',
    devVerse: '“Melhor é serem dois do que um... o cordão de três dobras não se rebenta com facilidade.” — Ec 4:9-12 ARA',
    devHost: 'Com Rai & Lu',
    devAvatarText: 'R&L',
    devAvatarClass: 'casal',
    devBody: [
      'O casamento não se sustenta apenas com força de vontade humana. Quando Cristo é a terceira dobra, até os dias de cansaço se tornam lugar de graça.',
      'Não há limites para o respeito no casamento — e o respeito começa quando passamos de apenas “ouvir” no piloto automático para realmente “escutar” o coração do cônjuge.',
      'Separem 5 minutos hoje à noite, de mãos dadas na mesa ou antes de dormir, para agradecer por algo específico um no outro.'
    ],
    devQuestion: 'Em que momento desta semana podemos tirar 10 minutos sem celular para orar juntos pela nossa casa?'
  }
};

const TRILHAS = [
  {
    id: 't-eles',
    category: 'eles',
    badge: 'Dele para Eles · Rai',
    title: 'Como Ser o Homem Segundo o Coração de Deus',
    desc: 'Tricotomia (corpo, alma e espírito), atitudes do homem cristão hoje, autorresponsabilidade e direção no lar.',
    count: '5 episódios · Guia prático',
    progress: 60,
    episodes: [
      'Dele para Eles: Como Ser o Homem Segundo o Coração de Deus? (56 min)',
      'Dele para Ele: As Atitudes do Homem Cristão no Mundo Atual (1h 04)',
      'Eles para Ele: Nosso Relacionamento com Deus (1h 48)',
      'Posições e ações para corrigir a rota (Pílula + Estudo)',
      'Encarando a pornografia como vício e estratégias para desintoxicar'
    ],
    questions: [
      'Qual área da sua vida (corpo, alma ou espírito) tem estado mais negligenciada?',
      'Você tem buscado a Deus no secreto antes de tentar resolver tudo na própria força?'
    ]
  },
  {
    id: 't-elas',
    category: 'elas',
    badge: 'Dele para Elas · Lu',
    title: 'Fé Livre de Religiosidade & Identidade',
    desc: 'Submissão à luz da Palavra sem distorções, cura pela liberação de perdão, recomeço e valorização dos dons.',
    count: '5 episódios · Guia prático',
    progress: 40,
    episodes: [
      'Dele para Elas: Religiosidade (1h 03)',
      'É Dele para Elas: Submissão à luz da Palavra (1h 30)',
      'Elas para Ele: Nosso Relacionamento com Deus (1h 31)',
      'O recomeço de uma história — Testemunho (1h 15)',
      'PODCAST #15: Falta de Perdão (1h 18)'
    ],
    questions: [
      'Quais pesos religiosos você precisa entregar a Jesus hoje?',
      'Existe alguém que precisa ser liberado em perdão para que sua vida destrave?'
    ]
  },
  {
    id: 't-casal',
    category: 'casal',
    badge: 'Casais · Rai & Lu',
    title: 'Juntos no Altar — Cordão de Três Dobras',
    desc: 'Respeito sem limites no casamento, ouvir vs. escutar, posição do homem e da mulher, pais & filhos e oração no lar.',
    count: '7 episódios · Com perguntas da mesa',
    progress: 72,
    episodes: [
      'PODCAST #16: Juntos no Altar (2h 03)',
      'Não há limites para o respeito no casamento (7 min)',
      'Vida de oração no seu lar! Bora praticar? (9 min)',
      'PODCAST #17: Ouvir e escutar na prática (1h 13)',
      'PODCAST #03: A posição do homem e da mulher no casamento',
      'PODCAST #05: Pais & Filhos (1h 31)',
      'Mesa Aberta: Rainero & Luana com Garcia & Raquel'
    ],
    questions: [
      'Nossa casa tem sido apenas um lugar de tarefas ou um verdadeiro altar a Deus?',
      'O que podemos praticar nesta semana para sermos mais aliados do que cobradores?'
    ]
  },
  {
    id: 't-filho',
    category: 'biblia',
    badge: 'Fundamentos · Temp. 3',
    title: 'Filho, Não Escravo — Conhecendo a Deus',
    desc: 'A diferença entre parar por medo e parar por amor, entregando o controle e amadurecendo na fé.',
    count: '5 episódios · Estudos chave',
    progress: 30,
    episodes: [
      'Filho, Não Escravo: Parar por Medo vs. Parar por Amor (1h 05)',
      'Você Conhece Deus Verdadeiramente? (55 min)',
      'PODCAST #19: Controle — Quem está no comando? (58 min)',
      'PODCAST #14: Quem governa suas escolhas? (1h 34)',
      'PODCAST #20: Maturidade Espiritual (59 min)'
    ],
    questions: [
      'Onde o desejo de controlar tudo tem impedido você de confiar plenamente em Deus?'
    ]
  },
  {
    id: 't-biblia',
    category: 'biblia',
    badge: 'Estudos Bíblicos · ARA',
    title: 'Jornadas na Palavra: Êxodo, Lucas e Betel',
    desc: 'Exposições bíblicas aplicadas ao hoje: Ouro do Egito, Êxodo 16, Madeira de Acácia, 1 Reis 13 e Série Lucas até o Natal.',
    count: '6 estudos · Com versículos',
    progress: 50,
    episodes: [
      'PODCAST #22: O que você tem feito com o ouro do Egito? (1h 07)',
      'PODCAST #21: Êxodo 16 — Olhos no futuro, coração na fidelidade (54 min)',
      'Nós, Madeira de Acácia — O processo da santificação',
      'Não esqueça de voltar a Betel',
      '1 Reis 13: Permanecer na direção de Deus e não ouvir outras vozes',
      'Série Lucas 1–4: Momentos de oração até a véspera de Natal'
    ],
    questions: [
      'Você tem usado os recursos e dons que Deus te entregou (o “ouro”) para construir o altar ou bezerros?'
    ]
  }
];

const EPISODES = [
  {
    code: '#22',
    type: 'podcast',
    badge: 'Casal · Temp. 3',
    badgeClass: 'casal',
    thumbClass: 'thumb-parchment',
    title: 'O que você tem feito com o ouro do Egito?',
    host: 'Rai & Lu',
    duration: '1:07:52',
    scripture: 'Êxodo 32 & 35',
    chapters: [
      { label: '01. Abertura e oração na mesa', time: '00:00' },
      { label: '02. O que significa o Ouro do Egito?', time: '14:20' },
      { label: '03. Altar de adoração vs. ídolos no lar', time: '33:45' },
      { label: '04. Aplicação prática e oração final', time: '56:10' }
    ],
    verses: [
      { ref: 'Êxodo 35:21-22 ARA', text: '“E veio todo homem cujo coração o moveu... trazendo oferta ao Senhor para a obra da tenda.”' },
      { ref: 'Eclesiastes 4:12 ARA', text: '“O cordão de três dobras não se rebenta com facilidade.”' }
    ]
  },
  {
    code: 'T3',
    type: 'podcast',
    badge: 'Temp. 3 · Destaque',
    badgeClass: 'casal',
    thumbClass: 'thumb-studio',
    title: 'Filho, Não Escravo: Parar por Medo vs. Parar por Amor',
    host: 'Rai & Lu',
    duration: '1:05:18',
    scripture: 'Gálatas 4:7 · Lucas 15',
    chapters: [
      { label: '01. A raiz do medo na vida cristã', time: '00:00' },
      { label: '02. A mentalidade do escravo vs. filho', time: '18:10' },
      { label: '03. Santidade que nasce do amor', time: '41:30' }
    ],
    verses: [
      { ref: 'Gálatas 4:7 ARA', text: '“Assim, já não és escravo, porém filho; e, sendo filho, também herdeiro por Deus.”' }
    ]
  },
  {
    code: 'ELES',
    type: 'eles',
    badge: 'Dele para Eles',
    badgeClass: 'eles',
    thumbClass: 'thumb-studio',
    title: 'Como Ser o Homem Segundo o Coração de Deus?',
    host: 'Rai (Rainero)',
    duration: '56:14',
    scripture: '1 Samuel 13:14 · 1 Ts 5:23',
    chapters: [
      { label: '01. O coração ensinável de Davi', time: '00:00' },
      { label: '02. Tricotomia: espírito governando alma e corpo', time: '22:05' },
      { label: '03. Passos práticos para corrigir a rota', time: '42:00' }
    ],
    verses: [
      { ref: '1 Tessalonicenses 5:23 ARA', text: '“O mesmo Deus da paz vos santifique em tudo; e o vosso espírito, alma e corpo sejam conservados íntegros.”' }
    ]
  },
  {
    code: 'ELAS',
    type: 'elas',
    badge: 'Dele para Elas',
    badgeClass: 'elas',
    thumbClass: 'thumb-elas',
    title: 'Dele para Elas: Religiosidade & Relacionamento Real',
    host: 'Lu (Luana)',
    duration: '1:03:20',
    scripture: 'Mateus 11:28-30',
    chapters: [
      { label: '01. Quando a rotina religiosa seca a alma', time: '00:00' },
      { label: '02. Relacionamento direto com Jesus', time: '26:15' },
      { label: '03. Leveza e verdade dentro de casa', time: '48:40' }
    ],
    verses: [
      { ref: 'Mateus 11:28 ARA', text: '“Vinde a mim, todos os que estais cansados e sobrecarregados, e eu vos aliviarei.”' }
    ]
  },
  {
    code: '#15',
    type: 'podcast',
    badge: 'Mais assistido',
    badgeClass: 'elas',
    thumbClass: 'thumb-elas',
    title: 'PODCAST #15 — Falta de Perdão',
    host: 'Rai & Lu',
    duration: '1:18:28',
    scripture: 'Efésios 4:31-32',
    chapters: [
      { label: '01. Por que o perdão libera a sua própria vida', time: '00:00' },
      { label: '02. Raiz de amargura no casamento', time: '31:00' },
      { label: '03. Oração de liberação de perdão', time: '1:04:12' }
    ],
    verses: [
      { ref: 'Efésios 4:32 ARA', text: '“Antes, sede uns para com os outros benignos, compassivos, perdoando-vos uns aos outros.”' }
    ]
  },
  {
    code: 'LIVE',
    type: 'live',
    badge: 'Live de Oração',
    badgeClass: 'vigilia',
    thumbClass: 'thumb-vigilia',
    title: 'Live de Oração: Lucas 2 (Momentos até o Natal)',
    host: 'Rai & Lu · Ao Vivo',
    duration: '31:41',
    scripture: 'Lucas 2:1-20',
    chapters: [
      { label: '01. Leitura comentada de Lucas 2', time: '00:00' },
      { label: '02. Intercessão pelos lares e famílias', time: '18:30' }
    ],
    verses: [
      { ref: 'Lucas 2:14 ARA', text: '“Glória a Deus nas maiores alturas, e paz na terra entre os homens, a quem ele quer bem.”' }
    ]
  },
  {
    code: '#21',
    type: 'podcast',
    badge: 'Estudo · Êxodo 16',
    badgeClass: 'casal',
    thumbClass: 'thumb-parchment',
    title: 'Êxodo 16: Olhos no futuro, coração na fidelidade de Deus',
    host: 'Rai & Lu',
    duration: '54:40',
    scripture: 'Êxodo 16',
    chapters: [
      { label: '01. O perigo da murmuração no deserto', time: '00:00' },
      { label: '02. O maná de cada dia e a confiança', time: '24:50' }
    ],
    verses: [
      { ref: 'Êxodo 16:4 ARA', text: '“Eis que vos farei chover do céu pão, e o povo sairá e colherá diariamente a porção para cada dia.”' }
    ]
  }
];

let coupleLetters = [
  {
    title: 'Obrigado por ser meu abrigo, meu bem',
    body: 'Hoje ouvi o episódio sobre respeito no casamento e agradeci a Deus pela sua paciência comigo nesta semana corrida. Quero te ouvir melhor e orar mais com você, com a permissão de Deus.',
    from: 'Lucas para Mariana',
    date: 'Hoje · 08:15'
  },
  {
    title: 'Oração pela sua semana no trabalho',
    body: 'Orei hoje cedo citando Êxodo 16 sobre você: que seus olhos estejam no futuro e seu coração descansado na fidelidade de Deus. Estou ao seu lado!',
    from: 'Mariana para Lucas',
    date: 'Ontem · 21:40'
  }
];

let prayerRequests = [
  {
    id: 1,
    author: 'Irmã Ana Paula',
    tag: 'Casamento',
    tagClass: 'casal',
    text: 'Peço oração para restaurar o diálogo e o respeito no meu casamento. Estamos começando a orar juntos em casa esta semana.',
    count: 14,
    prayed: false
  },
  {
    id: 2,
    author: 'Anônimo',
    tag: 'Libertação',
    tagClass: 'eles',
    text: 'Estou no dia 9 do plano de desintoxicação e pureza. Peço força e clareza na mente para permanecer firme como filho e não escravo.',
    count: 23,
    prayed: false
  },
  {
    id: 3,
    author: 'Família Oliveira',
    tag: 'Filhos',
    tagClass: 'vigilia',
    text: 'Orem pela sabedoria na criação dos nossos dois filhos adolescentes e por paz dentro do nosso lar.',
    count: 19,
    prayed: false
  }
];

let journalNotes = [
  {
    type: 'Reflexão',
    date: 'Hoje · 07:20',
    source: 'PODCAST #22 · 28:14',
    text: '“O relacionamento com Deus traz clareza onde os olhos naturais não acessam.” Preciso entregar o controle dessa decisão profissional hoje.'
  },
  {
    type: 'Memória de Betel',
    date: '29 Nov · 22:10',
    source: 'Altar do Lar',
    text: 'Deus respondeu nossa oração da Quarta Vigília! Conseguimos conversar com paz e liberar perdão em casa.'
  },
  {
    type: 'Oração',
    date: '24 Nov · 03:15',
    source: 'Quarta Vigília · Provérbios 4:18',
    text: 'Senhor, que a nossa casa seja um altar vivo. Ensina-nos a ouvir a Tua voz e não outras vozes (1 Reis 13).'
  }
];

const UX_ANNOTATIONS = {
  inicio: {
    title: 'Início Adaptativo (Home)',
    desc: 'Adapta o devocional e a curadoria conforme o perfil escolhido (Homem, Mulher ou Casal), colocando a Quarta Vigília e o Momento Diário sem ruído.',
    bullets: [
      'Ribbon de jornada mostra qual trilha guia a tela (com troca em 1 toque).',
      'Card escuro da Quarta Vigília (03:00) dá destaque às Lives — o motor real de maior audiência do canal.',
      'Pílulas de Palavra trazem os melhores cortes (Shorts de até 7,5k views) sem rolagem infinita viciante.'
    ]
  },
  palavra: {
    title: 'Palavra & Trilhas Organizadas',
    desc: 'Resolve imediatamente a ausência de playlists no YouTube, transformando 200 vídeos soltos em jornadas claras de discipulado.',
    bullets: [
      'Filtros diretos: Eles (Rai), Elas (Lu), Casais e Estudos Bíblicos.',
      'Cada trilha inclui guia de estudo com perguntas práticas para o lar.',
      'Área privada (com PIN) acolhe batalhas reais como pureza/pornografia, perdão e controle, com Botão SOS.'
    ]
  },
  altar: {
    title: 'Altar (O Centro do App)',
    desc: 'Posicionado no centro da barra inferior para refletir “Deus nosso centro ♥”. Une casal pareado, vigília e intercessão.',
    bullets: [
      'Juntos no Altar sincroniza o devocional de marido e esposa e desbloqueia a Pergunta da Mesa + Cartas Abertas.',
      'Quarta Vigília oferece cronômetro de oração guiada em etapas e modo escuro suave para 03h da manhã.',
      'Mural de Intercessão substitui likes por um único gesto pastoral: “Orei por você”.'
    ]
  },
  cast: {
    title: 'Carta Aberta Cast & Player Híbrido',
    desc: 'Permite buscar por tema ou livro bíblico e alternar entre Vídeo e Só Áudio com reprodução em segundo plano e downloads offline.',
    bullets: [
      'Capítulos clicáveis facilitam consumir episódios de 1h a 2h em partes.',
      'Versículos citados ficam visíveis abaixo do player para consulta imediata.',
      'Botão “Guardar trecho na Minha Carta” grava o minuto exato direto no caderno espiritual.'
    ]
  },
  carta: {
    title: 'Minha Carta (Caderno Espiritual)',
    desc: 'Inspirado no caderno manuscrito “Deus nosso centro ♥” da Temporada 3. Guarda reflexões, orações e respostas (Memórias de Betel).',
    bullets: [
      'Ritmo de Graça celebra encontros com Deus sem contador punitivo de sequência quebrada.',
      'Controle A- / A / A+ garante leitura confortável para jovens e idosos (20 a 65+ anos).',
      'Anotações ficam vinculadas aos episódios e versículos de origem.'
    ]
  }
};

// ==========================================================================
// INITIALIZATION
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  initStudioControls();
  applyPersona(currentPersona);
  renderTrilhas('all');
  renderEpisodes();
  renderCoupleLetters();
  renderPrayerWall();
  renderJournalNotes();
  renderBrandbookSwatches();
  updateUxAnnotation('inicio');
});

function initStudioControls() {
  // Workspace toggle (Prototype vs Brandbook)
  document.querySelectorAll('[data-workspace]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-workspace]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const target = btn.dataset.workspace;
      document.querySelectorAll('.workspace-view').forEach(v => v.classList.remove('active'));
      document.getElementById(`view-${target}`).classList.add('active');
    });
  });

  // Persona toggle in Studio bar
  document.querySelectorAll('[data-persona]').forEach(btn => {
    btn.addEventListener('click', () => {
      applyPersona(btn.dataset.persona);
      showToast(`Perfil alterado: ${btn.textContent}`);
    });
  });

  // Theme toggles
  document.getElementById('studioThemeToggle').addEventListener('click', toggleTheme);
  document.getElementById('inAppThemeBtn').addEventListener('click', toggleTheme);
  document.getElementById('btnOpenOnboarding').addEventListener('click', openOnboarding);

  // Trilha filter buttons
  document.querySelectorAll('#trilhaFilters .chip-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#trilhaFilters .chip-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderTrilhas(btn.dataset.filter);
    });
  });

  // Cast filter buttons
  document.querySelectorAll('#castFilters .chip-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#castFilters .chip-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderEpisodes();
    });
  });

  // Altar sub-tabs
  document.querySelectorAll('#altarSubTabs button').forEach(btn => {
    btn.addEventListener('click', () => switchAltarPane(btn.dataset.altar));
  });
}

// ==========================================================================
// PERSONA, THEME & NAVIGATION
// ==========================================================================
function applyPersona(persona) {
  currentPersona = persona;
  const data = PERSONA_DATA[persona];

  // Sync studio buttons
  document.querySelectorAll('[data-persona]').forEach(b => {
    b.classList.toggle('active', b.dataset.persona === persona);
  });
  // Sync onboarding options
  document.querySelectorAll('[data-onb-persona]').forEach(b => {
    b.classList.toggle('selected', b.dataset.onbPersona === persona);
  });

  // Update Home UI
  document.getElementById('homeGreeting').textContent = data.greeting;
  const ribbon = document.getElementById('personaRibbon');
  ribbon.className = `persona-ribbon ${data.ribbonClass}`;
  document.getElementById('personaRibbonText').textContent = data.ribbonText;

  const chip = document.getElementById('devTrackChip');
  chip.className = `track-chip ${data.devChipClass}`;
  chip.textContent = data.devChip;

  document.getElementById('devMetaTime').textContent = data.devMeta;
  document.getElementById('devTitle').textContent = data.devTitle;
  document.getElementById('devVersePreview').textContent = data.devVerse;
  document.getElementById('devHostLabel').textContent = data.devHost;

  const avatar = document.getElementById('devAvatar');
  avatar.className = `host-avatar ${data.devAvatarClass}`;
  avatar.textContent = data.devAvatarText;

  document.getElementById('onbPairBox').style.display = persona === 'casal' ? 'flex' : 'none';
}

function selectOnboardingPersona(p) {
  applyPersona(p);
}

function toggleTheme() {
  currentTheme = currentTheme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);

  const isDark = currentTheme === 'dark';
  document.getElementById('studioThemeIcon').textContent = isDark ? '☀️' : '🌙';
  document.getElementById('studioThemeLabel').textContent = isDark ? 'Pergaminho Vivo' : 'Quarta Vigília';
  document.getElementById('inAppThemeEmoji').textContent = isDark ? '☀️' : '🌙';
  document.getElementById('statusClock').textContent = isDark ? '03:00' : '07:12';
  showToast(isDark ? 'Tema Quarta Vigília ativado (03:00)' : 'Tema Pergaminho Vivo ativado');
}

function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll('.app-screen').forEach(s => s.classList.remove('active'));
  document.getElementById(`screen-${tab}`).classList.add('active');

  document.querySelectorAll('.nav-item').forEach(n => {
    n.classList.toggle('active', n.dataset.tab === tab);
  });

  document.getElementById('appViewport').scrollTop = 0;
  updateUxAnnotation(tab);
}

function updateUxAnnotation(tab) {
  const info = UX_ANNOTATIONS[tab];
  if (!info) return;
  document.getElementById('uxPanelTitle').textContent = info.title;
  document.getElementById('uxPanelDesc').textContent = info.desc;
  document.getElementById('uxPanelBullets').innerHTML = info.bullets.map(b => `<li>${b}</li>`).join('');
}

function openFilteredTrilha(filter) {
  switchTab('palavra');
  document.querySelectorAll('#trilhaFilters .chip-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.filter === filter);
  });
  renderTrilhas(filter);
}

function switchAltarPane(pane) {
  document.querySelectorAll('#altarSubTabs button').forEach(b => {
    b.classList.toggle('active', b.dataset.altar === pane);
  });
  document.querySelectorAll('.altar-pane').forEach(p => p.classList.remove('active'));
  document.getElementById(`altar-${pane}`).classList.add('active');
}

// ==========================================================================
// OVERLAYS: ONBOARDING, DEVOTIONAL, PLAYER, DETAIL / SOS
// ==========================================================================
function openOnboarding() {
  document.getElementById('overlay-onboarding').classList.add('open');
}

function closeOverlay(id) {
  document.getElementById(id).classList.remove('open');
}

function openDevotionalSheet() {
  const d = PERSONA_DATA[currentPersona];
  const body = document.getElementById('devotionalSheetBody');
  body.innerHTML = `
    <span class="track-chip ${d.devChipClass}" style="margin-bottom:10px;">${d.devChip}</span>
    <h1 style="font-family:var(--font-display); font-size:calc(27px * var(--reader-scale)); margin:0 0 10px; line-height:1.15;">${d.devTitle}</h1>
    <div style="display:flex; align-items:center; gap:9px; margin-bottom:16px;">
      <div class="host-avatar ${d.devAvatarClass}">${d.devAvatarText}</div>
      <div>
        <strong style="display:block; font-size:12.5px;">${d.devHost}</strong>
        <small style="font-size:11px; color:var(--text-muted);">${d.devMeta}</small>
      </div>
    </div>

    <div style="background:var(--bg-surface); border:1px solid var(--border-subtle); border-radius:14px; padding:12px 14px; display:flex; align-items:center; gap:12px; margin-bottom:16px;">
      <button class="play-circle-sm" onclick="showToast('Reproduzindo áudio devocional de hoje ▶')">▶</button>
      <div style="flex:1;">
        <div style="font-size:12px; font-weight:700; margin-bottom:5px;">Ouvir devocional guiado</div>
        <div class="progress-track"><div class="progress-fill" style="width:28%;"></div></div>
      </div>
      <span class="meta-time">5:40</span>
    </div>

    <div class="opening-prayer-box">
      <strong>🙏 Oração de Abertura (Como na mesa do Rai &amp; Lu)</strong>
      “Antes de começarmos, Senhor, esvaziamo-nos dos nossos achismos e colocamos este momento diante de Ti. Fala conosco pela Tua Palavra, em nome de Jesus. Amém.”
    </div>

    <div class="devotional-verse-preview" style="font-size:calc(18px * var(--reader-scale));">
      <span class="bible-highlight">${d.devVerse}</span>
    </div>

    ${d.devBody.map(p => `<p style="font-size:calc(14.5px * var(--reader-scale)); line-height:1.68; color:var(--text-primary); margin:0 0 12px;">${p}</p>`).join('')}

    <div class="mesa-question" style="margin:18px 0;">
      <small>✦ Pergunta de Mesa para Hoje</small>
      <p>${d.devQuestion}</p>
    </div>

    <div style="display:flex; flex-direction:column; gap:9px; margin-top:16px;">
      <button class="btn-primary" style="justify-content:center; padding:12px;" onclick="completeDevotional()">
        ✓ Concluir Momento Diário &amp; Orar
      </button>
      <button class="btn-secondary" style="justify-content:center; padding:11px;" onclick="saveDevotionalToCarta()">
        ✒️ Guardar reflexão na Minha Carta
      </button>
    </div>
  `;
  document.getElementById('overlay-devotional').classList.add('open');
}

function completeDevotional() {
  closeOverlay('overlay-devotional');
  showToast('Momento registrado. Que essa Palavra frutifique no seu lar ♥');
}

function saveDevotionalToCarta() {
  const d = PERSONA_DATA[currentPersona];
  journalNotes.unshift({
    type: 'Reflexão',
    date: 'Agora mesmo',
    source: `Momento Diário · ${d.devTitle}`,
    text: `${d.devVerse} — Pergunta para praticar hoje: ${d.devQuestion}`
  });
  renderJournalNotes();
  closeOverlay('overlay-devotional');
  switchTab('carta');
  showToast('Reflexão salva na sua Carta!');
}

function openPilula(quote, meta, reflection, verse) {
  document.getElementById('detailSheetLabel').textContent = 'Pílula de Palavra';
  document.getElementById('detailSheetBody').innerHTML = `
    <div style="background:linear-gradient(155deg,#182330,#2B1E14); color:#FAF6F0; border-radius:20px; padding:24px 18px; margin-bottom:16px;">
      <span class="live-badge" style="margin-bottom:12px;">▶ Corte Curado · @cartabertacast</span>
      <h2 style="font-family:var(--font-display); font-size:27px; margin:0 0 12px; line-height:1.2;">“${quote}”</h2>
      <div style="font-size:12px; opacity:0.8;">${meta}</div>
    </div>
    <p style="font-size:14.5px; line-height:1.65; color:var(--text-primary); margin:0 0 14px;">${reflection}</p>
    <div class="devotional-verse-preview">Referência bíblica sugerida: <strong>${verse} (ARA)</strong></div>
    <button class="btn-primary" style="width:100%; justify-content:center; padding:12px;" onclick="saveCustomNote('Pílula de Palavra', '“${quote}” (${verse})')">
      ✒️ Salvar frase na Minha Carta
    </button>
  `;
  document.getElementById('overlay-detail').classList.add('open');
}

function openSosSheet() {
  document.getElementById('detailSheetLabel').textContent = 'SOS de Oração';
  document.getElementById('detailSheetBody').innerHTML = `
    <div style="background:linear-gradient(150deg,#16242E,#111821); color:#FAF6F0; border-radius:20px; padding:22px 18px; text-align:center; margin-bottom:16px;">
      <div style="font-size:11px; letter-spacing:0.1em; text-transform:uppercase; color:#E5C07B; font-weight:700;">Respire · Você não está só</div>
      <h2 style="font-family:var(--font-display); font-size:28px; margin:8px 0;">Filho, Não Escravo.</h2>
      <p style="font-size:13px; color:rgba(250,246,240,0.82); line-height:1.55; margin:0;">
        “Não vos sobreveio tentação que não fosse humana; mas Deus é fiel e não permitirá que sejais tentados além das vossas forças; pelo contrário, juntamente com a tentação, vos proverá livramento.” — 1 Co 10:13
      </p>
    </div>
    <div class="note-item">
      <strong style="font-size:13px;">Passo 1 · Afaste-se da tela por 3 minutos</strong>
      <p>Levante-se, beba água e mude de ambiente imediatamente. A tentação perde força quando sai do isolamento.</p>
    </div>
    <div class="note-item">
      <strong style="font-size:13px;">Passo 2 · Oração Curta de Entrega</strong>
      <p>“Senhor Jesus, entrego minha mente e minha vontade agora. Eu sou filho amado, não escravo do impulso. Dá-me clareza e saída hoje. Amém.”</p>
    </div>
    <button class="btn-primary" style="width:100%; justify-content:center; padding:12px; margin-top:8px;" onclick="closeOverlay('overlay-detail'); showToast('Vitória registrada em secreto. Continue firme!')">
      🕊️ Orei e estou firme agora
    </button>
  `;
  document.getElementById('overlay-detail').classList.add('open');
}

// ==========================================================================
// TRILHAS RENDER & DETAIL
// ==========================================================================
function renderTrilhas(filter) {
  const container = document.getElementById('trilhasContainer');
  const filtered = filter === 'all' ? TRILHAS : TRILHAS.filter(t => t.category === filter);

  container.innerHTML = filtered.map(t => `
    <button class="trilha-card" onclick="openTrilhaDetail('${t.id}')">
      <div class="trilha-top">
        <span class="track-chip ${t.category === 'biblia' ? 'vigilia' : t.category}">${t.badge}</span>
        <span class="meta-time">${t.progress}%</span>
      </div>
      <h4>${t.title}</h4>
      <p>${t.desc}</p>
      <div class="progress-track" style="margin-bottom:9px;"><div class="progress-fill" style="width:${t.progress}%;"></div></div>
      <div class="trilha-foot">
        <span>${t.count}</span>
        <span style="color:var(--brand-primary);">Abrir trilha →</span>
      </div>
    </button>
  `).join('');
}

function openTrilhaDetail(id) {
  const t = TRILHAS.find(x => x.id === id);
  if (!t) return;
  document.getElementById('detailSheetLabel').textContent = 'Trilha de Estudo';
  document.getElementById('detailSheetBody').innerHTML = `
    <span class="track-chip ${t.category === 'biblia' ? 'vigilia' : t.category}" style="margin-bottom:8px;">${t.badge}</span>
    <h1 style="font-family:var(--font-display); font-size:26px; margin:0 0 8px; line-height:1.16;">${t.title}</h1>
    <p style="font-size:13.5px; color:var(--text-secondary); line-height:1.55; margin:0 0 16px;">${t.desc}</p>

    <div class="section-row" style="margin-top:4px;"><h3>Episódios da Trilha</h3></div>
    ${t.episodes.map((ep, i) => `
      <button class="chapter-item" onclick="closeOverlay('overlay-detail'); openPlayer(${i % EPISODES.length})">
        <span><strong>${i + 1}.</strong> ${ep}</span>
        <span>▶</span>
      </button>
    `).join('')}

    <div class="section-row"><h3>Perguntas para Reflexão / Mesa</h3></div>
    ${t.questions.map(q => `<div class="devotional-verse-preview" style="font-size:15.5px; margin-bottom:10px;">${q}</div>`).join('')}
  `;
  document.getElementById('overlay-detail').classList.add('open');
}

// ==========================================================================
// CAST LIST & FULL HYBRID PLAYER
// ==========================================================================
let castViewMode = 'chronological'; // 'chronological' | 'series'
let castSortDir = 'newest';         // 'newest' | 'oldest'

function setCastViewMode(mode) {
  castViewMode = mode;
  document.querySelectorAll('#castModeTabs button').forEach(b => {
    b.classList.toggle('active', b.dataset.castMode === mode);
  });
  const sortBtn = document.getElementById('castSortBtn');
  if (sortBtn) sortBtn.style.display = mode === 'chronological' ? 'inline-flex' : 'none';
  renderEpisodes();
}

function toggleCastSort() {
  castSortDir = castSortDir === 'newest' ? 'oldest' : 'newest';
  const sortBtn = document.getElementById('castSortBtn');
  if (sortBtn) sortBtn.textContent = castSortDir === 'newest' ? '↓ Recentes' : '↑ Antigos';
  renderEpisodes();
}

function openNotificationsSheet() {
  document.getElementById('detailSheetLabel').textContent = 'Notificações';
  document.getElementById('detailSheetBody').innerHTML = `
    <div style="display:flex; gap:8px; margin-bottom:14px;">
      <button class="btn-primary" style="flex:1; justify-content:center; font-size:11.5px; padding:9px;" onclick="closeOverlay('overlay-detail'); showToast('🔴 Rai & Lu entraram AO VIVO agora no @cartabertacast!')">🔴 Simular Ao Vivo</button>
      <button class="btn-secondary" style="flex:1; justify-content:center; font-size:11.5px; padding:9px;" onclick="closeOverlay('overlay-detail'); showToast('✉️ Recado do Rai & Lu: Tire 5 min para orar hoje ♥')">✉️ Simular Aviso Livre</button>
    </div>

    <div class="note-item" style="border-left:3px solid var(--track-vigilia);">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span class="track-chip vigilia" style="font-size:9.5px;">📅 Live Programada</span>
        <span class="meta-time">Hoje · 10:15</span>
      </div>
      <strong style="display:block; font-size:13.5px; margin-top:6px;">Quarta Vigília às 03:00 — Lucas 4</strong>
      <p>Rai &amp; Lu programaram a vigília da madrugada. Ative seu lembrete suave (15 min antes).</p>
    </div>

    <div class="note-item" style="border-left:3px solid var(--track-casal);">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span class="track-chip casal" style="font-size:9.5px;">✉️ Mensagem Livre · Rai &amp; Lu</span>
        <span class="meta-time">Ontem · 19:30</span>
      </div>
      <strong style="display:block; font-size:13.5px; margin-top:6px;">Palavra no nosso coração hoje ♥</strong>
      <p>“Não pare de orar pela sua casa! Separamos o Momento Diário de Eclesiastes 4:12 para vocês lerem juntos.”</p>
    </div>

    <div class="note-item" style="border-left:3px solid var(--live-red);">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span class="track-chip" style="background:var(--live-red-bg); color:var(--live-red); font-size:9.5px;">🔴 Ao Vivo</span>
        <span class="meta-time">03 Dez · 12:00</span>
      </div>
      <strong style="display:block; font-size:13.5px; margin-top:6px;">Rai &amp; Lu entraram ao vivo: Lucas 3</strong>
      <p>Momentos de oração e palavra até a véspera de Natal — já disponível completo na aba Cast.</p>
    </div>
  `;
  document.getElementById('overlay-detail').classList.add('open');
}

function renderEpisodes() {
  const query = (document.getElementById('castSearchInput')?.value || '').toLowerCase();
  const activeFilterBtn = document.querySelector('#castFilters .chip-btn.active');
  const filter = activeFilterBtn ? activeFilterBtn.dataset.castFilter : 'all';

  let list = EPISODES.map((ep, idx) => ({ ...ep, idx })).filter(ep => {
    const matchFilter = filter === 'all' || ep.type === filter;
    const matchQuery = !query ||
      ep.title.toLowerCase().includes(query) ||
      ep.scripture.toLowerCase().includes(query) ||
      ep.host.toLowerCase().includes(query);
    return matchFilter && matchQuery;
  });

  if (castSortDir === 'oldest') {
    list = [...list].reverse();
  }

  const el = document.getElementById('episodesList');
  if (!list.length) {
    el.innerHTML = `<p style="text-align:center; font-size:13px; color:var(--text-muted); padding:24px 0;">Nenhum episódio encontrado para “${query}”.</p>`;
    return;
  }

  const cardHtml = ep => `
    <button class="episode-row" onclick="openPlayer(${ep.idx})">
      <div class="ep-thumb ${ep.thumbClass}">
        <span>${ep.code}</span>
        <small>${ep.type === 'live' ? 'Live' : 'Cast'}</small>
      </div>
      <div class="episode-row-meta">
        <span class="track-chip ${ep.badgeClass}" style="padding:2px 8px; font-size:9.5px;">${ep.badge}</span>
        <h4>${ep.title}</h4>
        <p>${ep.host} · ${ep.duration} · ${ep.scripture}</p>
      </div>
      <div class="play-circle-sm">▶</div>
    </button>
  `;

  if (castViewMode === 'series') {
    const groups = [
      { key: 'podcast', title: 'Carta Aberta Cast — Temporadas 2 & 3' },
      { key: 'eles', title: 'Dele para Eles & Eles para Ele (Rai)' },
      { key: 'elas', title: 'Dele para Elas & Elas para Ele (Lu)' },
      { key: 'live', title: 'Lives de Oração & Quarta Vigília' }
    ];
    el.innerHTML = groups
      .map(g => {
        const items = list.filter(x => x.type === g.key);
        if (!items.length) return '';
        return `
          <div style="margin-bottom:14px;">
            <div class="section-row" style="margin:6px 0 8px;">
              <h3 style="font-size:13.5px; color:var(--brand-primary);">${g.title}</h3>
              <span class="meta-time">${items.length} vídeo(s)</span>
            </div>
            ${items.map(cardHtml).join('')}
          </div>
        `;
      })
      .join('');
    return;
  }

  el.innerHTML = list.map(cardHtml).join('');
}

function openPlayer(idx) {
  currentEpisodeIdx = idx;
  const ep = EPISODES[idx];
  updateMiniPlayer();

  const body = document.getElementById('playerSheetBody');
  body.innerHTML = `
    <div class="player-art-stage ${ep.thumbClass}">
      <div class="player-mode-toggle">
        <button class="${audioMode === 'audio' ? 'active' : ''}" onclick="setPlayerMode('audio')">🎧 Só Áudio</button>
        <button class="${audioMode === 'video' ? 'active' : ''}" onclick="setPlayerMode('video')">🎬 Vídeo</button>
      </div>
      <div>
        <div style="font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:0.08em; opacity:0.85; margin-bottom:4px;">
          ${audioMode === 'video' ? 'Reproduzindo Vídeo do Estúdio · HD' : 'Modo Áudio em Segundo Plano · Tela Bloqueada'}
        </div>
        <h2 style="font-family:var(--font-display); font-size:24px; margin:0 0 4px; line-height:1.18;">${ep.title}</h2>
        <div style="font-size:12px; opacity:0.85;">${ep.host} · ${ep.scripture}</div>
      </div>
    </div>

    <div class="scrubber-wrap">
      <input type="range" min="0" max="100" value="${audioProgress}" id="playerScrubber" oninput="onScrub(this.value)" />
      <div class="scrubber-times">
        <span id="playerCurrentTime">28:14</span>
        <span>${ep.duration}</span>
      </div>
    </div>

    <div class="player-controls-row">
      <button class="btn-secondary" onclick="cycleAudioSpeed()" id="speedBtn">${audioSpeed}x</button>
      <button class="icon-circle-btn" onclick="jumpProgress(-10)" title="Voltar 15s">↺15</button>
      <button class="play-big-btn" id="mainPlayBtn" onclick="toggleAudioPlay()">${isAudioPlaying ? '❚❚' : '▶'}</button>
      <button class="icon-circle-btn" onclick="jumpProgress(10)" title="Avançar 15s">15↻</button>
      <button class="btn-secondary" onclick="saveEpisodeMoment()">✒️ Salvar</button>
    </div>

    <div class="section-row"><h3>Capítulos do Episódio</h3></div>
    ${ep.chapters.map(c => `
      <button class="chapter-item" onclick="showToast('Pulou para ${c.time} — ${c.label}')">
        <span>${c.label}</span>
        <span>${c.time}</span>
      </button>
    `).join('')}

    <div class="section-row"><h3>Versículos Citados (ARA)</h3></div>
    ${ep.verses.map(v => `
      <div class="devotional-verse-preview" style="margin-bottom:10px;">
        ${v.text}
        <div style="font-family:var(--font-ui); font-style:normal; font-size:11px; font-weight:700; color:var(--brand-primary); margin-top:5px;">${v.ref}</div>
      </div>
    `).join('')}
  `;

  document.getElementById('overlay-player').classList.add('open');
}

function setPlayerMode(mode) {
  audioMode = mode;
  openPlayer(currentEpisodeIdx);
  updateMiniPlayer();
}

function toggleAudioPlay() {
  isAudioPlaying = !isAudioPlaying;
  if (isAudioPlaying) {
    audioInterval = setInterval(() => {
      audioProgress = (audioProgress + 0.5) % 100;
      const scrub = document.getElementById('playerScrubber');
      if (scrub) scrub.value = audioProgress;
    }, 1000);
  } else {
    clearInterval(audioInterval);
  }
  const mainBtn = document.getElementById('mainPlayBtn');
  if (mainBtn) mainBtn.textContent = isAudioPlaying ? '❚❚' : '▶';
  updateMiniPlayer();
}

function updateMiniPlayer() {
  const ep = EPISODES[currentEpisodeIdx];
  document.getElementById('miniEpCode').textContent = ep.code;
  document.getElementById('miniEpTitle').textContent = ep.title;
  document.getElementById('miniEpStatus').textContent = `${audioMode === 'video' ? 'Vídeo' : 'Só Áudio'} · ${isAudioPlaying ? 'Reproduzindo' : 'Pausado'} · ${ep.duration}`;
  document.getElementById('miniPlayBtn').textContent = isAudioPlaying ? '❚❚' : '▶';
}

function onScrub(val) {
  audioProgress = Number(val);
}

function jumpProgress(delta) {
  audioProgress = Math.max(0, Math.min(100, audioProgress + delta));
  const scrub = document.getElementById('playerScrubber');
  if (scrub) scrub.value = audioProgress;
}

function cycleAudioSpeed() {
  const speeds = [1, 1.25, 1.5, 2];
  audioSpeed = speeds[(speeds.indexOf(audioSpeed) + 1) % speeds.length];
  const btn = document.getElementById('speedBtn');
  if (btn) btn.textContent = `${audioSpeed}x`;
  showToast(`Velocidade ajustada para ${audioSpeed}x`);
}

function toggleOfflineDownload() {
  const btn = document.getElementById('btnOfflineEp');
  btn.textContent = '✓ Baixado';
  showToast('Episódio salvo para ouvir sem internet');
}

function saveEpisodeMoment() {
  const ep = EPISODES[currentEpisodeIdx];
  journalNotes.unshift({
    type: 'Reflexão',
    date: 'Agora mesmo',
    source: `${ep.code} · 28:14`,
    text: `Trecho marcado em “${ep.title}” (${ep.scripture}) — revisitar com atenção na oração de hoje.`
  });
  renderJournalNotes();
  showToast('Trecho salvo na sua Carta com minuto exato!');
}

// ==========================================================================
// ALTAR: COUPLE LETTERS, PRAYER TIMER & INTERCESSION WALL
// ==========================================================================
function toggleVigiliaReminder() {
  vigiliaReminded = !vigiliaReminded;
  const btn = document.getElementById('btnRemindVigilia');
  btn.classList.toggle('reminded', vigiliaReminded);
  btn.textContent = vigiliaReminded ? '✓ Lembrete suave ativo (02:50)' : '🔔 Me lembrar suavemente';
  showToast(vigiliaReminded ? 'Avisaremos suavemente antes das 03:00 AM' : 'Lembrete da vigília desativado');
}

function toggleLetterComposer() {
  const box = document.getElementById('letterComposer');
  box.style.display = box.style.display === 'none' ? 'block' : 'none';
}

function renderCoupleLetters() {
  document.getElementById('coupleLettersList').innerHTML = coupleLetters.map(l => `
    <div class="letter-envelope">
      <div class="letter-script-title">${l.title}</div>
      <p class="letter-body">${l.body}</p>
      <div class="letter-meta">
        <span><strong>${l.from}</strong></span>
        <span>${l.date}</span>
      </div>
    </div>
  `).join('');
}

function sendCoupleLetter() {
  const title = document.getElementById('letterTitleInput').value.trim();
  const body = document.getElementById('letterBodyInput').value.trim();
  if (!body) {
    showToast('Escreva uma mensagem para enviar sua Carta Aberta');
    return;
  }
  coupleLetters.unshift({
    title: title || 'Carta Aberta de Hoje ♥',
    body,
    from: currentPersona === 'elas' ? 'Mariana para Lucas' : 'Lucas para Mariana',
    date: 'Agora mesmo'
  });
  document.getElementById('letterTitleInput').value = '';
  document.getElementById('letterBodyInput').value = '';
  toggleLetterComposer();
  renderCoupleLetters();
  showToast('Carta Aberta entregue ao seu cônjuge ♥');
}

function setTimerMinutes(mins, btn) {
  if (timerRunning) togglePrayerTimer();
  timerTotalSeconds = mins * 60;
  timerRemaining = timerTotalSeconds;
  document.querySelectorAll('.timer-presets button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  updateTimerDisplay();
}

function togglePrayerTimer() {
  const btn = document.getElementById('btnToggleTimer');
  if (timerRunning) {
    clearInterval(timerInterval);
    timerRunning = false;
    btn.textContent = '▶ Retomar Oração';
  } else {
    timerRunning = true;
    btn.textContent = '❚❚ Pausar';
    timerInterval = setInterval(() => {
      if (timerRemaining > 0) {
        timerRemaining--;
        updateTimerDisplay();
      } else {
        clearInterval(timerInterval);
        timerRunning = false;
        btn.textContent = '▶ Iniciar Oração';
        showToast('Tempo de vigília concluído com paz ♥');
      }
    }, 1000);
  }
}

function resetPrayerTimer() {
  clearInterval(timerInterval);
  timerRunning = false;
  timerRemaining = timerTotalSeconds;
  document.getElementById('btnToggleTimer').textContent = '▶ Iniciar Oração';
  updateTimerDisplay();
}

function updateTimerDisplay() {
  const m = String(Math.floor(timerRemaining / 60)).padStart(2, '0');
  const s = String(timerRemaining % 60).padStart(2, '0');
  document.getElementById('timerDisplay').textContent = `${m}:${s}`;

  const ratio = timerRemaining / timerTotalSeconds;
  let phase = '1. Silêncio & Adoração';
  if (ratio < 0.75) phase = '2. Leitura da Palavra (Lucas 4)';
  if (ratio < 0.48) phase = '3. Intercessão pelo Lar';
  if (ratio < 0.2) phase = '4. Gratidão & Escuta';
  document.getElementById('timerPhase').textContent = phase;
}

function renderPrayerWall() {
  document.getElementById('prayerWallList').innerHTML = prayerRequests.map(p => `
    <div class="prayer-card">
      <div class="prayer-head">
        <span class="prayer-author">${p.author}</span>
        <span class="track-chip ${p.tagClass}" style="font-size:9.5px; padding:2px 8px;">${p.tag}</span>
      </div>
      <p class="prayer-text">${p.text}</p>
      <button class="pray-btn ${p.prayed ? 'prayed' : ''}" onclick="togglePrayed(${p.id})">
        🙏 ${p.prayed ? 'Você orou por este pedido' : 'Orei por você'} · <span>${p.count}</span>
      </button>
    </div>
  `).join('');
}

function togglePrayed(id) {
  const item = prayerRequests.find(p => p.id === id);
  if (!item) return;
  item.prayed = !item.prayed;
  item.count += item.prayed ? 1 : -1;
  renderPrayerWall();
  if (item.prayed) showToast('Notificação acolhedora enviada ao autor 🙏');
}

function addPrayerRequest() {
  const text = document.getElementById('prayerInput').value.trim();
  const isAnon = document.getElementById('prayerAnon').checked;
  if (!text) return;
  prayerRequests.unshift({
    id: Date.now(),
    author: isAnon ? 'Anônimo' : (currentPersona === 'eles' ? 'Rafael' : currentPersona === 'elas' ? 'Camila' : 'Lucas & Mariana'),
    tag: 'Oração',
    tagClass: 'vigilia',
    text,
    count: 1,
    prayed: true
  });
  document.getElementById('prayerInput').value = '';
  renderPrayerWall();
  showToast('Pedido publicado no Mural de Intercessão');
}

// ==========================================================================
// JOURNAL (MINHA CARTA) & ACCESSIBILITY
// ==========================================================================
function renderJournalNotes() {
  document.getElementById('notesCount').textContent = `${journalNotes.length} registros`;
  document.getElementById('journalNotesList').innerHTML = journalNotes.map(n => `
    <div class="note-item">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span class="track-chip ${n.type === 'Memória de Betel' ? 'casal' : n.type === 'Oração' ? 'vigilia' : 'eles'}" style="font-size:9.5px; padding:2px 8px;">${n.type}</span>
        <span class="meta-time">${n.date}</span>
      </div>
      <p>${n.text}</p>
      <div style="font-size:11px; color:var(--brand-primary); font-weight:600;">${n.source}</div>
    </div>
  `).join('');
}

function addJournalNote() {
  const text = document.getElementById('noteInput').value.trim();
  const type = document.getElementById('noteTypeSelect').value;
  if (!text) return;
  journalNotes.unshift({
    type,
    date: 'Agora mesmo',
    source: 'Minha Carta · Registro Pessoal',
    text
  });
  document.getElementById('noteInput').value = '';
  renderJournalNotes();
  showToast('Salvo no caderno Minha Carta ✒️');
}

function saveCustomNote(source, text) {
  journalNotes.unshift({
    type: 'Reflexão',
    date: 'Agora mesmo',
    source,
    text
  });
  renderJournalNotes();
  closeOverlay('overlay-detail');
  showToast('Frase guardada na Minha Carta!');
}

function setFontScale(scale, btn) {
  document.documentElement.style.setProperty('--reader-scale', scale);
  if (btn) {
    btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  showToast(`Tamanho de leitura ajustado`);
}

function cycleFontScale() {
  const scales = [0.92, 1, 1.16];
  fontScaleIndex = (fontScaleIndex + 1) % scales.length;
  setFontScale(scales[fontScaleIndex]);
}

// ==========================================================================
// BRANDBOOK SWATCHES & TOAST
// ==========================================================================
function renderBrandbookSwatches() {
  const core = [
    { name: 'Linho Pergaminho', hex: '#FAF6F0', use: 'Fundo principal (Dia)' },
    { name: 'Areia da Mesa', hex: '#F2EAE0', use: 'Superfícies suaves e versículos' },
    { name: 'Café Torrado', hex: '#231A14', use: 'Tipografia principal (Dia)' },
    { name: 'Ouro Acácia', hex: '#8C5A2B', use: 'Cor primária da marca (Dia)' },
    { name: 'Ouro do Altar', hex: '#C89B54', use: 'Acento de aliança e detalhes' },
    { name: 'Noite da Vigília', hex: '#0F141B', use: 'Fundo principal (03:00 AM)' },
    { name: 'Estúdio Ardósia', hex: '#18202B', use: 'Cards noturnos / estúdio' },
    { name: 'Luz de Vela', hex: '#D4A85F', use: 'Primária no Modo Vigília' }
  ];

  const tracks = [
    { name: 'Petróleo Cedro', hex: '#2C4A5C', use: 'Dele para Eles (Rai · Homens)' },
    { name: 'Terracota Rosé', hex: '#A35750', use: 'Dele para Elas (Lu · Mulheres)' },
    { name: 'Ouro Três Dobras', hex: '#9B6A2F', use: 'Juntos no Altar (Casais)' },
    { name: 'Oliveira Getsêmani', hex: '#516347', use: 'Oração, Jejum & Quarta Vigília' },
    { name: 'Rubi Alerta', hex: '#C0392B', use: 'Selo exclusivo “Ao Vivo Agora”' }
  ];

  const makeCard = c => `
    <button class="swatch-card" onclick="copyHex('${c.hex}')">
      <div class="swatch-color" style="background:${c.hex};">
        <span class="swatch-copy-hint">Copiar HEX</span>
      </div>
      <div class="swatch-info">
        <strong>${c.name}</strong>
        <code>${c.hex}</code>
        <small>${c.use}</small>
      </div>
    </button>
  `;

  document.getElementById('coreSwatches').innerHTML = core.map(makeCard).join('');
  document.getElementById('trackSwatches').innerHTML = tracks.map(makeCard).join('');
}

function copyHex(hex) {
  if (navigator.clipboard) navigator.clipboard.writeText(hex).catch(() => {});
  let toast = document.getElementById('globalToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'globalToast';
    toast.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#231A14;color:#FAF6F0;padding:10px 18px;border-radius:999px;font-size:13px;font-weight:700;box-shadow:0 12px 28px rgba(0,0,0,0.28);z-index:9999;transition:opacity 0.25s ease;';
    document.body.appendChild(toast);
  }
  toast.textContent = `Cor ${hex} copiada!`;
  toast.style.opacity = '1';
  clearTimeout(window._globalToastTimer);
  window._globalToastTimer = setTimeout(() => { toast.style.opacity = '0'; }, 2200);
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('phoneToast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}
