// Versi gratis tanpa API key: gambar anime acak dari nekos.best
const fetch = require('node-fetch');
let handler = async (m, { conn }) => {
  let cats = ['waifu', 'neko', 'husbando', 'kitsune'];
  let cat = cats[Math.floor(Math.random() * cats.length)];
  let data = await (await fetch('https://nekos.best/api/v2/' + cat)).json().catch(() => null);
  let r = data && data.results && data.results[0];
  if (!r) throw 'Gagal mengambil gambar anime.';
  await conn.sendFile(m.chat, r.url, 'anime.jpg', `Story anime (${cat})${r.artist_name ? '\nArtist: ' + r.artist_name : ''}`, m);
};
handler.help = ['storyanime'];
handler.tags = ['downloader'];
handler.command = /^(storyanime)$/i;
handler.limit = true;
module.exports = handler;
