require('dotenv').config();
const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');

const app = express();
const PORT = Number(process.env.PORT || 4000);
const HOST = process.env.HOST || '127.0.0.1';
const APP_PUBLIC_URL = (process.env.APP_PUBLIC_URL || 'http://76.13.174.70').replace(/\/+$/, '');
const JWT_SECRET = process.env.JWT_SECRET || 'carta-aberta-dev-secret-change-in-prod';
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'auth-store.json');
const APP_DATA_FILE = path.join(DATA_DIR, 'app-data.json');
const ADMIN_PIN = (process.env.ADMIN_PIN || 'carta412').trim();

app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '4mb' }));

// ============================================================================
// PERSISTÊNCIA SEGURA (JSON ATÔMICO EM DISCO)
// ============================================================================
function ensureStore() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ users: [], resetTokens: [] }, null, 2), 'utf8');
  }
}

function readStore() {
  ensureStore();
  try {
    return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
  } catch {
    return { users: [], resetTokens: [] };
  }
}

function writeStore(data) {
  ensureStore();
  const tmp = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmp, DB_FILE);
}

// ============================================================================
// PERSISTÊNCIA DOS DADOS DA COMUNIDADE E PROGRESSO (app-data.json)
// ============================================================================
function createInitialAppData() {
  const now = new Date().toISOString();
  return {
    liveOverride: {
      isLive: false,
      title: 'Live de Oração: Buscando Deus na Madrugada — Lucas 4',
      url: 'https://www.youtube.com/@cartabertacast/streams',
      updatedAt: null,
    },
    notifications: [
      {
        id: 'nt-seed-1',
        kind: 'scheduled',
        audience: 'all',
        title: '📅 Quarta Vigília programada — 03:00 AM',
        body: 'Rai & Lu estarão buscando a Deus na madrugada. Ative seu lembrete suave e ore conosco!',
        createdAtLabel: 'Hoje',
        actionLabel: 'Abrir Altar',
        actionType: 'open_altar',
        actionTarget: 'vigilia',
        createdAt: now,
      },
      {
        id: 'nt-seed-2',
        kind: 'custom',
        audience: 'all',
        title: 'Palavra no coração do Rai & da Lu ♥',
        body: '“O cordão de três dobras não se rebenta com facilidade.” Reserve 5 minutos hoje para a Palavra à mesa.',
        createdAtLabel: 'Ontem',
        actionLabel: 'Ler Palavra de Hoje',
        actionType: 'open_devotional',
        createdAt: now,
      },
    ],
    prayers: [
      {
        id: 'pr-seed-1',
        author: 'Irmã Ana Paula',
        tag: 'Casamento',
        track: 'casal',
        text: 'Peço oração para restaurar o diálogo e o respeito no nosso lar. Começamos a orar juntos à mesa nesta semana.',
        count: 14,
        prayedByUserIds: [],
        status: 'approved',
        prayedByHosts: true,
        createdAt: now,
      },
      {
        id: 'pr-seed-2',
        author: 'Família Oliveira',
        tag: 'Filhos',
        track: 'vigilia',
        text: 'Orem por sabedoria na criação dos nossos filhos e paz dentro da nossa casa.',
        count: 19,
        prayedByUserIds: [],
        status: 'approved',
        prayedByHosts: false,
        createdAt: now,
      },
      {
        id: 'pr-seed-3',
        author: 'Anônimo',
        tag: 'Firmeza',
        track: 'eles',
        text: 'Peço oração para permanecer firme no plano de 21 dias e ser um homem segundo o coração de Deus.',
        count: 11,
        prayedByUserIds: [],
        status: 'approved',
        prayedByHosts: true,
        createdAt: now,
      },
    ],
    testimonies: [
      {
        id: 'ts-seed-1',
        author: 'Camila & Rodrigo',
        text: 'Depois do episódio Juntos no Altar, voltamos a orar de mãos dadas toda noite antes de dormir. A paz voltou para a nossa casa! Deus seja louvado.',
        status: 'approved',
        featuredByHosts: true,
        amens: 27,
        amenUserIds: [],
        createdAt: now,
      },
      {
        id: 'ts-seed-2',
        author: 'Rafael S.',
        text: 'A série Dele para Eles abriu meus olhos sobre liderança com serviço e mansidão. Hoje consigo ouvir minha esposa sem me defender o tempo todo.',
        status: 'approved',
        featuredByHosts: false,
        amens: 18,
        amenUserIds: [],
        createdAt: now,
      },
    ],
    questions: [
      {
        id: 'q-seed-1',
        author: 'Juliana M.',
        category: 'casal',
        text: 'Como começar o devocional em casa quando um dos cônjuges ainda tem vergonha de orar em voz alta?',
        isAnonymous: false,
        status: 'selected',
        createdAt: now,
      },
      {
        id: 'q-seed-2',
        author: 'Anônimo',
        category: 'eles',
        text: 'Rai, como manter disciplina na oração e leitura bíblica trabalhando mais de 10 horas por dia?',
        isAnonymous: true,
        status: 'open',
        createdAt: now,
      },
    ],
    polls: [
      {
        id: 'poll-seed-1',
        question: 'Qual tema você mais quer no próximo Carta Aberta Cast?',
        active: true,
        options: [
          { id: 'opt1', label: 'Finanças e sabedoria no casamento', votes: 19 },
          { id: 'opt2', label: 'Como vencer a ansiedade à luz da Bíblia', votes: 28 },
          { id: 'opt3', label: 'Criação de filhos e altar no lar', votes: 15 },
        ],
        votedIds: [],
        createdAt: now,
      },
    ],
    couples: [],
    userProgress: {},
  };
}

function ensureAppData() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(APP_DATA_FILE)) {
    fs.writeFileSync(APP_DATA_FILE, JSON.stringify(createInitialAppData(), null, 2), 'utf8');
  }
}

function readAppData() {
  ensureAppData();
  try {
    const parsed = JSON.parse(fs.readFileSync(APP_DATA_FILE, 'utf8'));
    return { ...createInitialAppData(), ...parsed };
  } catch {
    return createInitialAppData();
  }
}

