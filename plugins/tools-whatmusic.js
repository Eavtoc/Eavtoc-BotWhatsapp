// WhatMusic gratis: Shazam lewat node-shazam, tanpa API key
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFile } = require('child_process');
let handler = async (m) => {
  let q = m.quoted ? m.quoted : m;
  let mime = (q.msg || q).mimetype || '';
  if (!/audio|video/.test(mime)) throw 'Kirim atau balas audio/video dengan perintah .whatmusic';
  await m.reply(global.wait);
  let Shazam;
  try { ({ Shazam } = require('node-shazam')); } catch (e) {
    await new Promise((res, rej) => execFile('npm', ['install', '--no-audit', '--no-fund', 'node-shazam'], { cwd: path.join(__dirname, '..') }, e2 => e2 ? rej(e2) : res()));
    ({ Shazam } = require('node-shazam'));
  }
  let buf = await q.download();
  let tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'whatmusic-'));
  let inp = path.join(tmp, 'in'), wav = path.join(tmp, 'clip.wav');
  try {
    fs.writeFileSync(inp, buf);
    await new Promise((res, rej) => execFile('ffmpeg', ['-y', '-v', 'error', '-i', inp, '-t', '12', '-ac', '1', '-ar', '16000', wav], e => e ? rej(e) : res()));
    const r = await new Shazam().recognise(wav, 'en-US');
    if (!r?.track) throw 'Lagu tidak dikenali. Coba potongan yang lebih jelas, minimal 5 detik.';
    let t = r.track;
    await m.reply(`Judul: ${t.title}\nArtis: ${t.subtitle}\nShazam: ${t.url || '-'}`);
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
};
handler.help = ['whatmusic'];
handler.tags = ['tools'];
handler.command = /^(whatmusic)$/i;
handler.limit = true;
module.exports = handler;
