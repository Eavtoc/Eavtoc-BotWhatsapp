// Versi gratis tanpa API key: scraping chordindonesia.com
const fetch = require('node-fetch');
const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36' };
const strip = h => h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').trim();
let handler = async (m, { text, usedPrefix, command }) => {
  if (!text) throw `Contoh: ${usedPrefix + command} bangkit dan percaya`;
  await m.reply(global.wait);
  let html = await (await fetch('https://www.chordindonesia.com/?s=' + encodeURIComponent(text), { headers: UA })).text();
  let links = [...new Set([...html.matchAll(/href="(https:\/\/www\.chordindonesia\.com\/[a-z0-9-]+)"/g)].map(x => x[1]))]
    .filter(u => !/\/(0-9|a|b|biografi|blog)$/.test(u));
  if (!links.length) throw 'Chord tidak ditemukan.';
  let words = text.toLowerCase().split(/\s+/);
  let best = links.sort((a, b) => words.filter(w => b.includes(w)).length - words.filter(w => a.includes(w)).length)[0];
  let page = await (await fetch(best, { headers: UA })).text();
  let pre = (page.match(/<pre>([\s\S]*?)<\/pre>/) || [])[1];
  if (!pre) throw 'Isi chord tidak ditemukan di halaman.';
  let title = strip((page.match(/<title>([^<]+)<\/title>/) || [])[1] || 'Chord');
  let body = strip(pre);
  await m.reply(`*${title}*\n\n${body.slice(0, 3500)}${body.length > 3500 ? '\n... (dipotong)\n' + best : ''}`);
};
handler.help = ['chord <judul lagu>'];
handler.tags = ['internet'];
handler.command = /^(chord)$/i;
handler.limit = true;
module.exports = handler;