function writeAppData(data) {
  ensureAppData();
  const tmp = `${APP_DATA_FILE}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmp, APP_DATA_FILE);
}

function getAuthPayload(req) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
  return token ? verifyJwt(token) : null;
}

function requireAdminPin(req, res, next) {
  const provided = String(req.headers['x-admin-pin'] || req.query.pin || '').trim();
  if (!provided || provided !== ADMIN_PIN) {
    return res.status(401).json({ error: 'PIN administrativo inválido.' });
  }
  return next();
}

function formatRelativeLabel(iso) {
  try {
    const diffMs = Date.now() - new Date(iso).getTime();
    const mins = Math.floor(diffMs / 60000);
    if (mins < 2) return 'Agora mesmo';
    if (mins < 60) return `Há ${mins} min`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `Há ${hours}h`;
    const days = Math.floor(hours / 24);
    if (days === 1) return 'Ontem';
    return `${days} dias atrás`;
  } catch {
    return 'Recente';
  }
}

// ============================================================================
// CRIPTOGRAFIA DE SENHAS (scrypt) E JWT (HMAC-SHA256)
// ============================================================================
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, key] = storedHash.split(':');
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(key, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

function base64UrlEncode(input) {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function signJwt(payload, expiresInSeconds = 60 * 60 * 24 * 30) {
  const header = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const now = Math.floor(Date.now() / 1000);
  const body = base64UrlEncode(JSON.stringify({ ...payload, iat: now, exp: now + expiresInSeconds }));
  const sig = crypto
    .createHmac('sha256', JWT_SECRET)
    .update(`${header}.${body}`)
    .digest('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
  return `${header}.${body}.${sig}`;
}

function verifyJwt(token) {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const [header, body, sig] = parts;
    const expected = crypto
      .createHmac('sha256', JWT_SECRET)
      .update(`${header}.${body}`)
      .digest('base64')
      .replace(/=/g, '')
      .replace(/\+/g, '-')
      .replace(/\//g, '_');
    if (sig !== expected) return null;
    const decoded = JSON.parse(Buffer.from(body.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8'));
    if (decoded.exp && decoded.exp < Math.floor(Date.now() / 1000)) return null;
    return decoded;
  } catch {
    return null;
  }
}

function sanitizeUser(u) {
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    provider: u.provider || 'email',
    avatarUrl: u.avatarUrl || '',
    gender: u.gender || '',
    maritalStatus: u.maritalStatus || '',
    whatsapp: u.whatsapp || '',
    whatsappOptIn: Boolean(u.whatsappOptIn),
    city: u.city || '',
    profileCompleted: Boolean(u.gender && u.whatsapp),
    createdAt: u.createdAt,
  };
}

// ============================================================================
// ENVIO DE E-MAIL (SMTP REAL OU ETHEREAL TESTE AUTOMÁTICO)
// ============================================================================
function hasRealSmtp() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

function buildResetEmailHtml({ name, resetUrl }) {
  return `
  <!DOCTYPE html>
  <html lang="pt-BR">
  <body style="margin:0;padding:0;background:#FBF8F3;font-family:'Segoe UI',Arial,sans-serif;color:#1E1814;">
    <div style="max-width:520px;margin:32px auto;background:#FFFFFF;border:1px solid #EAE2D6;border-radius:18px;overflow:hidden;">
      <div style="background:#101215;padding:28px 24px;text-align:center;">
        <div style="font-size:22px;letter-spacing:4px;color:#F3EEE6;font-family:Georgia,serif;font-weight:700;">CARTA ABERTA</div>
        <div style="font-size:14px;color:#DFB97B;margin-top:6px;font-style:italic;">Deus nosso centro ♥</div>
      </div>
      <div style="padding:28px 26px;">
        <p style="margin:0 0 12px;font-size:15px;">Paz, <strong>${name || 'irmão(ã)'}</strong>!</p>
        <p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:#665A50;">
          Recebemos seu pedido para recadastrar a senha da sua conta no aplicativo <strong>Carta Aberta</strong>.
          Toque no botão abaixo para escolher uma nova senha (o link é válido por <strong>30 minutos</strong>):
        </p>
        <div style="text-align:center;margin:24px 0;">
          <a href="${resetUrl}" style="display:inline-block;background:#1E1814;color:#FBF8F3;text-decoration:none;padding:13px 26px;border-radius:999px;font-weight:600;font-size:14px;">
            Recadastrar minha senha ✨
          </a>
        </div>
        <p style="margin:0 0 10px;font-size:12px;color:#94887D;word-break:break-all;">
          Se o botão não abrir, copie e cole este link no navegador:<br/>
          <a href="${resetUrl}" style="color:#966D36;">${resetUrl}</a>
        </p>
        <hr style="border:none;border-top:1px solid #EAE2D6;margin:20px 0;"/>
        <p style="margin:0;font-size:12px;color:#94887D;font-style:italic;text-align:center;">
          “O cordão de três dobras não se rebenta com facilidade.” — Eclesiastes 4:12 ARA
        </p>
      </div>
    </div>
  </body>
  </html>`;
}

async function sendPasswordResetEmail({ to, name, resetUrl }) {
  const html = buildResetEmailHtml({ name, resetUrl });
  const text = `Paz, ${name}!\n\nUse o link abaixo (válido por 30 minutos) para recadastrar sua senha no Carta Aberta:\n${resetUrl}\n\nDeus nosso centro — Eclesiastes 4:12`;

  if (hasRealSmtp()) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 465),
      secure: String(process.env.SMTP_SECURE || 'true') === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to,
      subject: 'Carta Aberta — Link para recadastrar sua senha',
      text,
      html,
    });
    return { mode: 'smtp', emailSent: true };
  }

  // Fallback de teste seguro: cria caixa temporária Ethereal para visualizar o e-mail HTML real
  try {
    const testAccount = await nodemailer.createTestAccount();
    const transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: { user: testAccount.user, pass: testAccount.pass },
    });
    const info = await transporter.sendMail({
      from: '"Carta Aberta" <no-reply@cartaaberta.app>',
      to,
      subject: 'Carta Aberta — Link para recadastrar sua senha',
      text,
      html,
    });
    const etherealUrl = nodemailer.getTestMessageUrl(info);
    return { mode: 'ethereal_preview', emailSent: false, etherealUrl, resetUrl };
  } catch {
    return { mode: 'direct_preview', emailSent: false, resetUrl };
  }
}

// ============================================================================
// SINCRONIZAÇÃO AUTOMÁTICA DO YOUTUBE (@cartabertacast) — ZERO HOSPEDAGEM
// Busca vídeos reais, títulos, datas e capas HD (i.ytimg.com) direto do YouTube
// ============================================================================
let youtubeCache = { fetchedAt: 0, channelId: process.env.YOUTUBE_CHANNEL_ID || '', videos: [] };

function decodeXmlEntities(str) {
  return String(str || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'");
}

function classifyYoutubeVideo(title) {
  const t = title.toLowerCase();
  if (t.includes('dele para eles') || t.includes('eles para ele') || t.includes('homem segundo')) {
    return { type: 'eles', series: 'dele-para-eles', seriesLabel: 'Dele para Eles & Eles para Ele (Rai)', track: 'eles', badge: 'Dele para Eles' };
  }
  if (t.includes('dele para elas') || t.includes('elas para ele') || t.includes('submissão') || t.includes('submissao') || t.includes('religiosidade')) {
    return { type: 'elas', series: 'dele-para-elas', seriesLabel: 'Dele para Elas & Elas para Ele (Lu)', track: 'elas', badge: 'Dele para Elas' };
  }
  if (t.includes('live') || t.includes('oração') || t.includes('oracao') || t.includes('vigília') || t.includes('vigilia') || t.includes('lucas ') || t.includes('madrugada')) {
    return { type: 'live', series: 'lives-vigilia', seriesLabel: 'Lives de Oração & Quarta Vigília', track: 'vigilia', badge: 'Live de Oração' };
  }
  if (t.includes('casamento') || t.includes('altar') || t.includes('lar') || t.includes('pais & filhos') || t.includes('respeito')) {
    return { type: 'podcast', series: 'casamento-lar', seriesLabel: 'Casamento, Família & Altar no Lar', track: 'casal', badge: 'Casais & Lar' };
  }
  return { type: 'podcast', series: 'podcast-t3', seriesLabel: 'Carta Aberta Cast — Episódios', track: 'casal', badge: 'Carta Aberta Cast' };
}

function formatDatePtBr(iso) {
  try {
    const d = new Date(iso);
    const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    return `${String(d.getDate()).padStart(2, '0')} ${months[d.getMonth()]} ${d.getFullYear()}`;
  } catch {
    return '';
  }
}

async function resolveChannelId() {
  if (youtubeCache.channelId) return youtubeCache.channelId;
  const res = await fetch('https://www.youtube.com/@cartabertacast', {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; CartaAbertaApp/1.0)' },
  });
  const html = await res.text();
  const m =
    html.match(/"channelId":"(UC[a-zA-Z0-9_-]{22})"/) ||
    html.match(/channel_id=(UC[a-zA-Z0-9_-]{22})/) ||
    html.match(/<meta itemprop="identifier" content="(UC[a-zA-Z0-9_-]{22})"/);
  if (m) {
    youtubeCache.channelId = m[1];
    return m[1];
  }
  return '';
}

app.get('/api/youtube/videos', async (_req, res) => {
  const now = Date.now();
  if (youtubeCache.videos.length > 0 && now - youtubeCache.fetchedAt < 15 * 60 * 1000) {
    return res.json({ source: 'youtube_cache', channelId: youtubeCache.channelId, videos: youtubeCache.videos });
  }
  try {
    const channelId = await resolveChannelId();
    if (!channelId) {
      return res.json({ source: 'unavailable', videos: [] });
    }
    const feedRes = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`);
    const xml = await feedRes.text();
    const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)];
    const videos = entries.map((match, idx) => {
      const block = match[1];
      const videoId = (block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/) || [])[1] || '';
      const rawTitle = (block.match(/<title>([^<]+)<\/title>/) || [])[1] || 'Carta Aberta Cast';
      const title = decodeXmlEntities(rawTitle);
      const published = (block.match(/<published>([^<]+)<\/published>/) || [])[1] || new Date().toISOString();
      const cls = classifyYoutubeVideo(title);
      const numMatch = title.match(/#(\d+)/);
      return {
        id: `yt-${videoId}`,
        youtubeId: videoId,
        code: numMatch ? `#${numMatch[1]}` : cls.type === 'live' ? 'LIVE' : cls.type === 'eles' ? 'ELES' : cls.type === 'elas' ? 'ELAS' : `#${idx + 1}`,
        type: cls.type,
        series: cls.series,
        seriesLabel: cls.seriesLabel,
        track: cls.track,
        badge: cls.badge,
        title,
        host: cls.type === 'eles' ? 'Rai (Rainero)' : cls.type === 'elas' ? 'Lu (Luana)' : 'Rai & Lu',
        duration: 'YouTube',
        publishedAt: published.slice(0, 10),
        publishedLabel: formatDatePtBr(published),
        scripture: 'Canal @cartabertacast',
        thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        youtubeUrl: `https://www.youtube.com/watch?v=${videoId}`,
        chapters: [{ label: '01. Assistir transmissão completa no YouTube', time: '00:00' }],
        verses: [
          {
            ref: 'Eclesiastes 4:12 ARA',
            text: '“O cordão de três dobras não se rebenta com facilidade.”',
          },
        ],
      };
    });

    if (videos.length > 0) {
      youtubeCache = { fetchedAt: now, channelId, videos };
    }
    return res.json({ source: 'youtube_live', channelId, videos });
  } catch (err) {
    console.error('Erro ao buscar feed do YouTube:', err.message);
    return res.json({ source: 'fallback', videos: youtubeCache.videos || [] });
  }
});

