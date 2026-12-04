/* ==========================================================================
   PAINEL ADMINISTRATIVO RAI & LU — INTEGRADO À API REAL DO CARTA ABERTA
   ========================================================================== */

const STORAGE_KEY = 'carta_aberta_admin_state_v3';
const PIN_STORAGE_KEY = 'carta_aberta_admin_pin';
const IS_LIVE_HTTP = typeof window !== 'undefined' && window.location.protocol.startsWith('http');
const API_BASE = IS_LIVE_HTTP ? window.location.origin : '';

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
    }
  ],
  notifications: [],
  prayers: [],
  testimonies: [],
  questions: [],
  polls: [],
  members: [],
  memberStats: { total: 0, homens: 0, mulheres: 0, casados: 0, whatsappOptIn: 0 }
};

let state = loadState();
let adminPin = sessionStorage.getItem(PIN_STORAGE_KEY) || '';
let apiConnected = false;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };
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

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function adminFetch(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'X-Admin-Pin': adminPin,
      ...(options.headers || {})
    }
  });
  if (res.status === 401) {
    apiConnected = false;
    updateApiPill('🔐 Informe o PIN');
    openPinModal('PIN necessário ou expirado.');
    throw new Error('Unauthorized');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Erro na API');
  return data;
}

function updateApiPill(text) {
  const el = document.getElementById('apiStatusPill');
  if (el) el.textContent = text;
}

function openPinModal(errText = '') {
  const overlay = document.getElementById('pinOverlay');
  const errEl = document.getElementById('pinErrorMsg');
  if (errEl) errEl.textContent = errText;
  if (overlay) overlay.classList.add('open');
  const input = document.getElementById('adminPinInput');
  if (input) setTimeout(() => input.focus(), 60);
}

function closePinModal() {
  const overlay = document.getElementById('pinOverlay');
  if (overlay) overlay.classList.remove('open');
}

async function submitAdminPin() {
  const input = document.getElementById('adminPinInput');
  const errEl = document.getElementById('pinErrorMsg');
  const pin = (input?.value || '').trim();
  if (!pin) {
    if (errEl) errEl.textContent = 'Digite o PIN administrativo.';
    return;
  }
  try {
    const res = await fetch(`${API_BASE}/api/admin/auth`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pin })
    });
    if (!res.ok) {
      if (errEl) errEl.textContent = 'PIN incorreto. Tente novamente.';
      return;
    }
    adminPin = pin;
    sessionStorage.setItem(PIN_STORAGE_KEY, pin);
    closePinModal();
    await syncFromServer();
    await loadMembersFromServer();
    showToast('Conectado ao servidor Carta Aberta! ✨');
  } catch {
    if (errEl) errEl.textContent = 'Não foi possível validar o PIN agora.';
  }
}

async function syncFromServer() {
  if (!IS_LIVE_HTTP) {
    updateApiPill('🟡 Modo Local (file://)');
    renderAll();
    return;
  }
  if (!adminPin) {
    openPinModal('');
    return;
  }
  try {
    const data = await adminFetch('/api/admin/overview');
    apiConnected = true;
    updateApiPill('🟢 Conectado à API ao vivo');
    state.isLiveNow = Boolean(data.liveOverride?.isLive);
    state.notifications = data.notifications || [];
    state.prayers = (data.prayers || []).filter(p => p.status !== 'archived');
    state.testimonies = (data.testimonies || []).filter(t => t.status !== 'archived');
    state.questions = (data.questions || []).filter(q => q.status !== 'archived');
    state.polls = data.polls || [];
    state.memberStats = data.memberStats || state.memberStats;
    saveState();
  } catch {
    // já tratado em adminFetch
  }
}

