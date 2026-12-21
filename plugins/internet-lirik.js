// Versi gratis tanpa API key: LRCLIB (lrclib.net)
const fetch = require('node-fetch');
let handler = async (m, { text, usedPrefix, command }) => {
  if (!text) throw `Contoh: ${usedPrefix + command} shape of you ed sheeran`;
  let res = await fetch('https://lrclib.net/api/search?q=' + encodeURIComponent(text), { headers: { 'User-Agent': 'EavtocBot/1.0' } });
  let data = await res.json().catch(() => []);
  let song = (data || []).find(s => s.plainLyrics);
  if (!song) throw 'Lirik tidak ditemukan.';
  let lyrics = song.plainLyrics.trim();
  let cut = lyrics.length > 1500;
  await m.reply(`*${song.trackName}*\n${song.artistName}${song.albumName ? ' — ' + song.albumName : ''}\n\n${lyrics.slice(0, 1500)}${cut ? '\n\n... (dipotong, lirik lengkap: https://lrclib.net)' : ''}`);
};
handler.help = ['lirik'].map(v => v + ' <judul lagu>');
handler.tags = ['internet'];
handler.command = /^(lirik|lyrics|lyric)$/i;
module.exports = handler;