// ============================================================================
// ROTAS DE STATUS & CONFIGURAÇÃO
// ============================================================================
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'carta-aberta-auth-api' });
});

app.get('/api/auth/providers', (_req, res) => {
  res.json({
    smtpConfigured: hasRealSmtp(),
    providers: {
      google: Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET),
      facebook: Boolean(process.env.FACEBOOK_APP_ID && process.env.FACEBOOK_APP_SECRET),
      apple: Boolean(process.env.APPLE_CLIENT_ID),
    },
  });
});

// ============================================================================
// CADASTRO (CRIAR LOGIN)
// ============================================================================
app.post('/api/auth/register', (req, res) => {
  const name = String(req.body?.name || '').trim();
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');

  if (!name || name.length < 2) {
    return res.status(400).json({ error: 'Informe seu nome completo.' });
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Informe um endereço de e-mail válido.' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'A senha precisa ter pelo menos 6 caracteres.' });
  }

  const store = readStore();
  if (store.users.some(u => u.email === email)) {
    return res.status(409).json({ error: 'Já existe uma conta cadastrada com este e-mail.' });
  }

  const user = {
    id: crypto.randomUUID(),
    name,
    email,
    passwordHash: hashPassword(password),
    provider: 'email',
    avatarUrl: '',
    gender: '',
    maritalStatus: '',
    whatsapp: '',
    whatsappOptIn: true,
    city: '',
    createdAt: new Date().toISOString(),
  };

  store.users.push(user);
  writeStore(store);

  const token = signJwt({ sub: user.id, email: user.email, name: user.name });
  return res.status(201).json({ token, user: sanitizeUser(user) });
});

// ============================================================================
// LOGIN COM E-MAIL E SENHA
// ============================================================================
app.post('/api/auth/login', (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');

  if (!email || !password) {
    return res.status(400).json({ error: 'Preencha e-mail e senha para entrar.' });
  }

  const store = readStore();
  const user = store.users.find(u => u.email === email);
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return res.status(401).json({ error: 'E-mail ou senha incorretos.' });
  }

  const token = signJwt({ sub: user.id, email: user.email, name: user.name });
  return res.json({ token, user: sanitizeUser(user) });
});

// ============================================================================
// PERFIL AUTENTICADO (/api/auth/me)
// ============================================================================
app.get('/api/auth/me', (req, res) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
  const payload = verifyJwt(token);
  if (!payload) return res.status(401).json({ error: 'Sessão inválida ou expirada.' });

  const store = readStore();
  const user = store.users.find(u => u.id === payload.sub);
  if (!user) return res.status(404).json({ error: 'Usuário não encontrado.' });

  return res.json({ user: sanitizeUser(user) });
});

// ============================================================================
// ATUALIZAR PERFIL DO USUÁRIO (FOTO, NOME, SEXO, WHATSAPP, ESTADO CIVIL, CIDADE)
// ============================================================================
app.put('/api/auth/profile', (req, res) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
  const payload = verifyJwt(token);
  if (!payload) return res.status(401).json({ error: 'Sessão inválida ou expirada.' });

  const store = readStore();
  const user = store.users.find(u => u.id === payload.sub);
  if (!user) return res.status(404).json({ error: 'Usuário não encontrado.' });

  const body = req.body || {};
  if (typeof body.name === 'string' && body.name.trim().length >= 2) {
    user.name = body.name.trim();
  }
  if (typeof body.avatarUrl === 'string') {
    if (body.avatarUrl.length <= 2_500_000) {
      user.avatarUrl = body.avatarUrl.trim();
    }
  }
  if (['masculino', 'feminino', ''].includes(body.gender)) {
    user.gender = body.gender;
  }
  if (['solteiro', 'noivo', 'casado', ''].includes(body.maritalStatus)) {
    user.maritalStatus = body.maritalStatus;
  }
  if (typeof body.whatsapp === 'string') {
    user.whatsapp = body.whatsapp.trim().slice(0, 32);
  }
  if (typeof body.whatsappOptIn === 'boolean') {
    user.whatsappOptIn = body.whatsappOptIn;
  }
  if (typeof body.city === 'string') {
    user.city = body.city.trim().slice(0, 80);
  }
  user.updatedAt = new Date().toISOString();

  writeStore(store);
  return res.json({ ok: true, user: sanitizeUser(user) });
});