async function loadMembersFromServer() {
  if (!IS_LIVE_HTTP || !adminPin) return;
  const params = new URLSearchParams();
  const gender = document.getElementById('filterGender')?.value || '';
  const marital = document.getElementById('filterMarital')?.value || '';
  const waOnly = document.getElementById('filterWaOptIn')?.checked ? 'true' : '';
  const q = document.getElementById('filterMemberQuery')?.value.trim() || '';
  if (gender) params.set('gender', gender);
  if (marital) params.set('maritalStatus', marital);
  if (waOnly) params.set('whatsappOptIn', 'true');
  if (q) params.set('q', q);

  try {
    const data = await adminFetch(`/api/admin/members?${params.toString()}`);
    state.members = data.members || [];
    renderMembersTable();
  } catch {
    // ignore
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchPane(btn.dataset.pane));
  });
  document.getElementById('adminThemeBtn').addEventListener('click', toggleAdminTheme);
  renderAll();

  if (IS_LIVE_HTTP) {
    if (adminPin) {
      syncFromServer().then(() => loadMembersFromServer());
    } else {
      openPinModal('');
    }
  } else {
    updateApiPill('🟡 Modo Local (Demo)');
  }
});

function switchPane(pane) {
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.pane === pane));
  document.querySelectorAll('.view-pane').forEach(v => v.classList.remove('active'));
  const target = document.getElementById(`pane-${pane}`);
  if (target) target.classList.add('active');
  if (pane === 'members') loadMembersFromServer();
}

function toggleAdminTheme() {
  const html = document.documentElement;
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  document.getElementById('adminThemeBtn').textContent =
    next === 'dark' ? '☀️ Modo Pergaminho' : '🌙 Modo Quarta Vigília';
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = String(val);
}

