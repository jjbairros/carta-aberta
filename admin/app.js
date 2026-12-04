/* ==========================================================================
   PAINEL ADMINISTRATIVO RAI & LU — LÓGICA & PERSISTÊNCIA LOCAL
   ========================================================================== */

const STORAGE_KEY = 'carta_aberta_admin_state_v2';

const DEFAULT_STATE = {
  isLiveNow: false,
  devotionals: [
    {
      id: 'd1',
      persona: 'eles',
      date: '2026-12-03',
      title: 'Homem segundo o coração de Deus',
      verseRef: '1 Coríntios 16:13-14 ARA',
      verseText: '“Vigiai, estai firmes na fé, portai-vos varonilmente, fortalecei-vos.”',
      duration: '5 min',
      question: 'Qual atitude prática você precisa ajustar hoje para liderar sua casa com amor?'
    },
    {
      id: 'd2',
      persona: 'elas',
      date: '2026-12-03',
      title: 'Filha, não escrava da religiosidade',
      verseRef: 'Gálatas 4:7 ARA',
      verseText: '“Assim, já não és escravo, porém filho; e, sendo filho, também herdeiro por Deus.”',
      duration: '6 min',
      question: 'Em que área você tem agido por culpa religiosa em vez de descansar como filha?'
    },
    {
      id: 'd3',
      persona: 'casal',
      date: '2026-12-03',
      title: 'Nossa casa, um verdadeiro altar',
      verseRef: 'Eclesiastes 4:9-12 ARA',
      verseText: '“O cordão de três dobras não se rebenta com facilidade.”',
      duration: '6 min',
      question: 'Em que momento desta semana podemos tirar 10 min sem celular para orar juntos?'
    }
  ],
  episodes: [
    {
      id: 'e1',
      code: '#22',
      track: 'casal',
      title: 'O que você tem feito com o ouro do Egito?',
      duration: '1:07:52',
      scripture: 'Êxodo 11 & 35',
      youtubeId: 'cartabertacast_22'
    },
    {
      id: 'e2',
      code: 'T3',
      track: 'casal',
      title: 'Filho, Não Escravo: Parar por Medo vs. Parar por Amor',
      duration: '1:05:18',
      scripture: 'Gálatas 4:7',
      youtubeId: 'cartabertacast_filho'
    },
    {
      id: 'e3',
      code: 'ELES',
      track: 'eles',
      title: 'Dele para Eles: Como Ser o Homem Segundo o Coração de Deus?',
      duration: '56:47',
      scripture: '1 Samuel 13:14 · 1 Ts 5:23',
      youtubeId: 'cartabertacast_eles1'
    },
    {
      id: 'e4',
      code: 'ELAS',
      track: 'elas',
      title: 'Dele para Elas: Religiosidade',
      duration: '1:03:48',
      scripture: 'Mateus 11:28-30',
      youtubeId: 'cartabertacast_elas1'
    },
    {
      id: 'e5',
      code: '#15',
      track: 'elas',
      title: 'PODCAST #15 — Falta de Perdão',
      duration: '1:18:28',
      scripture: 'Efésios 4:31-32',
      youtubeId: 'cartabertacast_15'
    },
    {
      id: 'e6',
      code: 'LIVE',
      track: 'vigilia',
      title: 'Live de Oração: Lucas 3 (Momentos até o Natal)',
      duration: '21:23',
      scripture: 'Lucas 3',
      youtubeId: 'cartabertacast_lucas3'
    }
  ],
  lives: [
    {
      id: 'lv1',
      track: 'vigilia',
      when: 'Sexta · 03:00 AM',
      title: 'Quarta Vigília: Buscando Deus na Madrugada (Lucas 4)',
      push: 'Quarta Vigília às 03h • Venha buscar a Deus conosco na madrugada.'
    },
    {
      id: 'lv2',
      track: 'casal',
      when: 'Quarta-feira · 12:00',
      title: 'Live de Oração no Lar (Meio-dia)',
      push: 'Pausa no meio do dia para orar pelo seu lar com Rai & Lu.'
    },
    {
      id: 'lv3',
      track: 'vigilia',
      when: 'Diário · Série Natal',
      title: 'Evangelho de Lucas: Momentos até a Véspera de Natal',
      push: 'Capítulo do dia liberado na Série Lucas até o Natal.'
    }
  ],
  notifications: [
    {
      id: 'nt1',
      kind: 'scheduled',
      audience: 'all',
      title: 'Live Programada: Quarta Vigília (03:00 AM)',
      body: 'Rai & Lu programaram “Buscando Deus na Madrugada — Lucas 4 e Quarta Vigília”. Ative seu lembrete suave!',
      when: 'Sexta · 03:00 AM',
      action: 'open_altar'
    },
    {
      id: 'nt2',
      kind: 'custom',
      audience: 'casal',
      title: 'Palavra no coração do Rai & da Lu ♥',
      body: '“Não pare de orar pela sua casa hoje! Separamos um Momento Diário especial sobre Eclesiastes 4:12.”',
      when: 'Ontem · 19:30',
      action: 'open_devotional'
    },
    {
      id: 'nt3',
      kind: 'live_now',
      audience: 'all',
      title: '🔴 Rai & Lu estão AO VIVO agora: Lucas 3',
      body: 'Momentos de oração e palavra até a véspera de Natal. Clique para entrar na transmissão!',
      when: '03 Dez · 12:00',
      action: 'open_youtube'
    }
  ],
  prayers: [
    {
      id: 'p1',
      author: 'Marcos (Anônimo)',
      category: 'Libertação',
      track: 'eles',
      content: 'Peço oração para permanecer firme no plano de 21 dias vencendo a pornografia. Quero honrar minha esposa e ser um homem segundo o coração de Deus.',
      status: 'pending',
      prayedByHosts: false,
      count: 0
    },
    {
      id: 'p2',
      author: 'Irmã Ana Paula',
      category: 'Casamento',
      track: 'casal',
      content: 'Peço oração para restaurar o diálogo e o respeito no meu casamento. Estamos começando a orar juntos em casa.',
      status: 'approved',
      prayedByHosts: true,
      count: 14
    },
    {
      id: 'p3',
      author: 'Família Oliveira',
      category: 'Filhos',
      track: 'vigilia',
      content: 'Orem por sabedoria na criação dos nossos dois filhos adolescentes e paz dentro de casa.',
      status: 'approved',
      prayedByHosts: false,
      count: 19
    }
  ]
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // fallback
  }
  return structuredClone(DEFAULT_STATE);
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
  renderAll();
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchPane(btn.dataset.pane));
  });

  document.getElementById('adminThemeBtn').addEventListener('click', toggleAdminTheme);
  renderAll();
});