// ============================================================================
// ESQUECI MINHA SENHA (ENVIO DE E-MAIL COM LINK DE RECADASTRO)
// ============================================================================
app.post('/api/auth/forgot-password', async (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Informe um e-mail válido.' });
  }

  const store = readStore();
  const user = store.users.find(u => u.email === email);

  if (!user) {
    return res.json({
      ok: true,
      emailSent: hasRealSmtp(),
      message: 'Se este e-mail estiver cadastrado, enviaremos o link para recadastrar a senha.',
    });
  }

  const rawToken = crypto.randomBytes(32).toString('hex');
  const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
  const expiresAt = Date.now() + 30 * 60 * 1000; // 30 minutos

  store.resetTokens = store.resetTokens.filter(t => t.userId !== user.id && t.expiresAt > Date.now());
  store.resetTokens.push({
    userId: user.id,
    tokenHash,
    expiresAt,
    used: false,
  });
  writeStore(store);

  const resetUrl = `${APP_PUBLIC_URL}/?reset_token=${rawToken}`;

  try {
    const mailResult = await sendPasswordResetEmail({
      to: user.email,
      name: user.name,
      resetUrl,
    });

    return res.json({
      ok: true,
      emailSent: mailResult.emailSent,
      mode: mailResult.mode,
      message: mailResult.emailSent
        ? 'Enviamos um e-mail com o link para recadastrar sua senha! Verifique sua caixa de entrada e spam.'
        : 'Link de recadastro gerado! (Configure SMTP no arquivo backend/.env da VPS para envio real na caixa de entrada.)',
      previewResetUrl: mailResult.emailSent ? undefined : resetUrl,
      etherealEmailPreview: mailResult.etherealUrl || undefined,
    });
  } catch (err) {
    console.error('Erro ao enviar e-mail de recuperação:', err);
    return res.status(500).json({ error: 'Não foi possível enviar o e-mail no momento. Verifique as credenciais SMTP.' });
  }
});

// ============================================================================
// RECADASTRO DE NOVA SENHA (CONSOME O LINK DO E-MAIL)
// ============================================================================
app.post('/api/auth/reset-password', (req, res) => {
  const rawToken = String(req.body?.token || '').trim();
  const newPassword = String(req.body?.newPassword || '');

  if (!rawToken) {
    return res.status(400).json({ error: 'Token de recuperação ausente ou inválido.' });
  }
  if (newPassword.length < 6) {
    return res.status(400).json({ error: 'A nova senha precisa ter pelo menos 6 caracteres.' });
  }

  const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
  const store = readStore();
  const record = store.resetTokens.find(
    t => t.tokenHash === tokenHash && !t.used && t.expiresAt > Date.now()
  );

  if (!record) {
    return res.status(400).json({ error: 'Este link de recadastro expirou ou já foi utilizado. Solicite um novo.' });
  }

  const user = store.users.find(u => u.id === record.userId);
  if (!user) {
    return res.status(404).json({ error: 'Conta não encontrada.' });
  }

  user.passwordHash = hashPassword(newPassword);
  record.used = true;
  writeStore(store);

  return res.json({ ok: true, message: 'Senha atualizada com sucesso! Agora você já pode entrar.' });
});

// ============================================================================
// LOGIN VIA REDE SOCIAL (OAUTH 2.0 — GOOGLE, FACEBOOK E APPLE)
// ============================================================================
function upsertSocialUser({ name, email, provider, avatarUrl }) {
  const store = readStore();
  const cleanEmail = email.toLowerCase();
  let user = store.users.find(u => u.email === cleanEmail);
  if (!user) {
    user = {
      id: crypto.randomUUID(),
      name: name || cleanEmail.split('@')[0],
      email: cleanEmail,
      passwordHash: null,
      provider,
      avatarUrl: avatarUrl || '',
      gender: '',
      maritalStatus: '',
      whatsapp: '',
      whatsappOptIn: true,
      city: '',
      createdAt: new Date().toISOString(),
    };
    store.users.push(user);
    writeStore(store);
  } else if (avatarUrl && !user.avatarUrl) {
    user.avatarUrl = avatarUrl;
    writeStore(store);
  }
  return { user, token: signJwt({ sub: user.id, email: user.email, name: user.name }) };
}

// --- GOOGLE OAUTH ---
app.get('/api/auth/oauth/google', (req, res) => {
  if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
    return res.redirect(`${APP_PUBLIC_URL}/?oauth_error=google_not_configured`);
  }
  const safeReturnTo = req.query.returnTo === '/v2/' ? '/v2/' : '/';
  const params = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID,
    redirect_uri: `${APP_PUBLIC_URL}/api/auth/oauth/google/callback`,
    response_type: 'code',
    scope: 'openid email profile',
    prompt: 'select_account',
    state: safeReturnTo,
  });
  return res.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`);
});

app.get('/api/auth/oauth/google/callback', async (req, res) => {
  const code = String(req.query.code || '');
  const safeReturnTo = req.query.state === '/v2/' ? '/v2/' : '/';
  if (!code) return res.redirect(`${APP_PUBLIC_URL}${safeReturnTo}?oauth_error=google_cancelled`);
  try {
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID,
        client_secret: process.env.GOOGLE_CLIENT_SECRET,
        redirect_uri: `${APP_PUBLIC_URL}/api/auth/oauth/google/callback`,
        grant_type: 'authorization_code',
      }),
    });
    const tokenJson = await tokenRes.json();
    const userRes = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: { Authorization: `Bearer ${tokenJson.access_token}` },
    });
    const profile = await userRes.json();
    if (!profile.email) return res.redirect(`${APP_PUBLIC_URL}${safeReturnTo}?oauth_error=google_no_email`);
    const { token } = upsertSocialUser({
      name: profile.name,
      email: profile.email,
      provider: 'google',
      avatarUrl: profile.picture || '',
    });
    return res.redirect(`${APP_PUBLIC_URL}${safeReturnTo}?oauth_token=${encodeURIComponent(token)}`);
  } catch (err) {
    console.error('Erro Google OAuth:', err);
    return res.redirect(`${APP_PUBLIC_URL}${safeReturnTo}?oauth_error=google_failed`);
  }
});

// --- FACEBOOK OAUTH ---
app.get('/api/auth/oauth/facebook', (_req, res) => {
  if (!process.env.FACEBOOK_APP_ID || !process.env.FACEBOOK_APP_SECRET) {
    return res.redirect(`${APP_PUBLIC_URL}/?oauth_error=facebook_not_configured`);
  }
  const params = new URLSearchParams({
    client_id: process.env.FACEBOOK_APP_ID,
    redirect_uri: `${APP_PUBLIC_URL}/api/auth/oauth/facebook/callback`,
    scope: 'email,public_profile',
  });
  return res.redirect(`https://www.facebook.com/v19.0/dialog/oauth?${params.toString()}`);
});

app.get('/api/auth/oauth/facebook/callback', async (req, res) => {
  const code = String(req.query.code || '');
  if (!code) return res.redirect(`${APP_PUBLIC_URL}/?oauth_error=facebook_cancelled`);
  try {
    const tokenParams = new URLSearchParams({
      client_id: process.env.FACEBOOK_APP_ID,
      client_secret: process.env.FACEBOOK_APP_SECRET,
      redirect_uri: `${APP_PUBLIC_URL}/api/auth/oauth/facebook/callback`,
      code,
    });
    const tokenRes = await fetch(`https://graph.facebook.com/v19.0/oauth/access_token?${tokenParams}`);
    const tokenJson = await tokenRes.json();
    const userRes = await fetch(
      `https://graph.facebook.com/me?fields=id,name,email,picture.type(large)&access_token=${encodeURIComponent(tokenJson.access_token)}`
    );
    const profile = await userRes.json();
    const email = profile.email || `${profile.id}@facebook.cartaaberta.app`;
    const fbAvatar = profile.picture?.data?.url || '';
    const { token } = upsertSocialUser({
      name: profile.name,
      email,
      provider: 'facebook',
      avatarUrl: fbAvatar,
    });
    return res.redirect(`${APP_PUBLIC_URL}/?oauth_token=${encodeURIComponent(token)}`);
  } catch (err) {
    console.error('Erro Facebook OAuth:', err);
    return res.redirect(`${APP_PUBLIC_URL}/?oauth_error=facebook_failed`);
  }
});