function renderAll() {
  const pendingCount = (state.prayers || []).filter(p => p.status === 'pending').length;
  setText('navCountDev', state.devotionals.length);
  setText('navCountEp', state.episodes.length);
  setText('navCountLives', state.lives.length);
  setText('navCountNotifs', (state.notifications || []).length);
  setText('navCountPrayers', (state.prayers || []).length);
  setText('navCountMembers', state.memberStats?.total || (state.members || []).length);
  setText('navCountQuestions', (state.questions || []).length);
  setText('navCountTestimonies', (state.testimonies || []).length);
  setText('navCountPolls', (state.polls || []).length);

  setText('kpiDev', state.devotionals.length);
  setText('kpiEp', state.episodes.length);
  setText('kpiLives', state.lives.length);
  setText('kpiPending', pendingCount);

  setText('kpiMemTotal', state.memberStats?.total || 0);
  setText('kpiMemHomens', state.memberStats?.homens || 0);
  setText('kpiMemMulheres', state.memberStats?.mulheres || 0);
  setText('kpiMemWa', state.memberStats?.whatsappOptIn || 0);

  // Live Status
  const liveBadge = document.getElementById('liveNowBadge');
  const liveBtn = document.getElementById('btnToggleLiveNow');
  if (liveBadge && liveBtn) {
    if (state.isLiveNow) {
      liveBadge.textContent = '🔴 AO VIVO AGORA NO APP';
      liveBtn.textContent = '⏹ Encerrar Selo AO VIVO';
    } else {
      liveBadge.textContent = 'OFFLINE NO MOMENTO';
      liveBtn.textContent = '🔴 Ativar AO VIVO';
    }
  }

  // Devotionals List
  const personaLabels = { eles: 'Dele para Eles · Rai', elas: 'Dele para Elas · Lu', casal: 'Casais · Rai & Lu' };
  document.getElementById('adminDevList').innerHTML = state.devotionals
    .map(
      d => `
      <div class="item-row">
        <div>
          <span class="pill ${d.persona}">${personaLabels[d.persona] || d.persona}</span>
          <h4>${escapeHtml(d.title)}</h4>
          <p><strong>${escapeHtml(d.verseRef)}</strong> · ${escapeHtml(d.duration)} · ${escapeHtml(d.date)}</p>
          <p style="margin-top:4px; font-style:italic;">${escapeHtml(d.verseText)}</p>
        </div>
        <button class="btn-danger" onclick="deleteDevotional('${d.id}')">Remover</button>
      </div>`
    )
    .join('');

  // Episodes List
  const trackNames = { eles: 'Dele para Eles', elas: 'Dele para Elas', casal: 'Juntos no Altar', vigilia: 'Oração & Bíblia' };
  document.getElementById('adminEpisodesList').innerHTML = state.episodes
    .map(
      ep => `
      <div class="item-row">
        <div>
          <span class="pill ${ep.track}">${escapeHtml(ep.code)} · ${trackNames[ep.track] || ep.track}</span>
          <h4>${escapeHtml(ep.title)}</h4>
          <p>${escapeHtml(ep.duration)} · ${escapeHtml(ep.scripture || 'Palavra')} · YT: <code>${escapeHtml(ep.youtubeId)}</code></p>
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
          <span class="pill ${lv.track}">${escapeHtml(lv.when)}</span>
          <h4>${escapeHtml(lv.title)}</h4>
          <p>Push: ${escapeHtml(lv.push)}</p>
        </div>
        <button class="btn-danger" onclick="deleteLive('${lv.id}')">Remover</button>
      </div>`
    )
    .join('');

  // Notifications History
  const notifsEl = document.getElementById('adminNotifsList');
  if (notifsEl) {
    const kindMeta = {
      live_now: { cls: 'live', label: '🔴 Ao Vivo Agora' },
      scheduled: { cls: 'vigilia', label: '📅 Live Programada' },
      custom: { cls: 'casal', label: '✉️ Mensagem Livre' }
    };
    const audMeta = { all: 'Todos', eles: 'Homens (Rai)', elas: 'Mulheres (Lu)', casal: 'Casais', vigilia: 'Quarta Vigília' };
    notifsEl.innerHTML = (state.notifications || [])
      .map(n => {
        const km = kindMeta[n.kind] || kindMeta.custom;
        return `
        <div class="item-row">
          <div>
            <span class="pill ${km.cls}">${km.label}</span>
            <span class="pill eles" style="margin-left:4px;">${audMeta[n.audience] || n.audience}</span>
            <h4>${escapeHtml(n.title)}</h4>
            <p>${escapeHtml(n.body)}</p>
          </div>
          <button class="btn-danger" onclick="deleteNotification('${n.id}')">Remover</button>
        </div>`;
      })
      .join('') || '<p style="color:var(--text-muted);">Nenhuma notificação enviada ainda.</p>';
  }

  // Prayers List
  document.getElementById('adminPrayersList').innerHTML = (state.prayers || [])
    .map(
      p => `
      <div class="item-row" style="flex-direction:column;">
        <div style="display:flex; justify-content:space-between; width:100%; align-items:center; flex-wrap:wrap; gap:8px;">
          <div>
            <span class="pill ${p.track || 'vigilia'}">${escapeHtml(p.tag || p.category || 'Oração')}</span>
            <span class="pill ${p.status === 'approved' ? 'vigilia' : 'live'}" style="margin-left:4px;">
              ${p.status === 'approved' ? '✓ No Mural' : '⏳ Pendente'}
            </span>
            ${p.prayedByHosts ? '<span class="pill casal" style="margin-left:4px;">♥ Rai &amp; Lu oraram</span>' : ''}
          </div>
          <strong style="font-size:12.5px;">${escapeHtml(p.author)} · 🙏 ${p.count || 0}</strong>
        </div>
        <p style="font-size:13.5px; color:var(--text-primary);">${escapeHtml(p.text || p.content)}</p>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          ${p.status !== 'approved' ? `<button class="btn-primary" style="padding:7px 13px; font-size:12px;" onclick="approvePrayer('${p.id}')">✓ Aprovar</button>` : ''}
          <button class="btn-secondary" style="padding:7px 13px; font-size:12px;" onclick="toggleHostsPrayed('${p.id}')">
            ${p.prayedByHosts ? '♥ Selo Rai & Lu ativo' : '🙏 Marcar “Rai & Lu oraram por você ♥”'}
          </button>
          <button class="btn-danger" onclick="deletePrayer('${p.id}')">Arquivar</button>
        </div>
      </div>`
    )
    .join('') || '<p style="color:var(--text-muted);">Nenhum pedido no mural ainda.</p>';

  // Questions List
  const qEl = document.getElementById('adminQuestionsList');
  if (qEl) {
    const catNames = { eles: '👨 Homens (Rai)', elas: '👩 Mulheres (Lu)', casal: '💑 Casais' };
    const statusMap = { open: 'Recebida', selected: '🎙️ Escolhida p/ o Cast', answered: '✓ Respondida' };
    qEl.innerHTML = (state.questions || [])
      .map(
        q => `
        <div class="item-row" style="flex-direction:column;">
          <div style="display:flex; justify-content:space-between; width:100%; flex-wrap:wrap; gap:8px;">
            <div>
              <span class="pill ${q.category || 'casal'}">${catNames[q.category] || 'Casal'}</span>
              <span class="pill vigilia" style="margin-left:4px;">${statusMap[q.status] || 'Recebida'}</span>
            </div>
            <strong style="font-size:12px;">${escapeHtml(q.isAnonymous ? 'Anônimo' : q.author)}</strong>
          </div>
          <p style="font-size:14px; color:var(--text-primary);">${escapeHtml(q.text)}</p>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn-primary" style="padding:6px 12px; font-size:12px;" onclick="updateQuestionStatus('${q.id}', 'selected')">🎙️ Escolher p/ Episódio</button>
            <button class="btn-secondary" style="padding:6px 12px; font-size:12px;" onclick="updateQuestionStatus('${q.id}', 'answered')">✓ Marcar Respondida</button>
            <button class="btn-danger" onclick="updateQuestionStatus('${q.id}', 'archived')">Arquivar</button>
          </div>
        </div>`
      )
      .join('') || '<p style="color:var(--text-muted);">Nenhuma pergunta na caixinha ainda.</p>';
  }

  // Testimonies List
  const tEl = document.getElementById('adminTestimoniesList');
  if (tEl) {
    tEl.innerHTML = (state.testimonies || [])
      .map(
        t => `
        <div class="item-row" style="flex-direction:column;">
          <div style="display:flex; justify-content:space-between; width:100%; flex-wrap:wrap; gap:8px;">
            <div>
              <strong>${escapeHtml(t.author)}</strong>
              ${t.featuredByHosts ? '<span class="pill casal" style="margin-left:6px;">♥ Destaque Rai & Lu</span>' : ''}
            </div>
            <span style="font-size:12px; color:var(--text-muted);">🙏 ${t.amens || 0} améns</span>
          </div>
          <p style="font-size:13.5px; color:var(--text-primary);">${escapeHtml(t.text)}</p>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn-secondary" style="padding:6px 12px; font-size:12px;" onclick="toggleTestimonyFeature('${t.id}', ${!t.featuredByHosts})">
              ${t.featuredByHosts ? '♥ Remover Destaque' : '✨ Destacar (Rai & Lu)'}
            </button>
            <button class="btn-danger" onclick="archiveTestimony('${t.id}')">Arquivar</button>
          </div>
        </div>`
      )
      .join('') || '<p style="color:var(--text-muted);">Nenhum testemunho ainda.</p>';
  }

  // Polls List
  const pEl = document.getElementById('adminPollsList');
  if (pEl) {
    pEl.innerHTML = (state.polls || [])
      .map(poll => {
        const total = (poll.options || []).reduce((acc, o) => acc + (o.votes || 0), 0);
        const bars = (poll.options || [])
          .map(o => {
            const pct = total > 0 ? Math.round(((o.votes || 0) / total) * 100) : 0;
            return `
            <div style="margin-bottom:8px;">
              <div style="display:flex; justify-content:space-between; font-size:12.5px;">
                <span>${escapeHtml(o.label)}</span>
                <strong>${o.votes || 0} (${pct}%)</strong>
              </div>
              <div class="poll-bar-wrap"><div class="poll-bar-inner" style="width:${pct}%"></div></div>
            </div>`;
          })
          .join('');
        return `
        <div class="item-row" style="flex-direction:column;">
          <div style="display:flex; justify-content:space-between; width:100%; align-items:center;">
            <span class="pill ${poll.active ? 'vigilia' : 'live'}">${poll.active ? '🟢 Ativa na Home' : 'Encerrada'}</span>
            <span style="font-size:12px; color:var(--text-muted);">${total} votos</span>
          </div>
          <h4 style="margin:8px 0;">${escapeHtml(poll.question)}</h4>
          <div style="width:100%;">${bars}</div>
          <button class="btn-secondary" style="padding:6px 12px; font-size:12px;" onclick="togglePollActive('${poll.id}')">
            ${poll.active ? '⏹ Encerrar Enquete' : '▶ Reativar'}
          </button>
        </div>`;
      })
      .join('') || '<p style="color:var(--text-muted);">Nenhuma enquete criada ainda.</p>';
  }

  renderMembersTable();
}

