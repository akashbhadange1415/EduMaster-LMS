import {
  CHAT_LIMITS,
  EDUMASTER_KNOWLEDGE_BASE,
  EDUMASTER_SYSTEM_INSTRUCTIONS,
} from '../src/chatbot/chatbotKnowledge.js';

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 20;
const UPSTREAM_TIMEOUT_MS = 20_000;
const MAX_BODY_CHARS = 32_768;

const requestLogByIp = new Map();

function getClientIp(req) {
  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  const realIp = req.headers?.['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function checkRateLimit(clientIp) {
  const now = Date.now();
  const cutoff = now - RATE_LIMIT_WINDOW_MS;

  if (requestLogByIp.size > 500) {
    for (const [ip, timestamps] of requestLogByIp.entries()) {
      const recent = timestamps.filter((ts) => ts > cutoff);
      if (recent.length === 0) {
        requestLogByIp.delete(ip);
      } else {
        requestLogByIp.set(ip, recent);
      }
    }
  }

  const recentTimestamps = (requestLogByIp.get(clientIp) || []).filter(
    (ts) => ts > cutoff
  );

  if (recentTimestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recentTimestamps[0];
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000)
    );
    return { allowed: false, retryAfterSeconds };
  }

  recentTimestamps.push(now);
  requestLogByIp.set(clientIp, recentTimestamps);
  return { allowed: true, retryAfterSeconds: 0 };
}

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  for (const [key, value] of Object.entries(extraHeaders)) {
    res.setHeader(key, value);
  }
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    res.status(statusCode).json(payload);
    return;
  }
  res.statusCode = statusCode;
  res.end(JSON.stringify(payload));
}

async function readParsedBody(req) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
      return req.body;
    }
    const raw = Buffer.isBuffer(req.body)
      ? req.body.toString('utf8')
      : String(req.body);
    if (raw.length > MAX_BODY_CHARS) {
      throw Object.assign(new Error('Request payload too large.'), {
        statusCode: 413,
      });
    }
    return JSON.parse(raw || '{}');
  }

  const chunks = [];
  let totalLength = 0;
  for await (const chunk of req) {
    totalLength += chunk.length;
    if (totalLength > MAX_BODY_CHARS) {
      throw Object.assign(new Error('Request payload too large.'), {
        statusCode: 413,
      });
    }
    chunks.push(chunk);
  }
  const rawBody = Buffer.concat(chunks).toString('utf8').trim();
  if (!rawBody) return {};
  return JSON.parse(rawBody);
}

function sanitizeHistory(historyInput) {
  if (!Array.isArray(historyInput)) return [];

  const sanitized = [];
  for (const entry of historyInput) {
    if (!entry || typeof entry !== 'object') continue;
    const role = entry.role === 'assistant' ? 'assistant' : entry.role === 'user' ? 'user' : null;
    if (!role || typeof entry.content !== 'string') continue;

    const trimmed = entry.content.trim();
    if (!trimmed) continue;

    sanitized.push({
      role,
      content: trimmed.slice(0, CHAT_LIMITS.maxHistoryEntryLength),
    });
  }

  const limited = sanitized.slice(-CHAT_LIMITS.maxHistoryMessages);
  // Drop any trailing identical user duplicate or leading assistant greeting if needed
  while (limited.length > 0 && limited[0].role === 'assistant') {
    limited.shift();
  }
  return limited;
}

function buildSystemPrompt() {
  return `${EDUMASTER_SYSTEM_INSTRUCTIONS}

---
EduMaster Reference Knowledge Base:
${EDUMASTER_KNOWLEDGE_BASE}`;
}

