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
// Jalur utama: JioSaavn API web publik, tanpa API key. Hanya dipakai kalau
// judul dan artisnya cocok persis, supaya tidak mengirim lagu yang salah.
async function downloadFromJioSaavn(title, artist, tmp) {
  let norm = s => (s || '').toLowerCase().replace(/&quot;|&amp;/g, ' ').replace(/\(feat\.[^)]*\)/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
  let q = encodeURIComponent(title);
  let j = await (await fetch(`https://www.jiosaavn.com/api.php?__call=search.getResults&q=${q}&_format=json&_marker=0&api_version=4&ctx=web6dot0&p=1&n=10`, { headers: UA })).json();
  let nt = norm(title), na = norm(artist);
  let hit = (j.results || []).find(r => norm(r.title) === nt && !/instrumental|karaoke/.test(norm(r.title + ' ' + (r.subtitle||''))));
  if (!hit || !hit.more_info || !hit.more_info.encrypted_media_url) return null;
  let DES;
  try { DES = require('des.js'); } catch (e) {
    await new Promise((res, rej) => execFile('npm', ['install', '--no-save', '--no-audit', '--no-fund', 'des.js'], { cwd: path.join(__dirname, '..') }, e2 => e2 ? rej(e2) : res()));
    DES = require('des.js');
  }
  let decipher = DES.DES.create({ type: 'decrypt', key: Buffer.from('38346591', 'utf8') });
  let dec = Buffer.concat([Buffer.from(decipher.update(Buffer.from(hit.more_info.encrypted_media_url, 'base64'))), Buffer.from(decipher.final())]).toString('utf8').replace(/[\x00-\x08\x0e-\x1f]/g, '').trim();
  if (!/^https?:\/\//.test(dec)) return null;
  let url = hit.more_info['320kbps'] === 'true' ? dec.replace('_96', '_320').replace('_160', '_320') : dec;
  let resp = await fetch(url, { headers: UA });
  if (!resp.ok) return null;
  let buf = Buffer.from(await resp.arrayBuffer());
  if (buf.length < 500000) return null;
  let inp = path.join(tmp, 'saavn-in'), out = path.join(tmp, 'lagu.mp3');
  fs.writeFileSync(inp, buf);
  await new Promise((res, rej) => execFile('ffmpeg', ['-y', '-v', 'error', '-i', inp, '-vn', '-codec:a', 'libmp3lame', '-b:a', '192k', out], { timeout: 180000 }, e => e ? rej(e) : res()));
  return { out, track: hit };
}
async function downloadFromSoundCloud(title, artist, tmp) {
  let cid = await clientId();
  let q = encodeURIComponent(title);
  let j = await (await fetch(`https://api-v2.soundcloud.com/search/tracks?q=${q}&client_id=${cid}&limit=10`)).json();
  let norm0 = s => (s || '').toLowerCase().replace(/\(feat\.[^)]*\)/g,' ').replace(/[^a-z0-9]+/g, ' ').trim();
  let tracks = (j.collection || []).filter(t => t.kind === 'track' && t.duration >= 60 * 1000 && t.duration <= 15 * 60 * 1000 && norm0(t.title).includes(norm0(title)) && !/instrumental|karaoke|cover|piano|guitar|lofi|remix/.test(norm0(t.title)));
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

async function downloadFromAudius(title, artist, tmp) {
  let norm = s => (s || '').toLowerCase().replace(/\(feat\.[^)]*\)/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
  let j = await (await fetch('https://discoveryprovider.audius.co/v1/tracks/search?query=' + encodeURIComponent(title) + '&app_name=eavtoc', { headers: UA })).json();
  let hit = (j.data || []).find(t => norm(t.title) === norm(title) && !/instrumental|karaoke|cover/.test(norm(t.title)) && t.duration >= 60 && t.duration <= 900);
  if (!hit) return null;
  let resp = await fetch(`https://discoveryprovider.audius.co/v1/tracks/${hit.id}/stream?app_name=eavtoc`, { headers: UA });
  if (!resp.ok) return null;
  let buf = Buffer.from(await resp.arrayBuffer());
  if (buf.length < 500000) return null;
  let inp = path.join(tmp, 'audius-in'), out = path.join(tmp, 'lagu.mp3');
  fs.writeFileSync(inp, buf);
  await new Promise((res, rej) => execFile('ffmpeg', ['-y', '-v', 'error', '-i', inp, '-vn', '-codec:a', 'libmp3lame', '-b:a', '128k', out], { timeout: 180000 }, e => e ? rej(e) : res()));
  return { out, track: hit };
}
async function downloadFromArchive(title, artist, tmp) {
  let norm = s => (s || '').toLowerCase().replace(/\(feat\.[^)]*\)/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
  let q = encodeURIComponent(`title:("${title.replace(/\(feat\.[^)]*\)/i, '').trim()}") AND mediatype:(audio)`);
  let j = await (await fetch(`https://archive.org/advancedsearch.php?q=${q}&fl[]=identifier,title,creator&rows=10&output=json`, { headers: UA })).json();
  for (let doc of ((j.response && j.response.docs) || [])) {
    if (norm(doc.title) !== norm(title)) continue;
    let meta = await (await fetch(`https://archive.org/metadata/${doc.identifier}`, { headers: UA })).json();
    let file = (meta.files || []).find(f => /\.mp3$/i.test(f.name || '') && Number(f.size || 0) > 500000);
    if (!file) continue;
    let resp = await fetch(`https://archive.org/download/${doc.identifier}/${encodeURIComponent(file.name)}`, { headers: UA });
    if (!resp.ok) continue;
    let buf = Buffer.from(await resp.arrayBuffer());
    if (buf.length < 500000) continue;
    let out = path.join(tmp, 'lagu.mp3');
    fs.writeFileSync(out, buf);
    return { out, track: doc };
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
    try { got = await downloadFromJioSaavn(t.title, t.subtitle, tmp); } catch (e) {}
    if (!got) try { got = await downloadFromSoundCloud(t.title, t.subtitle, tmp); } catch (e) {}
    if (!got) try { got = await downloadFromAudius(t.title, t.subtitle, tmp); } catch (e) {}
    if (!got) try { got = await downloadFromArchive(t.title, t.subtitle, tmp); } catch (e) {}
    if (got) {
      await conn.sendFile(m.chat, got.out, `${t.title} - ${t.subtitle}.mp3`, `*${t.title}*\n${t.subtitle}`, m);
    } else {
      await m.reply(`Versi full-nya tidak ketemu di web gratis. Judulnya: ${t.title} - ${t.subtitle}`);
    }
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
};
handler.help = ['whatmusic'];
handler.tags = ['tools'];
handler.command = /^(whatmusic)$/i;
handler.limit = true;
module.exports = handler;