function renderMembersTable() {
  const tbody = document.getElementById('adminMembersBody');
  if (!tbody) return;
  const members = state.members || [];
  if (members.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:var(--text-muted); padding:20px;">Nenhum membro encontrado para este filtro.</td></tr>`;
    return;
  }
  const genderLabels = { masculino: '👨 Masculino', feminino: '👩 Feminino', '': '—' };
  const maritalLabels = { solteiro: 'Solteiro(a)', noivo: 'Noivo(a)', casado: '💑 Casado(a)', '': '—' };
  tbody.innerHTML = members
    .map(m => {
      const initials = (m.name || 'CA').split(' ').slice(0, 2).map(w => w[0]?.toUpperCase() || '').join('');
      const avatarHtml = m.avatarUrl
        ? `<img class="member-avatar" src="${escapeHtml(m.avatarUrl)}" alt="" />`
        : `<span class="member-avatar">${escapeHtml(initials || 'CA')}</span>`;
      const waBadge = m.whatsapp
        ? `${escapeHtml(m.whatsapp)} ${m.whatsappOptIn ? '<span class="pill vigilia" style="margin-left:4px;">Opt-in</span>' : '<span class="pill live" style="margin-left:4px;">Sem opt-in</span>'}`
        : '<span style="color:var(--text-muted);">Não informado</span>';
      return `
      <tr>
        <td>
          <div class="member-cell">
            ${avatarHtml}
            <div>
              <strong>${escapeHtml(m.name)}</strong><br/>
              <small style="color:var(--text-muted);">${escapeHtml(m.email)}</small>
            </div>
          </div>
        </td>
        <td>${genderLabels[m.gender || ''] || '—'}</td>
        <td>${maritalLabels[m.maritalStatus || ''] || '—'}</td>
        <td>${waBadge}</td>
        <td>${escapeHtml(m.city || '—')}</td>
        <td>${escapeHtml((m.createdAt || '').slice(0, 10))}</td>
      </tr>`;
    })
    .join('');
}