async function callGemini({ apiKey, model, systemPrompt, history, message, signal }) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent`;

  const contents = [
    ...history.map((item) => ({
      role: item.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: item.content }],
    })),
    {
      role: 'user',
      parts: [{ text: message }],
    },
  ];

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: systemPrompt }],
      },
      contents,
      generationConfig: {
        temperature: 0.4,
        maxOutputTokens: 700,
      },
    }),
    signal,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const err = new Error('Gemini API request failed');
    err.upstreamStatus = response.status;
    throw err;
  }

  const candidate = data?.candidates?.[0];
  const parts = candidate?.content?.parts;
  const replyText = Array.isArray(parts)
    ? parts
        .map((part) => (typeof part?.text === 'string' ? part.text : ''))
        .join('')
        .trim()
    : '';

  if (!replyText) {
    const err = new Error('Empty response from Gemini API');
    err.upstreamStatus = 502;
    throw err;
  }

  return replyText;
}

async function callOpenAI({ apiKey, model, systemPrompt, history, message, signal }) {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: systemPrompt },
        ...history.map((item) => ({
          role: item.role,
          content: item.content,
        })),
        { role: 'user', content: message },
      ],
      temperature: 0.4,
      max_tokens: 700,
    }),
    signal,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const err = new Error('OpenAI API request failed');
    err.upstreamStatus = response.status;
    throw err;
  }

  const replyText = data?.choices?.[0]?.message?.content?.trim() || '';
  if (!replyText) {
    const err = new Error('Empty response from OpenAI API');
    err.upstreamStatus = 502;
    throw err;
  }

  return replyText;
}

/**
 * Vercel-compatible serverless function handling EduMaster AI Assistant chat requests.
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return sendJson(
      res,
      405,
      { error: 'Method not allowed. Use POST for /api/chat.', code: 'METHOD_NOT_ALLOWED' },
      { Allow: 'POST' }
    );
  }

  const clientIp = getClientIp(req);
  const rateLimit = checkRateLimit(clientIp);
  if (!rateLimit.allowed) {
    return sendJson(
      res,
      429,
      {
        error: 'Too many messages sent in a short time. Please wait a moment and try again.',
        code: 'RATE_LIMITED',
      },
      { 'Retry-After': String(rateLimit.retryAfterSeconds) }
    );
  }

  let body;
  try {
    body = await readParsedBody(req);
  } catch (error) {
    const status = error?.statusCode === 413 ? 413 : 400;
    return sendJson(res, status, {
      error:
        status === 413
          ? 'Request payload is too large.'
          : 'Invalid JSON request body.',
      code: status === 413 ? 'PAYLOAD_TOO_LARGE' : 'INVALID_JSON',
    });
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return sendJson(res, 400, {
      error: 'Request body must be a JSON object.',
      code: 'INVALID_BODY',
    });
  }

  if (typeof body.message !== 'string') {
    return sendJson(res, 400, {
      error: 'A text message is required.',
      code: 'INVALID_MESSAGE',
    });
  }

  const trimmedMessage = body.message.trim();
  if (!trimmedMessage) {
    return sendJson(res, 400, {
      error: 'Message cannot be empty.',
      code: 'EMPTY_MESSAGE',
    });
  }

  if (trimmedMessage.length > CHAT_LIMITS.maxMessageLength) {
    return sendJson(res, 400, {
      error: `Message is too long. Please keep questions under ${CHAT_LIMITS.maxMessageLength} characters.`,
      code: 'MESSAGE_TOO_LONG',
    });
  }

  if (body.history !== undefined && !Array.isArray(body.history)) {
    return sendJson(res, 400, {
      error: 'Conversation history must be an array.',
      code: 'INVALID_HISTORY',
    });
  }

  const geminiKey = process.env.GEMINI_API_KEY?.trim() || '';
  const openAiKey = process.env.OPENAI_API_KEY?.trim() || '';

  if (!geminiKey && !openAiKey) {
    return sendJson(res, 503, {
      error:
        'EduMaster AI Assistant is not configured yet. Please add GEMINI_API_KEY (or OPENAI_API_KEY) to your server environment variables.',
      code: 'API_KEY_MISSING',
    });
  }

  const history = sanitizeHistory(body.history);
  const systemPrompt = buildSystemPrompt();

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

  try {
    if (geminiKey) {
      const model = process.env.GEMINI_MODEL?.trim() || 'gemini-2.5-flash';
      const reply = await callGemini({
        apiKey: geminiKey,
        model,
        systemPrompt,
        history,
        message: trimmedMessage,
        signal: controller.signal,
      });
      return sendJson(res, 200, { reply, provider: 'gemini' });
    }

    const model = process.env.OPENAI_MODEL?.trim() || 'gpt-4o-mini';
    const reply = await callOpenAI({
      apiKey: openAiKey,
      model,
      systemPrompt,
      history,
      message: trimmedMessage,
      signal: controller.signal,
    });
    return sendJson(res, 200, { reply, provider: 'openai' });
  } catch (error) {
    if (error?.name === 'AbortError') {
      return sendJson(res, 504, {
        error: 'The AI assistant timed out while generating a response. Please try again.',
        code: 'TIMEOUT',
      });
    }

    const upstreamStatus = error?.upstreamStatus;
    if (upstreamStatus === 429) {
      return sendJson(res, 429, {
        error: 'AI rate limit reached. Please wait a moment and try again.',
        code: 'RATE_LIMITED',
      });
    }

    if (upstreamStatus === 401 || upstreamStatus === 403) {
      return sendJson(res, 502, {
        error: 'AI provider authentication failed. Check server API key configuration.',
        code: 'PROVIDER_AUTH_ERROR',
      });
    }

    return sendJson(res, 502, {
      error: 'The AI assistant is temporarily unavailable. Please try again shortly.',
      code: 'UPSTREAM_ERROR',
    });
  } finally {
    clearTimeout(timeoutId);
  }
}
