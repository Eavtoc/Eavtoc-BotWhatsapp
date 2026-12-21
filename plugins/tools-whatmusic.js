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
async function itunesPreview(title, artist) {
  let q = encodeURIComponent(title + ' ' + artist);
  let j = await (await fetch('https://itunes.apple.com/search?term=' + q + '&media=music&limit=5')).json();
  let r = (j.results || []).find(x => x.previewUrl);
  if (!r) return null;
  return { preview: r.previewUrl, id: null, title: r.trackName || title, artist: r.artistName || artist, url: r.trackViewUrl || '' };
}
async function spotifyPreview(title, artist) {
  let q = encodeURIComponent('site:open.spotify.com/track ' + title + ' ' + artist);
  let html = await (await fetch('https://lite.duckduckgo.com/lite/?q=' + q, { headers: UA })).text();
  let found = (html.match(/open\.spotify\.com\/track\/[A-Za-z0-9]+/) || [])[0] || '';
  let id = (found.match(/track\/([A-Za-z0-9]+)/) || [])[1];
  if (!id) return itunesPreview(title, artist);
  let embed = await (await fetch('https://open.spotify.com/embed/track/' + id, { headers: UA })).text();
  let preview = (embed.match(/"audioPreview":\{"url":"([^"]+)"/) || [])[1];
  if (!preview) return itunesPreview(title, artist);
  let sTitle = (embed.match(/"name":"([^"]+)","duration_ms"/) || embed.match(/<title>([^<]+)<\/title>/) || [])[1] || title;
  let sArtist = (embed.match(/"artists":\[\{"name":"([^"]+)"/) || [])[1] || artist;
  return { preview, id, title: sTitle, artist: sArtist, url: 'https://open.spotify.com/track/' + id };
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
      let sp = null;
      try { sp = await spotifyPreview(t.title, t.subtitle); } catch (e) {}
      if (sp) {
        await conn.sendFile(m.chat, sp.preview, sp.title + '.mp3', `*${sp.title}*${sp.artist ? '\n' + sp.artist : ''}\nPreview 30 detik (audionya tidak ketemu di SoundCloud)${sp.url ? '\n' + sp.url : ''}`, m);
      } else {
        await m.reply(`Audionya tidak ketemu di SoundCloud, preview Spotify-nya juga tidak ketemu. Coba cari manual: ${t.title} - ${t.subtitle}`);
      }
    }
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
};
handler.help = ['whatmusic'];
handler.tags = ['tools'];
handler.command = /^(whatmusic)$/i;
handler.limit = true;
module.exports = handler;
