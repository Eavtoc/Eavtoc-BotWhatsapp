// WhatMusic gratis: Shazam lewat node-shazam, tanpa API key.
// Sesudah dikenali, audio dicarikan di SoundCloud (client_id publik) dan dikirim.
const fs = require('fs');
const os = require('os');
const path = require('path');
const fetch = require('node-fetch');
const { execFile } = require('child_process');
const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36' };
let cachedId = null;
async function clientId() {
  if (cachedId) return cachedId;
  let html = await (await fetch('https://soundcloud.com/', { headers: UA })).text();
  let assets = [...html.matchAll(/https:\/\/a-v2\.sndcdn\.com\/assets\/[^"]+\.js/g)].map(x => x[0]).slice(-6);
  for (let a of assets) {
    let js = await (await fetch(a)).text();
    let m = js.match(/client_id:"([a-zA-Z0-9]+)"/);
    if (m) return cachedId = m[1];
  }
  throw new Error('client_id SoundCloud tidak ketemu');
}
async function downloadFromSoundCloud(title, artist, tmp) {
  let cid = await clientId();
  let q = encodeURIComponent(`${title} ${artist}`);
  let j = await (await fetch(`https://api-v2.soundcloud.com/search/tracks?q=${q}&client_id=${cid}&limit=10`)).json();
  let tracks = (j.collection || []).filter(t => t.kind === 'track' && t.duration <= 15 * 60 * 1000);
  if (!tracks.length) return null;
  let norm = s => (s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ');
  let nt = norm(title), na = norm(artist);
  tracks.sort((a, b) => {
    let score = t => (norm(t.title).includes(nt) ? 2 : 0) + (na && norm(t.user && t.user.username).includes(na.split(' ')[0]) ? 1 : 0);
    return score(b) - score(a);
  });
  for (let track of tracks.slice(0, 3)) {
    let tc = (track.media.transcodings || []).find(t => t.format.protocol === 'hls');
    if (!tc) continue;
    let stream = await (await fetch(tc.url + '?client_id=' + cid)).json();
    if (!stream.url) continue;
    let out = path.join(tmp, 'lagu.mp3');
    await new Promise((res, rej) => execFile('ffmpeg', ['-y', '-v', 'error', '-i', stream.url, '-vn', '-codec:a', 'libmp3lame', '-b:a', '128k', out], { timeout: 180000 }, e => e ? rej(e) : res()));
    return { out, track };
  }
  return null;
}
let handler = async (m, { conn }) => {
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
    await m.reply(`Judul: ${t.title}\nArtis: ${t.subtitle}\nShazam: ${t.url || '-'}\n\nMencari audionya...`);
    let got = null;
    try { got = await downloadFromSoundCloud(t.title, t.subtitle, tmp); } catch (e) {}
    if (got) {
      await conn.sendFile(m.chat, got.out, `${t.title} - ${t.subtitle}.mp3`, `*${t.title}*\n${t.subtitle}`, m);
    } else {
      await m.reply(`Audionya tidak ketemu di SoundCloud. Coba ambil preview-nya:\n.spotify ${t.title} ${t.subtitle}`);
    }
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
};
handler.help = ['whatmusic'];
handler.tags = ['tools'];
handler.command = /^(whatmusic)$/i;
handler.limit = true;
module.exports = handler;