// ==================== AÇÕES CONECTADAS À API ====================
async function toggleLiveStatus() {
  const next = !state.isLiveNow;
  if (apiConnected) {
    try {
      const res = await adminFetch('/api/admin/live-toggle', {
        method: 'POST',
        body: JSON.stringify({ isLive: next })
      });
      state.isLiveNow = Boolean(res.liveOverride?.isLive);
      if (res.notifications) state.notifications = res.notifications;
      saveState();
      showToast(state.isLiveNow ? '🔴 AO VIVO ativado para todos os celulares!' : 'Selo AO VIVO encerrado.');
      return;
    } catch {
      return;
    }
  }
  state.isLiveNow = next;
  saveState();
  showToast(state.isLiveNow ? 'Selo AO VIVO ativado! 🔴' : 'Selo AO VIVO desativado.');
}

async function sendCustomNotification() {
  const title = document.getElementById('customNotifTitle').value.trim();
  const body = document.getElementById('customNotifBody').value.trim();
  if (!title || !body) {
    showToast('Preencha o título e a mensagem da notificação.');
    return;
  }
  const payload = {
    kind: document.getElementById('customNotifKind').value,
    audience: document.getElementById('customNotifAudience').value,
    title,
    body,
    scheduledFor: document.getElementById('customNotifSchedule').value.trim(),
    actionType: document.getElementById('customNotifAction').value
  };
  if (apiConnected) {
    try {
      const res = await adminFetch('/api/admin/notifications', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      if (res.notification) state.notifications.unshift(res.notification);
      saveState();
      showToast('Notificação publicada ao vivo no aplicativo! 🔔');
      return;
    } catch {
      return;
    }
  }
  state.notifications.unshift({ id: 'nt_' + Date.now(), ...payload });
  saveState();
  showToast('Notificação salva!');
}

async function deleteNotification(id) {
  if (apiConnected) {
    await adminFetch(`/api/admin/notifications/${encodeURIComponent(id)}`, { method: 'DELETE' }).catch(() => {});
  }
  state.notifications = (state.notifications || []).filter(n => n.id !== id);
  saveState();
  showToast('Notificação removida.');
}

async function approvePrayer(id) {
  if (apiConnected) {
    await adminFetch(`/api/admin/prayers/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: 'approved' })
    }).catch(() => {});
  }
  const item = state.prayers.find(p => p.id === id);
  if (item) item.status = 'approved';
  saveState();
  showToast('Pedido aprovado no Mural ✓');
}

async function toggleHostsPrayed(id) {
  const item = state.prayers.find(p => p.id === id);
  if (!item) return;
  const nextVal = !item.prayedByHosts;
  if (apiConnected) {
    await adminFetch(`/api/admin/prayers/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify({ prayedByHosts: nextVal })
    }).catch(() => {});
  }
  item.prayedByHosts = nextVal;
  if (nextVal) item.count = (item.count || 0) + 1;
  saveState();
  showToast(nextVal ? 'Selo “Rai & Lu oraram por você ♥” enviado ao app!' : 'Selo removido.');
}