// --- APPLE OAUTH ---
app.get('/api/auth/oauth/apple', (_req, res) => {
  if (!process.env.APPLE_CLIENT_ID) {
    return res.redirect(`${APP_PUBLIC_URL}/?oauth_error=apple_not_configured`);
  }
  const params = new URLSearchParams({
    client_id: process.env.APPLE_CLIENT_ID,
    redirect_uri: `${APP_PUBLIC_URL}/api/auth/oauth/apple/callback`,
    response_type: 'code',
    scope: 'name email',
    response_mode: 'form_post',
  });
  return res.redirect(`https://appleid.apple.com/auth/authorize?${params.toString()}`);
});

// ============================================================================
// DETECÇÃO AUTOMÁTICA DE LIVE NO YOUTUBE (@cartabertacast/live) + OVERRIDE ADMIN
// ============================================================================
let youtubeLiveCache = { fetchedAt: 0, isLiveNow: false, title: '', videoId: '', liveUrl: 'https://www.youtube.com/@cartabertacast/streams' };

app.get('/api/youtube/live-status', async (_req, res) => {
  const appData = readAppData();
  if (appData.liveOverride?.isLive) {
    return res.json({
      isLiveNow: true,
      title: appData.liveOverride.title || 'Live de Oração ao Vivo — Rai & Lu',
      videoId: '',
      liveUrl: appData.liveOverride.url || 'https://www.youtube.com/@cartabertacast/streams',
      source: 'admin_override',
    });
  }

  const now = Date.now();
  if (now - youtubeLiveCache.fetchedAt < 2 * 60 * 1000) {
    return res.json({ ...youtubeLiveCache, source: 'youtube_cache' });
  }

  try {
    const liveRes = await fetch('https://www.youtube.com/@cartabertacast/live', {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; CartaAbertaApp/1.0)' },
    });
    const html = await liveRes.text();
    const isLive = html.includes('"isLiveNow":true') || html.includes('"isLive":true');
    const vidMatch = html.match(/<link rel="canonical" href="https:\/\/www\.youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})"/);
    const titleMatch = html.match(/<meta name="title" content="([^"]+)"/);
    const videoId = isLive && vidMatch ? vidMatch[1] : '';
    const title = isLive && titleMatch ? decodeXmlEntities(titleMatch[1]) : '';
    youtubeLiveCache = {
      fetchedAt: now,
      isLiveNow: Boolean(isLive && videoId),
      title: title || 'Live de Oração ao Vivo — @cartabertacast',
      videoId,
      liveUrl: videoId ? `https://www.youtube.com/watch?v=${videoId}` : 'https://www.youtube.com/@cartabertacast/streams',
    };
    return res.json({ ...youtubeLiveCache, source: 'youtube_live_check' });
  } catch {
    return res.json({ ...youtubeLiveCache, source: 'fallback' });
  }
});

// ============================================================================
// PROGRESSO DO USUÁRIO (ASSISTIDOS, FAVORITOS, PLANOS 21 DIAS, JEJUM, GRIFOS)
// ============================================================================
const DEFAULT_USER_PROGRESS = {
  watchedEpisodeIds: [],
  favoriteEpisodeIds: [],
  planCheckins: {},
  fastingLogs: [],
  highlightedVerses: [],
};

app.get('/api/user/progress', (req, res) => {
  const payload = getAuthPayload(req);
  if (!payload) return res.status(401).json({ error: 'Sessão inválida.' });
  const appData = readAppData();
  const progress = { ...DEFAULT_USER_PROGRESS, ...(appData.userProgress[payload.sub] || {}) };
  return res.json({ progress });
});

app.put('/api/user/progress', (req, res) => {
  const payload = getAuthPayload(req);
  if (!payload) return res.status(401).json({ error: 'Sessão inválida.' });
  const appData = readAppData();
  const current = { ...DEFAULT_USER_PROGRESS, ...(appData.userProgress[payload.sub] || {}) };
  const body = req.body || {};

  if (Array.isArray(body.watchedEpisodeIds)) current.watchedEpisodeIds = body.watchedEpisodeIds.slice(0, 500);
  if (Array.isArray(body.favoriteEpisodeIds)) current.favoriteEpisodeIds = body.favoriteEpisodeIds.slice(0, 500);
  if (body.planCheckins && typeof body.planCheckins === 'object') current.planCheckins = body.planCheckins;
  if (Array.isArray(body.fastingLogs)) current.fastingLogs = body.fastingLogs.slice(0, 200);
  if (Array.isArray(body.highlightedVerses)) current.highlightedVerses = body.highlightedVerses.slice(0, 300);

  appData.userProgress[payload.sub] = current;
  writeAppData(appData);
  return res.json({ ok: true, progress: current });
});

// ============================================================================
// MODO CASAL CONECTADO (CÓDIGO DO CASAL, CARTAS, ALVOS DE ORAÇÃO DA FAMÍLIA)
// ============================================================================
function findUserCouple(appData, userId) {
  return (appData.couples || []).find(c => Array.isArray(c.memberIds) && c.memberIds.includes(userId));
}

function generateCoupleCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) suffix += chars[Math.floor(Math.random() * chars.length)];
  return `CARTA-${suffix}`;
}

app.get('/api/couple/state', (req, res) => {
  const payload = getAuthPayload(req);
  if (!payload) return res.status(401).json({ error: 'Sessão inválida.' });
  const appData = readAppData();
  const couple = findUserCouple(appData, payload.sub);
  return res.json({ couple: couple || null });
});

app.post('/api/couple/create', (req, res) => {
  const payload = getAuthPayload(req);
  if (!payload) return res.status(401).json({ error: 'Sessão inválida.' });
  const appData = readAppData();
  let couple = findUserCouple(appData, payload.sub);
  if (!couple) {
    let code = generateCoupleCode();
    while (appData.couples.some(c => c.code === code)) code = generateCoupleCode();
    couple = {
      code,
      memberIds: [payload.sub],
      memberNames: { [payload.sub]: payload.name || 'Cônjuge' },
      lastDevotionalDateByUser: {},
      letters: [],
      goals: [
        {
          id: `goal-${Date.now()}`,
          text: 'Consagrar nossa mesa e orar juntos 3x nesta semana',
          answered: false,
          createdAt: new Date().toISOString(),
        },
      ],
      createdAt: new Date().toISOString(),
    };
    appData.couples.push(couple);
    writeAppData(appData);
  }
  return res.json({ ok: true, couple });
});