function switchPane(pane) {
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.pane === pane));
  document.querySelectorAll('.view-pane').forEach(v => v.classList.remove('active'));
  document.getElementById(`pane-${pane}`).classList.add('active');
}

function toggleAdminTheme() {
  const html = document.documentElement;
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  document.getElementById('adminThemeBtn').textContent =
    next === 'dark' ? '☀️ Modo Pergaminho' : '🌙 Modo Quarta Vigília';
}

function renderAll() {
  // Counters
  const pendingCount = state.prayers.filter(p => p.status === 'pending').length;
  document.getElementById('navCountDev').textContent = state.devotionals.length;
  document.getElementById('navCountEp').textContent = state.episodes.length;
  document.getElementById('navCountLives').textContent = state.lives.length;
  const navNotifs = document.getElementById('navCountNotifs');
  if (navNotifs) navNotifs.textContent = (state.notifications || []).length;
  document.getElementById('navCountPrayers').textContent = state.prayers.length;

  document.getElementById('kpiDev').textContent = state.devotionals.length;
  document.getElementById('kpiEp').textContent = state.episodes.length;
  document.getElementById('kpiLives').textContent = state.lives.length;
  document.getElementById('kpiPending').textContent = pendingCount;

  // Live Status
  const liveBadge = document.getElementById('liveNowBadge');
  const liveBtn = document.getElementById('btnToggleLiveNow');
  if (state.isLiveNow) {
    liveBadge.textContent = '🔴 AO VIVO AGORA NO APP';
    liveBtn.textContent = '⏹ Encerrar Selo AO VIVO';
  } else {
    liveBadge.textContent = 'OFFLINE NO MOMENTO';
    liveBtn.textContent = '🔴 Ativar AO VIVO';
  }

  // Devotionals List
  const personaLabels = { eles: 'Dele para Eles · Rai', elas: 'Dele para Elas · Lu', casal: 'Casais · Rai & Lu' };
  document.getElementById('adminDevList').innerHTML = state.devotionals
    .map(
      d => `
      <div class="item-row">
        <div>
          <span class="pill ${d.persona}">${personaLabels[d.persona] || d.persona}</span>
          <h4>${d.title}</h4>
          <p><strong>${d.verseRef}</strong> · ${d.duration} · ${d.date}</p>
          <p style="margin-top:4px; font-style:italic;">${d.verseText}</p>
        </div>
        <button class="btn-danger" onclick="deleteDevotional('${d.id}')">Remover</button>
      </div>`
    )
    .join('');

  // Episodes List
  const trackNames = {
    eles: 'Dele para Eles',
    elas: 'Dele para Elas',
    casal: 'Juntos no Altar',
    vigilia: 'Oração & Bíblia'
  };
  document.getElementById('adminEpisodesList').innerHTML = state.episodes
    .map(
      ep => `
      <div class="item-row">
        <div>
          <span class="pill ${ep.track}">${ep.code} · ${trackNames[ep.track] || ep.track}</span>
          <h4>${ep.title}</h4>
          <p>${ep.duration} · ${ep.scripture || 'Palavra'} · YT: <code>${ep.youtubeId}</code></p>
        </div>
        <button class="btn-danger" onclick="deleteEpisode('${ep.id}')">Remover</button>
      </div>`
    )
    .join('');

  // Lives List
  document.getElementById('adminLivesList').innerHTML = state.lives
    .map(
      lv => `
      <div class="item-row">
        <div>
          <span class="pill ${lv.track}">${lv.when}</span>
          <h4>${lv.title}</h4>
          <p>Push: ${lv.push}</p>
        </div>
        <button class="btn-danger" onclick="deleteLive('${lv.id}')">Remover</button>
      </div>`
    )
    .join('');

  // Notifications History List
  const notifsEl = document.getElementById('adminNotifsList');
  if (notifsEl) {
    const kindMeta = {
      live_now: { cls: 'live', label: '🔴 Ao Vivo Agora' },
      scheduled: { cls: 'vigilia', label: '📅 Live Programada' },
      custom: { cls: 'casal', label: '✉️ Mensagem Livre' }
    };
    const audMeta = {
      all: 'Todos',
      eles: 'Homens (Rai)',
      elas: 'Mulheres (Lu)',
      casal: 'Casais',
      vigilia: 'Quarta Vigília'
    };
    notifsEl.innerHTML = (state.notifications || [])
      .map(n => {
        const km = kindMeta[n.kind] || kindMeta.custom;
        return `
        <div class="item-row">
          <div>
            <span class="pill ${km.cls}">${km.label}</span>
            <span class="pill eles" style="margin-left:4px;">${audMeta[n.audience] || n.audience}</span>
            <h4>${n.title}</h4>
            <p>${n.body}</p>
            <p style="margin-top:4px; font-size:11px; color:var(--text-muted);">Envio: ${n.when}</p>
          </div>
          <button class="btn-danger" onclick="deleteNotification('${n.id}')">Remover</button>
        </div>`;
      })
      .join('');
  }

  // Prayers Moderation List
  document.getElementById('adminPrayersList').innerHTML = state.prayers
    .map(
      p => `
      <div class="item-row" style="flex-direction:column;">
        <div style="display:flex; justify-content:space-between; width:100%; align-items:center; flex-wrap:wrap; gap:8px;">
          <div>
            <span class="pill ${p.track}">${p.category}</span>
            <span class="pill ${p.status === 'approved' ? 'vigilia' : 'live'}" style="margin-left:4px;">
              ${p.status === 'approved' ? '✓ Aprovado no Mural' : '⏳ Aguardando Moderação'}
            </span>
            ${p.prayedByHosts ? '<span class="pill casal" style="margin-left:4px;">♥ Rai &amp; Lu oraram</span>' : ''}
          </div>
          <strong style="font-size:12.5px;">${p.author} · 🙏 ${p.count}</strong>
        </div>
        <p style="font-size:13.5px; color:var(--text-primary);">${p.content}</p>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          ${
            p.status !== 'approved'
              ? `<button class="btn-primary" style="padding:7px 13px; font-size:12px;" onclick="approvePrayer('${p.id}')">✓ Aprovar no Mural</button>`
              : ''
          }
          <button class="btn-secondary" style="padding:7px 13px; font-size:12px;" onclick="toggleHostsPrayed('${p.id}')">
            ${p.prayedByHosts ? '♥ Selo Rai & Lu ativo' : '🙏 Marcar “Rai & Lu oraram por você ♥”'}
          </button>
          <button class="btn-danger" onclick="deletePrayer('${p.id}')">Arquivar</button>
        </div>
      </div>`
    )
    .join('');
}