async function deletePrayer(id) {
  if (apiConnected) {
    await adminFetch(`/api/admin/prayers/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: 'archived' })
    }).catch(() => {});
  }
  state.prayers = state.prayers.filter(p => p.id !== id);
  saveState();
  showToast('Pedido arquivado.');
}

async function updateQuestionStatus(id, status) {
  if (apiConnected) {
    await adminFetch(`/api/admin/questions/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    }).catch(() => {});
  }
  if (status === 'archived') {
    state.questions = state.questions.filter(q => q.id !== id);
  } else {
    const q = state.questions.find(x => x.id === id);
    if (q) q.status = status;
  }
  saveState();
  showToast('Status da pergunta atualizado! 💬');
}

async function toggleTestimonyFeature(id, featuredByHosts) {
  if (apiConnected) {
    await adminFetch(`/api/admin/testimonies/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify({ featuredByHosts })
    }).catch(() => {});
  }
  const t = state.testimonies.find(x => x.id === id);
  if (t) t.featuredByHosts = featuredByHosts;
  saveState();
  showToast(featuredByHosts ? 'Testemunho destacado ♥' : 'Destaque removido.');
}

async function archiveTestimony(id) {
  if (apiConnected) {
    await adminFetch(`/api/admin/testimonies/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: 'archived' })
    }).catch(() => {});
  }
  state.testimonies = state.testimonies.filter(t => t.id !== id);
  saveState();
  showToast('Testemunho arquivado.');
}

async function publishPoll() {
  const question = document.getElementById('pollQuestionInput').value.trim();
  const options = [
    document.getElementById('pollOpt1').value.trim(),
    document.getElementById('pollOpt2').value.trim(),
    document.getElementById('pollOpt3').value.trim()
  ].filter(Boolean);

  if (!question || options.length < 2) {
    showToast('Preencha a pergunta e pelo menos 2 opções.');
    return;
  }
  if (apiConnected) {
    try {
      const res = await adminFetch('/api/admin/polls', {
        method: 'POST',
        body: JSON.stringify({ question, options })
      });
      state.polls.forEach(p => { p.active = false; });
      if (res.poll) state.polls.unshift(res.poll);
      document.getElementById('pollQuestionInput').value = '';
      document.getElementById('pollOpt1').value = '';
      document.getElementById('pollOpt2').value = '';
      document.getElementById('pollOpt3').value = '';
      saveState();
      showToast('Enquete publicada na Home de todos os usuários! 📊');
      return;
    } catch {
      return;
    }
  }
  showToast('Conecte-se à API para publicar enquetes ao vivo.');
}

async function togglePollActive(id) {
  if (apiConnected) {
    const res = await adminFetch(`/api/admin/polls/${encodeURIComponent(id)}/close`, {
      method: 'PATCH',
      body: JSON.stringify({})
    }).catch(() => null);
    if (res?.poll) {
      const target = state.polls.find(p => p.id === id);
      if (target) target.active = res.poll.active;
      saveState();
      showToast(res.poll.active ? 'Enquete reativada!' : 'Enquete encerrada.');
    }
  }
}

