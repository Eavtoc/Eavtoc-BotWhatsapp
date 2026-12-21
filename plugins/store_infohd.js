// HD foto: utama AI gratis image-upscaling.net (tanpa API key, kuota gratis harian per IP),
// cadangan lokal Sharp 2x bila layanan luar gagal/kuota habis.
const sharp = require('sharp');
const fetch = require('node-fetch');
const FormData = require('form-data');
const crypto = require('crypto');

async function hdAI(img, meta) {
  const client = crypto.randomBytes(16).toString('hex');
  const headers = { Cookie: `client_id=${client}` };
  const scale = (meta.width || 512) <= 1024 ? 4 : 2;
  const fd = new FormData();
  fd.append('scale', String(scale));
  fd.append('model', 'plus');
  fd.append('fx', '');
  fd.append('prompt', '');
  fd.append('image', img, { filename: 'foto.jpg', contentType: 'image/jpeg' });
  const up = await fetch('https://image-upscaling.net/upscaling_upload', { method: 'POST', headers, body: fd, timeout: 60000 });
  const orig = (await up.text()).trim();
  if (!up.ok || !orig || orig.length > 200) throw new Error('upload gagal: ' + orig.slice(0, 100));
  for (let i = 0; i < 40; i++) {
    await new Promise(r => setTimeout(r, 3000));
    const st = await fetch('https://image-upscaling.net/upscaling_get_status_v2', { headers, timeout: 30000 });
    if (!st.ok) continue;
    const files = await st.json().catch(() => []);
    const e = files.find(f => f.completed && f.original_filename === orig) || files.find(f => f.completed);
    if (e) {
      const dl = await fetch(e.image_url + '?delete_after_download=', { headers, timeout: 60000 });
      if (!dl.ok) throw new Error('download gagal');
      const buf = await dl.buffer();
      const outMeta = await sharp(buf).metadata();
      if (!outMeta.width || outMeta.width <= (meta.width || 0)) throw new Error('hasil tidak lebih besar');
      return { buf, scale };
    }
    if (files.length === 0 && i > 3) throw new Error('status kosong');
  }
  throw new Error('timeout');
}

async function hdLokal(img, meta) {
  return sharp(img)
    .resize({ width: Math.min((meta.width || 512) * 2, 2048), kernel: 'lanczos3' })
    .sharpen({ sigma: 1.2 })
    .jpeg({ quality: 92 })
    .toBuffer();
}

let handler = async (m, { conn }) => {
  let q = m.quoted ? m.quoted : m;
  let mime = (q.msg || q).mimetype || '';
  if (!/image/.test(mime)) throw 'Kirim atau balas foto dengan perintah .hd';
  await m.reply(global.wait);
  let img = await q.download();
  let meta = await sharp(img).metadata();
  let out, caption;
  try {
    const r = await hdAI(img, meta);
    out = await sharp(r.buf).jpeg({ quality: 92 }).toBuffer();
    caption = `Sudah di-HD-kan AI ${r.scale}x.`;
  } catch (e) {
    out = await hdLokal(img, meta);
    caption = 'Sudah di-HD-kan 2x.';
  }
  await conn.sendMessage(m.chat, { image: out, caption, jpegThumbnail: await sharp(out).resize(200, 200).jpeg({ quality: 60 }).toBuffer() }, { quoted: m });
};
handler.help = ['hd'];
handler.tags = ['tools'];
handler.command = /^(hd|remini|hd2|remini2)$/i;
handler.limit = true;
module.exports = handler;
