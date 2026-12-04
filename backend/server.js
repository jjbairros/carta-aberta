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
app.get('/api/auth/oauth/google', (_req, res) => {
  if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
    return res.redirect(`${APP_PUBLIC_URL}/?oauth_error=google_not_configured`);
  }
  const params = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID,
    redirect_uri: `${APP_PUBLIC_URL}/api/auth/oauth/google/callback`,
    response_type: 'code',
    scope: 'openid email profile',
    prompt: 'select_account',
  });
  return res.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`);
});

app.get('/api/auth/oauth/google/callback', async (req, res) => {
  const code = String(req.query.code || '');
  if (!code) return res.redirect(`${APP_PUBLIC_URL}/?oauth_error=google_cancelled`);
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
    if (!profile.email) return res.redirect(`${APP_PUBLIC_URL}/?oauth_error=google_no_email`);
    const { token } = upsertSocialUser({
      name: profile.name,
      email: profile.email,
      provider: 'google',
      avatarUrl: profile.picture || '',
    });
    return res.redirect(`${APP_PUBLIC_URL}/?oauth_token=${encodeURIComponent(token)}`);
  } catch (err) {
    console.error('Erro Google OAuth:', err);
    return res.redirect(`${APP_PUBLIC_URL}/?oauth_error=google_failed`);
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

app.listen(PORT, HOST, () => {
  ensureStore();
  console.log(`Carta Aberta Auth API rodando em http://${HOST}:${PORT} (SMTP real: ${hasRealSmtp()})`);
});