function copyFilteredWhatsApps() {
  const list = (state.members || [])
    .filter(m => m.whatsapp && m.whatsappOptIn !== false)
    .map(m => `${m.name}: ${m.whatsapp}`);
  if (list.length === 0) {
    showToast('Nenhum WhatsApp autorizado encontrado neste filtro.');
    return;
  }
  navigator.clipboard?.writeText(list.join('\n')).then(
    () => showToast(`${list.length} contatos de WhatsApp copiados! 📋`),
    () => showToast('Não foi possível copiar automaticamente.')
  );
}

function exportMembersCsv() {
  if (!IS_LIVE_HTTP || !adminPin) {
    showToast('Faça login com o PIN no servidor para exportar CSV.');
    return;
  }
  const params = new URLSearchParams();
  params.set('pin', adminPin);
  const gender = document.getElementById('filterGender')?.value || '';
  const marital = document.getElementById('filterMarital')?.value || '';
  const waOnly = document.getElementById('filterWaOptIn')?.checked ? 'true' : '';
  const q = document.getElementById('filterMemberQuery')?.value.trim() || '';
  if (gender) params.set('gender', gender);
  if (marital) params.set('maritalStatus', marital);
  if (waOnly) params.set('whatsappOptIn', 'true');
  if (q) params.set('q', q);

  window.open(`${API_BASE}/api/admin/members/export.csv?${params.toString()}`, '_blank');
  showToast('Download do CSV iniciado! ⬇');
}

// ==================== AÇÕES EDITORIAIS LOCAIS ====================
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
  ['devTitleInput', 'devVerseRef', 'devVerseText', 'devBodyInput', 'devQuestionInput'].forEach(id => {
    document.getElementById(id).value = '';
  });
  saveState();
  showToast('Momento Diário publicado! ✨');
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
  ['ytUrlInput', 'epTitleInput', 'epCodeInput', 'epDurationInput', 'epScriptureInput', 'epChaptersInput'].forEach(id => {
    document.getElementById(id).value = '';
  });
  previewYoutubeUrl();
  saveState();
  showToast('Episódio organizado na trilha! 🎙️');
}

function deleteEpisode(id) {
  state.episodes = state.episodes.filter(x => x.id !== id);
  saveState();
  showToast('Episódio removido.');
}

function updatePushPreview() {
  setText('pushPreviewTime', document.getElementById('liveWhenInput').value || 'Agora');
  setText('pushPreviewTitle', document.getElementById('liveTitleInput').value || 'Carta Aberta');
  setText('pushPreviewBody', document.getElementById('livePushInput').value || '');
}

async function addLiveSchedule() {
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
  if (apiConnected) {
    await adminFetch('/api/admin/notifications', {
      method: 'POST',
      body: JSON.stringify({
        kind: 'scheduled',
        audience: 'all',
        title: `📅 Live Programada: ${title}`,
        body: push || `Agendado para ${when}. Ative o lembrete suave no app!`,
        scheduledFor: when,
        actionType: 'open_altar'
      })
    }).then(r => { if (r.notification) state.notifications.unshift(r.notification); }).catch(() => {});
  }
  saveState();
  showToast('Live agendada + notificação enviada ao app! 🕯️🔔');
}

function deleteLive(id) {
  state.lives = state.lives.filter(x => x.id !== id);
  saveState();
  showToast('Agendamento removido.');
}

function updateCustomNotifPreview() {
  const kind = document.getElementById('customNotifKind').value;
  const aud = document.getElementById('customNotifAudience').value;
  const audLabel = { all: 'TODOS', eles: 'HOMENS · RAI', elas: 'MULHERES · LU', casal: 'CASAIS', vigilia: 'QUARTA VIGÍLIA' }[aud];
  const icon = kind === 'live_now' ? '🔴' : kind === 'scheduled' ? '📅' : '✉️';
  setText('customPreviewTag', `${icon} CARTA ABERTA · ${audLabel}`);
  setText('customPreviewWhen', document.getElementById('customNotifSchedule').value || 'Agora');
  setText('customPreviewTitle', document.getElementById('customNotifTitle').value || 'Carta Aberta');
  setText('customPreviewBody', document.getElementById('customNotifBody').value || '');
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
  if (apiConnected) syncFromServer();
  showToast('Dados sincronizados.');
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('adminToast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}