// Actions
function toggleLiveStatus() {
  state.isLiveNow = !state.isLiveNow;
  if (state.isLiveNow) {
    state.notifications = state.notifications || [];
    state.notifications.unshift({
      id: 'nt_' + Date.now(),
      kind: 'live_now',
      audience: 'all',
      title: '🔴 Rai & Lu estão AO VIVO agora!',
      body: '“Antes de começarmos, vamos orar!” Toque para entrar na live do canal @cartabertacast agora.',
      when: 'Agora (Automático)',
      action: 'open_youtube'
    });
  }
  saveState();
  showToast(
    state.isLiveNow
      ? 'Selo AO VIVO ativado + notificação enviada a todos os celulares! 🔴'
      : 'Selo AO VIVO desativado.'
  );
}

function publishDevotional() {
  const title = document.getElementById('devTitleInput').value.trim();
  const verseRef = document.getElementById('devVerseRef').value.trim();
  const verseText = document.getElementById('devVerseText').value.trim();
  if (!title || !verseRef) {
    showToast('Preencha pelo menos o Título e a Referência Bíblica.');
    return;
  }
  state.devotionals.unshift({
    id: 'd_' + Date.now(),
    persona: document.getElementById('devPersona').value,
    date: document.getElementById('devDate').value || '2026-12-04',
    title,
    verseRef,
    verseText: verseText || '“Deus nosso centro ♥”',
    duration: document.getElementById('devDuration').value || '6 min',
    question: document.getElementById('devQuestionInput').value.trim()
  });
  document.getElementById('devTitleInput').value = '';
  document.getElementById('devVerseRef').value = '';
  document.getElementById('devVerseText').value = '';
  document.getElementById('devBodyInput').value = '';
  document.getElementById('devQuestionInput').value = '';
  saveState();
  showToast('Momento Diário publicado no app! ✨');
}