app.post('/api/couple/join', (req, res) => {
  const payload = getAuthPayload(req);
  if (!payload) return res.status(401).json({ error: 'Sessão inválida.' });
  const code = String(req.body?.code || '').trim().toUpperCase();
  if (!code) return res.status(400).json({ error: 'Informe o código do casal.' });

  const appData = readAppData();
  const target = appData.couples.find(c => c.code === code);
  if (!target) return res.status(404).json({ error: 'Código de casal não encontrado. Peça ao seu cônjuge para gerar o código primeiro.' });
  if (!target.memberIds.includes(payload.sub)) {
    if (target.memberIds.length >= 2) {
      return res.status(400).json({ error: 'Este código já está pareado entre dois cônjuges.' });
    }
    // Remove usuário de outro espaço vazio caso exista
    appData.couples = appData.couples.filter(c => !(c.memberIds.length === 1 && c.memberIds[0] === payload.sub && c.code !== code));
    target.memberIds.push(payload.sub);
    target.memberNames[payload.sub] = payload.name || 'Cônjuge';
    writeAppData(appData);
  }
  return res.json({ ok: true, couple: target });
});

app.post('/api/couple/devotional-done', (req, res) => {
  const payload = getAuthPayload(req);
  if (!payload) return res.status(401).json({ error: 'Sessão inválida.' });
  const appData = readAppData();
  const couple = findUserCouple(appData, payload.sub);
  if (!couple) return res.json({ ok: true, couple: null });
  const today = new Date().toISOString().slice(0, 10);
  couple.lastDevotionalDateByUser = couple.lastDevotionalDateByUser || {};
  couple.lastDevotionalDateByUser[payload.sub] = today;
  writeAppData(appData);
  return res.json({ ok: true, couple });
});

app.post('/api/couple/letters', (req, res) => {
  const payload = getAuthPayload(req);
  if (!payload) return res.status(401).json({ error: 'Sessão inválida.' });
  const title = String(req.body?.title || '').trim() || 'Carta Aberta de Hoje ♥';
  const body = String(req.body?.body || '').trim();
  if (!body) return res.status(400).json({ error: 'Escreva a mensagem da carta.' });

  const appData = readAppData();
  let couple = findUserCouple(appData, payload.sub);
  if (!couple) {
    couple = {
      code: generateCoupleCode(),
      memberIds: [payload.sub],
      memberNames: { [payload.sub]: payload.name || 'Você' },
      lastDevotionalDateByUser: {},
      letters: [],
      goals: [],
      createdAt: new Date().toISOString(),
    };
    appData.couples.push(couple);
  }
  const letter = {
    id: `cl-${Date.now()}`,
    title,
    body,
    from: payload.name || 'Você',
    date: 'Agora mesmo',
    createdAt: new Date().toISOString(),
  };
  couple.letters.unshift(letter);
  writeAppData(appData);
  return res.status(201).json({ ok: true, letter, couple });
});

app.post('/api/couple/goals', (req, res) => {
  const payload = getAuthPayload(req);
  if (!payload) return res.status(401).json({ error: 'Sessão inválida.' });
  const text = String(req.body?.text || '').trim();
  if (!text) return res.status(400).json({ error: 'Escreva o alvo de oração.' });

  const appData = readAppData();
  let couple = findUserCouple(appData, payload.sub);
  if (!couple) {
    couple = {
      code: generateCoupleCode(),
      memberIds: [payload.sub],
      memberNames: { [payload.sub]: payload.name || 'Você' },
      lastDevotionalDateByUser: {},
      letters: [],
      goals: [],
      createdAt: new Date().toISOString(),
    };
    appData.couples.push(couple);
  }
  const goal = {
    id: `goal-${Date.now()}`,
    text,
    answered: false,
    createdAt: new Date().toISOString(),
  };
  couple.goals.unshift(goal);
  writeAppData(appData);
  return res.status(201).json({ ok: true, goal, couple });
});

app.patch('/api/couple/goals/:goalId/answer', (req, res) => {
  const payload = getAuthPayload(req);
  if (!payload) return res.status(401).json({ error: 'Sessão inválida.' });
  const appData = readAppData();
  const couple = findUserCouple(appData, payload.sub);
  if (!couple) return res.status(404).json({ error: 'Espaço do casal não encontrado.' });
  const goal = (couple.goals || []).find(g => g.id === req.params.goalId);
  if (!goal) return res.status(404).json({ error: 'Alvo de oração não encontrado.' });
  goal.answered = !goal.answered;
  goal.answeredAt = goal.answered ? new Date().toISOString() : undefined;
  writeAppData(appData);
  return res.json({ ok: true, goal, couple });
});

// ============================================================================
// MURAL DE INTERCESSÃO REAL (/api/prayers)
// ============================================================================
app.get('/api/prayers', (req, res) => {
  const payload = getAuthPayload(req);
  const userId = payload?.sub || '';
  const appData = readAppData();
  const items = (appData.prayers || [])
    .filter(p => p.status !== 'archived')
    .map(p => ({
      id: p.id,
      author: p.author,
      tag: p.tag || 'Oração',
      track: p.track || 'vigilia',
      text: p.text,
      count: p.count || 0,
      prayed: userId ? (p.prayedByUserIds || []).includes(userId) : false,
      prayedByHosts: Boolean(p.prayedByHosts),
      status: p.status || 'approved',
      createdAtLabel: formatRelativeLabel(p.createdAt),
    }));
  return res.json({ prayers: items });
});

app.post('/api/prayers', (req, res) => {
  const payload = getAuthPayload(req);
  const text = String(req.body?.text || '').trim();
  const isAnonymous = Boolean(req.body?.isAnonymous);
  const tag = String(req.body?.tag || 'Oração').trim().slice(0, 32);
  const track = ['eles', 'elas', 'casal', 'vigilia'].includes(req.body?.track) ? req.body.track : 'vigilia';
  if (!text || text.length < 4) {
    return res.status(400).json({ error: 'Escreva seu pedido de oração.' });
  }
  const appData = readAppData();
  const author = isAnonymous ? 'Anônimo' : (String(req.body?.author || payload?.name || 'Irmão(ã)').trim().slice(0, 50));
  const item = {
    id: `pr-${Date.now()}`,
    author,
    tag,
    track,
    text: text.slice(0, 600),
    count: 1,
    prayedByUserIds: payload?.sub ? [payload.sub] : [],
    status: 'approved',
    prayedByHosts: false,
    createdAt: new Date().toISOString(),
  };
  appData.prayers.unshift(item);
  writeAppData(appData);
  return res.status(201).json({
    ok: true,
    prayer: { ...item, prayed: true, createdAtLabel: 'Agora mesmo' },
  });
});

