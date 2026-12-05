/**
 * 資料（パンフレット・チラシ）管理 API — Vercel Blob 使用
 *
 * GET  /api/docs-admin                     — 公開中の資料一覧
 * POST /api/docs-admin  { action:'check',  password }              — パスワード確認
 * POST /api/docs-admin  { action:'add',    password, doc }         — 資料を追加
 * POST /api/docs-admin  { action:'update', password, id, doc }     — 資料を更新
 * POST /api/docs-admin  { action:'delete', password, id }          — 資料を削除（PDF・表紙画像も削除）
 * POST /api/docs-admin  （@vercel/blob の client upload）          — PDF・画像をブラウザから直接アップロード
 *
 * 必要な環境変数（Vercel の Environment Variables に設定。コードには書かない）:
 *   BLOB_READ_WRITE_TOKEN  — Vercel Blob 作成時に自動追加
 *   ADMIN_PASSWORD         — 管理者パスワード
 */
import { handleUpload } from '@vercel/blob/client';
import { list, put, del } from '@vercel/blob';

const BLOB_FILE = 'nv-docs.json';
const MAX_PDF_MB = 30;

const CATEGORIES = [
  '会社案内',
  '求人・採用',
  '相談支援',
  '放課後等デイサービス',
  '訪問介護',
  '研修',
  'お知らせ・チラシ',
];

async function readDocs() {
  try {
    const { blobs } = await list({ prefix: BLOB_FILE, limit: 1 });
    const blob = blobs && blobs[0];
    if (!blob) return [];
    const r = await fetch(blob.url + '?cache=' + Date.now());
    if (!r.ok) return [];
    const data = await r.json();
    return Array.isArray(data) ? data : [];
  } catch (e) {
    return [];
  }
}

async function writeDocs(docs) {
  await put(BLOB_FILE, JSON.stringify(docs), {
    access: 'public',
    contentType: 'application/json',
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: 60,
  });
}

function str(v, max) {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

// 自分のBlobか、サイト内のファイル（uploads/）だけを許可する
function safeUrl(v) {
  const s = str(v, 600);
  if (!s) return '';
  if (/^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\//i.test(s)) return s;
  if (/^\/?uploads\/[A-Za-z0-9._\/-]+$/.test(s)) return s;
  return '';
}

function cleanDoc(doc) {
  doc = doc || {};
  const category = CATEGORIES.includes(doc.category) ? doc.category : 'お知らせ・チラシ';
  const date = /^\d{4}-\d{2}-\d{2}$/.test(doc.date || '') ? doc.date : new Date().toISOString().slice(0, 10);
  const pages = Number.isFinite(Number(doc.pages)) ? Math.max(0, Math.min(999, Math.round(Number(doc.pages)))) : 0;
  return {
    date,
    category,
    title: str(doc.title, 80),
    description: str(doc.description, 200),
    pdf: safeUrl(doc.pdf),
    thumb: safeUrl(doc.thumb),
    pages,
    size: str(doc.size, 20),
  };
}

function isBlobUrl(u) {
  return /^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\//i.test(u || '');
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') return res.status(204).end();

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return res.status(500).json({ error: 'Vercel Blob が設定されていません' });
  }

  if (req.method === 'GET') {
    res.setHeader('Cache-Control', 'no-store');
    return res.json({ docs: await readDocs() });
  }

  if (req.method !== 'POST') return res.status(405).end();

  const PASS = process.env.ADMIN_PASSWORD;
  if (!PASS) {
    return res.status(500).json({ error: 'ADMIN_PASSWORD が Vercel の Environment Variables に設定されていません' });
  }

  const body = req.body || {};

  // ブラウザからの直接アップロード（PDFは大きいので、サーバーを通さずBlobへ送る）
  if (body.type === 'blob.generate-client-token' || body.type === 'blob.upload-completed') {
    try {
      const result = await handleUpload({
        body,
        request: req,
        onBeforeGenerateToken: async (pathname, clientPayload) => {
          if (clientPayload !== PASS) throw new Error('パスワードが違います');
          if (!/^nv-docs\/[A-Za-z0-9._-]+$/.test(pathname)) throw new Error('ファイル名が不正です');
          return {
            allowedContentTypes: ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'],
            maximumSizeInBytes: MAX_PDF_MB * 1024 * 1024,
            addRandomSuffix: true,
          };
        },
        onUploadCompleted: async () => {},
      });
      return res.json(result);
    } catch (e) {
      return res.status(400).json({ error: e.message || 'アップロードに失敗しました' });
    }
  }

  if (body.password !== PASS) return res.status(401).json({ error: 'パスワードが違います' });

  if (body.action === 'check') return res.json({ ok: true });

  if (body.action === 'add') {
    const doc = cleanDoc(body.doc);
    if (!doc.title || !doc.pdf) return res.status(400).json({ error: 'タイトルとPDFは必須です' });
    doc.id = 'doc-' + Date.now().toString(36);
    const docs = await readDocs();
    docs.unshift(doc);
    await writeDocs(docs);
    return res.json({ ok: true, doc });
  }

  if (body.action === 'update') {
    const docs = await readDocs();
    const idx = docs.findIndex((d) => d.id === body.id);
    if (idx === -1) return res.status(404).json({ error: '資料が見つかりません' });
    const next = cleanDoc({ ...docs[idx], ...body.doc });
    if (!next.title || !next.pdf) return res.status(400).json({ error: 'タイトルとPDFは必須です' });
    const old = docs[idx];
    docs[idx] = { ...next, id: old.id };
    await writeDocs(docs);
    // 差し替えた古いファイルは消す
    const stale = [old.pdf, old.thumb].filter((u) => isBlobUrl(u) && u !== next.pdf && u !== next.thumb);
    if (stale.length) await del(stale).catch(() => {});
    return res.json({ ok: true, doc: docs[idx] });
  }

  if (body.action === 'delete') {
    const docs = await readDocs();
    const target = docs.find((d) => d.id === body.id);
    if (!target) return res.status(404).json({ error: '資料が見つかりません' });
    await writeDocs(docs.filter((d) => d.id !== body.id));
    const files = [target.pdf, target.thumb].filter(isBlobUrl);
    if (files.length) await del(files).catch(() => {});
    return res.json({ ok: true });
  }

  // 使わなくなったアップロード（投稿前にやめた等）を消す
  if (body.action === 'discard') {
    const urls = (Array.isArray(body.urls) ? body.urls : []).filter((u) => isBlobUrl(u) && /\/nv-docs\//.test(u)).slice(0, 4);
    const docs = await readDocs();
    const used = new Set(docs.flatMap((d) => [d.pdf, d.thumb]));
    const free = urls.filter((u) => !used.has(u));
    if (free.length) await del(free).catch(() => {});
    return res.json({ ok: true });
  }

  return res.status(400).json({ error: '不明な操作です' });
}
