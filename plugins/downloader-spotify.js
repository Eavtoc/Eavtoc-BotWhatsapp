// Versi gratis tanpa API key: info + preview 30 detik dari embed Spotify
const fetch = require('node-fetch');
const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36' };
let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh: ${usedPrefix + command} https://open.spotify.com/track/xxxx`;
  let id = (text.match(/track\/([A-Za-z0-9]+)/) || [])[1];
  if (!id) {
    // cari lewat DuckDuckGo
    let q = encodeURIComponent('site:open.spotify.com/track ' + text);
    let html = await (await fetch('https://lite.duckduckgo.com/lite/?q=' + q, { headers: UA })).text();
    let found = (html.match(/open\.spotify\.com\/track\/[A-Za-z0-9]+/) || [])[0] || '';
    id = (found.match(/track\/([A-Za-z0-9]+)/) || [])[1];
  }
  if (!id) throw 'Lagu tidak ditemukan. Kirim link track Spotify-nya langsung.';
  await m.reply(global.wait);
  let html = await (await fetch('https://open.spotify.com/embed/track/' + id, { headers: UA })).text();
  let preview = (html.match(/"audioPreview":\{"url":"([^"]+)"/) || [])[1];
  let title = (html.match(/"name":"([^"]+)","duration_ms"/) || html.match(/<title>([^<]+)<\/title>/) || [])[1] || 'Spotify Track';
  let artist = (html.match(/"artists":\[\{"name":"([^"]+)"/) || [])[1] || '';
  if (!preview) throw 'Preview lagu ini tidak tersedia dari Spotify.';
  await conn.sendFile(m.chat, preview, title + '.mp3', `*${title}*${artist ? '\n' + artist : ''}\nPreview 30 detik (versi gratis, full lagu hanya di aplikasi Spotify)\nhttps://open.spotify.com/track/${id}`, m);
};
handler.help = ['spotify <link/judul>'];
handler.tags = ['downloader'];
handler.command = /^(spotify)$/i;
handler.limit = true;
module.exports = handler;
