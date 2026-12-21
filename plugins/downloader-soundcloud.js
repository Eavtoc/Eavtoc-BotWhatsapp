// Versi gratis tanpa API key: client_id publik dari halaman SoundCloud + stream HLS -> mp3 via ffmpeg
const fetch = require('node-fetch');
const fs = require('fs');
const os = require('os');
const path = require('path');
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
  throw 'Gagal mengambil client_id SoundCloud.';
}
let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text || !/soundcloud\.com\//.test(text)) throw `Contoh: ${usedPrefix + command} https://soundcloud.com/artis/judul-lagu`;
  await m.reply(global.wait);
  let cid = await clientId();
  let track = await (await fetch('https://api-v2.soundcloud.com/resolve?url=' + encodeURIComponent(text.trim()) + '&client_id=' + cid)).json();
  if (!track || track.kind !== 'track') throw 'Track tidak ditemukan.';
  if (track.duration > 15 * 60 * 1000) throw 'Track lebih dari 15 menit, terlalu besar untuk bot.';
  let tc = (track.media.transcodings || []).find(t => t.format.protocol === 'hls');
  if (!tc) throw 'Stream tidak tersedia untuk track ini.';
  let stream = await (await fetch(tc.url + '?client_id=' + cid)).json();
  if (!stream.url) throw 'Gagal mengambil stream.';
  let out = path.join(os.tmpdir(), 'sc-' + Date.now() + '.mp3');
  await new Promise((res, rej) => execFile('ffmpeg', ['-y', '-v', 'error', '-i', stream.url, '-vn', '-codec:a', 'libmp3lame', '-b:a', '128k', out], { timeout: 180000 }, e => e ? rej(e) : res()));
  try {
    await conn.sendFile(m.chat, out, (track.title || 'soundcloud') + '.mp3', `*${track.title}*\n${track.user ? track.user.username : ''}`, m);
  } finally { fs.unlink(out, () => {}); }
};
handler.help = ['soundcloud <url>'];
handler.tags = ['downloader'];
handler.command = /^(s(ound)?cloud)$/i;
handler.limit = true;
module.exports = handler;