app.post('/api/prayers/:id/pray', (req, res) => {
  const payload = getAuthPayload(req);
  const actorId = payload?.sub || String(req.body?.clientId || 'guest');
  const appData = readAppData();
  const item = (appData.prayers || []).find(p => p.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Pedido não encontrado.' });
  item.prayedByUserIds = item.prayedByUserIds || [];
  const idx = item.prayedByUserIds.indexOf(actorId);
  let prayed = false;
  if (idx >= 0) {
    item.prayedByUserIds.splice(idx, 1);
    item.count = Math.max(0, (item.count || 1) - 1);
    prayed = false;
  } else {
    item.prayedByUserIds.push(actorId);
    item.count = (item.count || 0) + 1;
    prayed = true;
  }
  writeAppData(appData);
  return res.json({ ok: true, id: item.id, count: item.count, prayed });
});

// ============================================================================
// MURAL DE TESTEMUNHOS ("O QUE DEUS FEZ")
// ============================================================================
app.get('/api/testimonies', (req, res) => {
  const payload = getAuthPayload(req);
  const userId = payload?.sub || '';
  const appData = readAppData();
  const items = (appData.testimonies || [])
    .filter(t => t.status === 'approved')
    .map(t => ({
      id: t.id,
      author: t.author,
      text: t.text,
      featuredByHosts: Boolean(t.featuredByHosts),
      amens: t.amens || 0,
      amened: userId ? (t.amenUserIds || []).includes(userId) : false,
      createdAtLabel: formatRelativeLabel(t.createdAt),
    }));
  return res.json({ testimonies: items });
});

app.post('/api/testimonies', (req, res) => {
  const payload = getAuthPayload(req);
  const text = String(req.body?.text || '').trim();
  const isAnonymous = Boolean(req.body?.isAnonymous);
  if (!text || text.length < 6) {
    return res.status(400).json({ error: 'Conte um pouco do que Deus fez.' });
  }
  const appData = readAppData();
  const author = isAnonymous ? 'Anônimo' : (String(req.body?.author || payload?.name || 'Irmão(ã)').trim().slice(0, 50));
  const item = {
    id: `ts-${Date.now()}`,
    author,
    text: text.slice(0, 700),
    status: 'approved',
    featuredByHosts: false,
    amens: 1,
    amenUserIds: payload?.sub ? [payload.sub] : [],
    createdAt: new Date().toISOString(),
  };
  appData.testimonies.unshift(item);
  writeAppData(appData);
  return res.status(201).json({
    ok: true,
    testimony: { ...item, amened: true, createdAtLabel: 'Agora mesmo' },
  });
});

app.post('/api/testimonies/:id/amen', (req, res) => {
  const payload = getAuthPayload(req);
  const actorId = payload?.sub || String(req.body?.clientId || 'guest');
  const appData = readAppData();
  const item = (appData.testimonies || []).find(t => t.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Testemunho não encontrado.' });
  item.amenUserIds = item.amenUserIds || [];
  const idx = item.amenUserIds.indexOf(actorId);
  let amened = false;
  if (idx >= 0) {
    item.amenUserIds.splice(idx, 1);
    item.amens = Math.max(0, (item.amens || 1) - 1);
  } else {
    item.amenUserIds.push(actorId);
    item.amens = (item.amens || 0) + 1;
    amened = true;
  }
  writeAppData(appData);
  return res.json({ ok: true, id: item.id, amens: item.amens, amened });
});

// ============================================================================
// CAIXINHA DE PERGUNTAS PARA O RAI & LU (/api/questions)
// ============================================================================
app.get('/api/questions', (_req, res) => {
  const appData = readAppData();
  const items = (appData.questions || []).slice(0, 40).map(q => ({
    id: q.id,
    author: q.isAnonymous ? 'Anônimo' : q.author,
    category: q.category || 'casal',
    text: q.text,
    status: q.status || 'open',
    createdAtLabel: formatRelativeLabel(q.createdAt),
  }));
  return res.json({ questions: items });
});

app.post('/api/questions', (req, res) => {
  const payload = getAuthPayload(req);
  const text = String(req.body?.text || '').trim();
  const category = ['eles', 'elas', 'casal'].includes(req.body?.category) ? req.body.category : 'casal';
  const isAnonymous = Boolean(req.body?.isAnonymous);
  if (!text || text.length < 6) {
    return res.status(400).json({ error: 'Escreva sua pergunta ou sugestão de tema.' });
  }
  const appData = readAppData();
  const item = {
    id: `q-${Date.now()}`,
    author: isAnonymous ? 'Anônimo' : (String(req.body?.author || payload?.name || 'Irmão(ã)').trim().slice(0, 50)),
    category,
    text: text.slice(0, 500),
    isAnonymous,
    status: 'open',
    createdAt: new Date().toISOString(),
  };
  appData.questions.unshift(item);
  writeAppData(appData);
  return res.status(201).json({
    ok: true,
    question: { ...item, createdAtLabel: 'Agora mesmo' },
  });
});

// ============================================================================
// ENQUETES RÁPIDAS NA HOME (/api/polls)
// ============================================================================
app.get('/api/polls/active', (req, res) => {
  const payload = getAuthPayload(req);
  const voterId = payload?.sub || String(req.query.voterId || '');
  const appData = readAppData();
  const poll = (appData.polls || []).find(p => p.active);
  if (!poll) return res.json({ poll: null });
  const totalVotes = poll.options.reduce((acc, o) => acc + (o.votes || 0), 0);
  const hasVoted = Boolean(voterId && (poll.votedIds || []).includes(voterId));
  return res.json({
    poll: {
      id: poll.id,
      question: poll.question,
      options: poll.options,
      totalVotes,
      hasVoted,
    },
  });
});

app.post('/api/polls/:id/vote', (req, res) => {
  const payload = getAuthPayload(req);
  const voterId = payload?.sub || String(req.body?.voterId || `guest-${Date.now()}`);
  const optionId = String(req.body?.optionId || '');
  const appData = readAppData();
  const poll = (appData.polls || []).find(p => p.id === req.params.id && p.active);
  if (!poll) return res.status(404).json({ error: 'Enquete não encontrada ou encerrada.' });
  const option = poll.options.find(o => o.id === optionId);
  if (!option) return res.status(400).json({ error: 'Opção inválida.' });

  poll.votedIds = poll.votedIds || [];
  if (!poll.votedIds.includes(voterId)) {
    option.votes = (option.votes || 0) + 1;
    poll.votedIds.push(voterId);
    writeAppData(appData);
  }
  const totalVotes = poll.options.reduce((acc, o) => acc + (o.votes || 0), 0);
  return res.json({
    ok: true,
    poll: { id: poll.id, question: poll.question, options: poll.options, totalVotes, hasVoted: true },
  });
});

// ============================================================================
// NOTIFICAÇÕES REAIS DO PAINEL ADMIN -> APP
// ============================================================================
app.get('/api/notifications', (_req, res) => {
  const appData = readAppData();
  const list = (appData.notifications || []).slice(0, 40).map(n => ({
    ...n,
    createdAtLabel: n.createdAt ? formatRelativeLabel(n.createdAt) : (n.createdAtLabel || 'Recente'),
  }));
  return res.json({ notifications: list });
});

// ============================================================================
// ROTAS ADMINISTRATIVAS PROTEGIDAS POR ADMIN_PIN (/api/admin/*)
// ============================================================================
app.post('/api/admin/auth', (req, res) => {
  const pin = String(req.body?.pin || '').trim();
  if (pin !== ADMIN_PIN) {
    return res.status(401).json({ error: 'PIN incorreto.' });
  }
  return res.json({ ok: true });
});

app.get('/api/admin/overview', requireAdminPin, (_req, res) => {
  const authStore = readStore();
  const appData = readAppData();
  const users = authStore.users || [];
  const memberStats = {
    total: users.length,
    homens: users.filter(u => u.gender === 'masculino').length,
    mulheres: users.filter(u => u.gender === 'feminino').length,
    casados: users.filter(u => u.maritalStatus === 'casado').length,
    whatsappOptIn: users.filter(u => u.whatsapp && u.whatsappOptIn !== false).length,
  };
  return res.json({
    liveOverride: appData.liveOverride,
    notifications: appData.notifications || [],
    prayers: appData.prayers || [],
    testimonies: appData.testimonies || [],
    questions: appData.questions || [],
    polls: appData.polls || [],
    memberStats,
  });
});

app.post('/api/admin/live-toggle', requireAdminPin, (req, res) => {
  const appData = readAppData();
  const nextIsLive = typeof req.body?.isLive === 'boolean' ? req.body.isLive : !appData.liveOverride?.isLive;
  const title = String(req.body?.title || appData.liveOverride?.title || 'Live de Oração ao Vivo — Rai & Lu').trim();
  const url = String(req.body?.url || 'https://www.youtube.com/@cartabertacast/streams').trim();

  appData.liveOverride = {
    isLive: nextIsLive,
    title,
    url,
    updatedAt: new Date().toISOString(),
  };

  if (nextIsLive) {
    appData.notifications.unshift({
      id: `nt-live-${Date.now()}`,
      kind: 'live_now',
      audience: 'all',
      title: '🔴 Rai & Lu estão AO VIVO agora!',
      body: `${title} — Toque para assistir no canal @cartabertacast.`,
      actionLabel: 'Assistir ao vivo',
      actionType: 'open_youtube',
      actionTarget: url,
      createdAt: new Date().toISOString(),
    });
  }
  writeAppData(appData);
  return res.json({ ok: true, liveOverride: appData.liveOverride, notifications: appData.notifications });
});

app.post('/api/admin/notifications', requireAdminPin, (req, res) => {
  const title = String(req.body?.title || '').trim();
  const body = String(req.body?.body || '').trim();
  if (!title || !body) return res.status(400).json({ error: 'Título e mensagem são obrigatórios.' });

  const appData = readAppData();
  const notif = {
    id: `nt-${Date.now()}`,
    kind: ['live_now', 'scheduled', 'custom'].includes(req.body?.kind) ? req.body.kind : 'custom',
    audience: ['all', 'eles', 'elas', 'casal', 'vigilia'].includes(req.body?.audience) ? req.body.audience : 'all',
    title,
    body,
    actionLabel: String(req.body?.actionLabel || 'Abrir no app').trim(),
    actionType: req.body?.actionType || 'open_devotional',
    actionTarget: req.body?.actionTarget || '',
    scheduledFor: req.body?.scheduledFor || '',
    createdAt: new Date().toISOString(),
  };
  appData.notifications.unshift(notif);
  writeAppData(appData);
  return res.status(201).json({ ok: true, notification: notif });
});

app.delete('/api/admin/notifications/:id', requireAdminPin, (req, res) => {
  const appData = readAppData();
  appData.notifications = (appData.notifications || []).filter(n => n.id !== req.params.id);
  writeAppData(appData);
  return res.json({ ok: true });
});

app.patch('/api/admin/prayers/:id', requireAdminPin, (req, res) => {
  const appData = readAppData();
  const item = (appData.prayers || []).find(p => p.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Pedido não encontrado.' });
  if (['approved', 'pending', 'archived'].includes(req.body?.status)) item.status = req.body.status;
  if (typeof req.body?.prayedByHosts === 'boolean') {
    const was = Boolean(item.prayedByHosts);
    item.prayedByHosts = req.body.prayedByHosts;
    if (!was && item.prayedByHosts) item.count = (item.count || 0) + 1;
  }
  writeAppData(appData);
  return res.json({ ok: true, prayer: item });
});

app.patch('/api/admin/testimonies/:id', requireAdminPin, (req, res) => {
  const appData = readAppData();
  const item = (appData.testimonies || []).find(t => t.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Testemunho não encontrado.' });
  if (['approved', 'pending', 'archived'].includes(req.body?.status)) item.status = req.body.status;
  if (typeof req.body?.featuredByHosts === 'boolean') item.featuredByHosts = req.body.featuredByHosts;
  writeAppData(appData);
  return res.json({ ok: true, testimony: item });
});

app.patch('/api/admin/questions/:id', requireAdminPin, (req, res) => {
  const appData = readAppData();
  const item = (appData.questions || []).find(q => q.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Pergunta não encontrada.' });
  if (['open', 'selected', 'answered', 'archived'].includes(req.body?.status)) item.status = req.body.status;
  writeAppData(appData);
  return res.json({ ok: true, question: item });
});

app.post('/api/admin/polls', requireAdminPin, (req, res) => {
  const question = String(req.body?.question || '').trim();
  const rawOptions = Array.isArray(req.body?.options) ? req.body.options : [];
  const cleanOptions = rawOptions.map(o => String(o || '').trim()).filter(Boolean).slice(0, 5);
  if (!question || cleanOptions.length < 2) {
    return res.status(400).json({ error: 'Informe a pergunta e pelo menos 2 opções.' });
  }
  const appData = readAppData();
  // Encerra enquetes anteriores para manter 1 enquete ativa limpa na Home
  (appData.polls || []).forEach(p => { p.active = false; });
  const poll = {
    id: `poll-${Date.now()}`,
    question,
    active: true,
    options: cleanOptions.map((label, idx) => ({ id: `opt${idx + 1}`, label, votes: 0 })),
    votedIds: [],
    createdAt: new Date().toISOString(),
  };
  appData.polls.unshift(poll);
  writeAppData(appData);
  return res.status(201).json({ ok: true, poll });
});

app.patch('/api/admin/polls/:id/close', requireAdminPin, (req, res) => {
  const appData = readAppData();
  const poll = (appData.polls || []).find(p => p.id === req.params.id);
  if (!poll) return res.status(404).json({ error: 'Enquete não encontrada.' });
  poll.active = !poll.active;
  writeAppData(appData);
  return res.json({ ok: true, poll });
});

function filterMembers(users, query) {
  const gender = String(query.gender || '').trim();
  const maritalStatus = String(query.maritalStatus || '').trim();
  const optInOnly = String(query.whatsappOptIn || '') === 'true';
  const q = String(query.q || '').trim().toLowerCase();
  return users
    .map(sanitizeUser)
    .filter(u => {
      if (gender && u.gender !== gender) return false;
      if (maritalStatus && u.maritalStatus !== maritalStatus) return false;
      if (optInOnly && (!u.whatsapp || !u.whatsappOptIn)) return false;
      if (q) {
        const hay = `${u.name} ${u.email} ${u.whatsapp} ${u.city}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
}

app.get('/api/admin/members', requireAdminPin, (req, res) => {
  const store = readStore();
  const members = filterMembers(store.users || [], req.query || {});
  return res.json({ total: members.length, members });
});

app.get('/api/admin/members/export.csv', requireAdminPin, (req, res) => {
  const store = readStore();
  const members = filterMembers(store.users || [], req.query || {});
  const csvEscape = val => `"${String(val || '').replace(/"/g, '""')}"`;
  const headers = ['Nome', 'Email', 'Sexo', 'Estado Civil', 'WhatsApp', 'Aceita WhatsApp', 'Cidade', 'Provedor', 'Cadastro'];
  const rows = members.map(m => [
    m.name,
    m.email,
    m.gender === 'masculino' ? 'Masculino' : m.gender === 'feminino' ? 'Feminino' : '',
    m.maritalStatus || '',
    m.whatsapp || '',
    m.whatsappOptIn ? 'Sim' : 'Não',
    m.city || '',
    m.provider || 'email',
    (m.createdAt || '').slice(0, 10),
  ].map(csvEscape).join(','));
  const csv = '\uFEFF' + [headers.join(','), ...rows].join('\n');
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="carta-aberta-membros-whatsapp.csv"');
  return res.send(csv);
});

app.listen(PORT, HOST, () => {
  ensureStore();
  ensureAppData();
  console.log(`Carta Aberta Auth & Community API rodando em http://${HOST}:${PORT} (SMTP real: ${hasRealSmtp()})`);
});