function deleteDevotional(id) {
  state.devotionals = state.devotionals.filter(x => x.id !== id);
  saveState();
  showToast('Devocional removido.');
}

function extractYoutubeId(url) {
  if (!url) return null;
  const patterns = [
    /[?&]v=([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /\/live\/([a-zA-Z0-9_-]{11})/,
    /\/shorts\/([a-zA-Z0-9_-]{11})/
  ];
  for (const rx of patterns) {
    const m = url.match(rx);
    if (m) return m[1];
  }
  return null;
}

function previewYoutubeUrl() {
  const url = document.getElementById('ytUrlInput').value.trim();
  const id = extractYoutubeId(url);
  const thumb = document.getElementById('ytThumbMini');
  const titleEl = document.getElementById('ytParsedTitle');
  const idEl = document.getElementById('ytParsedId');

  if (id) {
    thumb.innerHTML = `<img src="https://img.youtube.com/vi/${id}/mqdefault.jpg" alt="Miniatura YouTube" />`;
    titleEl.textContent = 'Vídeo do YouTube detectado com sucesso!';
    idEl.textContent = `Video ID: ${id} · Pronto para classificar na trilha.`;
  } else {
    thumb.textContent = 'YT';
    titleEl.textContent = 'Cole um link do YouTube acima';
    idEl.textContent = 'Aceita youtube.com/watch?v=..., youtu.be/..., /live/... ou /shorts/...';
  }
}

function addEpisodeToApp() {
  const title = document.getElementById('epTitleInput').value.trim();
  if (!title) {
    showToast('Informe o título do episódio.');
    return;
  }
  const ytId = extractYoutubeId(document.getElementById('ytUrlInput').value.trim()) || 'manual_' + Date.now().toString().slice(-4);
  state.episodes.unshift({
    id: 'e_' + Date.now(),
    code: document.getElementById('epCodeInput').value.trim() || '#NEW',
    track: document.getElementById('epTrackSelect').value,
    title,
    duration: document.getElementById('epDurationInput').value.trim() || '55:00',
    scripture: document.getElementById('epScriptureInput').value.trim() || 'Eclesiastes 4:12',
    youtubeId: ytId
  });
  document.getElementById('ytUrlInput').value = '';
  document.getElementById('epTitleInput').value = '';
  document.getElementById('epCodeInput').value = '';
  document.getElementById('epDurationInput').value = '';
  document.getElementById('epScriptureInput').value = '';
  document.getElementById('epChaptersInput').value = '';
  previewYoutubeUrl();
  saveState();
  showToast('Episódio organizado na trilha do app! 🎙️');
}

function deleteEpisode(id) {
  state.episodes = state.episodes.filter(x => x.id !== id);
  saveState();
  showToast('Episódio removido.');
}

function updatePushPreview() {
  document.getElementById('pushPreviewTime').textContent = document.getElementById('liveWhenInput').value || 'Agora';
  document.getElementById('pushPreviewTitle').textContent = document.getElementById('liveTitleInput').value || 'Carta Aberta';
  document.getElementById('pushPreviewBody').textContent = document.getElementById('livePushInput').value || '';
}

function addLiveSchedule() {
  const title = document.getElementById('liveTitleInput').value.trim();
  if (!title) return;
  const when = document.getElementById('liveWhenInput').value.trim() || 'Em breve';
  const push = document.getElementById('livePushInput').value.trim();
  state.lives.unshift({
    id: 'lv_' + Date.now(),
    track: document.getElementById('liveTypeSelect').value,
    when,
    title,
    push
  });
  // Dispara automaticamente a notificação de Live Programada para o histórico do app
  state.notifications = state.notifications || [];
  state.notifications.unshift({
    id: 'nt_' + Date.now(),
    kind: 'scheduled',
    audience: 'all',
    title: `📅 Live Programada: ${title}`,
    body: push || `Agendado para ${when}. Ative o lembrete suave no app!`,
    when: `${when} (Auto + Lembrete 15 min antes)`,
    action: 'open_altar'
  });
  saveState();
  showToast('Live agendada + notificação de programação criada automaticamente! 🕯️🔔');
}

function updateCustomNotifPreview() {
  const kind = document.getElementById('customNotifKind').value;
  const aud = document.getElementById('customNotifAudience').value;
  const audLabel = {
    all: 'TODOS',
    eles: 'HOMENS · RAI',
    elas: 'MULHERES · LU',
    casal: 'CASAIS',
    vigilia: 'QUARTA VIGÍLIA'
  }[aud];
  const icon = kind === 'live_now' ? '🔴' : kind === 'scheduled' ? '📅' : '✉️';
  document.getElementById('customPreviewTag').textContent = `${icon} CARTA ABERTA · ${audLabel}`;
  document.getElementById('customPreviewWhen').textContent =
    document.getElementById('customNotifSchedule').value || 'Agora';
  document.getElementById('customPreviewTitle').textContent =
    document.getElementById('customNotifTitle').value || 'Carta Aberta';
  document.getElementById('customPreviewBody').textContent =
    document.getElementById('customNotifBody').value || '';
}

function sendCustomNotification() {
  const title = document.getElementById('customNotifTitle').value.trim();
  const body = document.getElementById('customNotifBody').value.trim();
  if (!title || !body) {
    showToast('Preencha o título e a mensagem da notificação.');
    return;
  }
  state.notifications = state.notifications || [];
  state.notifications.unshift({
    id: 'nt_' + Date.now(),
    kind: document.getElementById('customNotifKind').value,
    audience: document.getElementById('customNotifAudience').value,
    title,
    body,
    when: document.getElementById('customNotifSchedule').value.trim() || 'Agora (Imediato)',
    action: document.getElementById('customNotifAction').value
  });
  saveState();
  showToast('Notificação criada e enviada com sucesso! 🔔');
}

function deleteNotification(id) {
  state.notifications = (state.notifications || []).filter(n => n.id !== id);
  saveState();
  showToast('Notificação removida do histórico.');
}

function deleteLive(id) {
  state.lives = state.lives.filter(x => x.id !== id);
  saveState();
  showToast('Agendamento removido.');
}

function approvePrayer(id) {
  const item = state.prayers.find(p => p.id === id);
  if (item) {
    item.status = 'approved';
    saveState();
    showToast('Pedido aprovado e publicado no Mural de Intercessão ✓');
  }
}

function toggleHostsPrayed(id) {
  const item = state.prayers.find(p => p.id === id);
  if (item) {
    item.prayedByHosts = !item.prayedByHosts;
    if (item.prayedByHosts) item.count += 1;
    saveState();
    showToast(item.prayedByHosts ? 'Selo “Rai & Lu oraram por você ♥” enviado!' : 'Selo removido.');
  }
}

function deletePrayer(id) {
  state.prayers = state.prayers.filter(p => p.id !== id);
  saveState();
  showToast('Pedido arquivado.');
}

function exportAppJson() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'carta-aberta-conteudo.json';
  a.click();
  URL.revokeObjectURL(a.href);
  showToast('Arquivo carta-aberta-conteudo.json exportado!');
}

function resetDemoData() {
  state = structuredClone(DEFAULT_STATE);
  saveState();
  showToast('Dados de demonstração restaurados.');
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('adminToast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
}
