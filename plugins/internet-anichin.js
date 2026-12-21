// Versi gratis tanpa API key: scraping anichin.moe (update episode terbaru / pencarian)
const fetch = require('node-fetch');
const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36' };
const BASE = 'https://anichin.moe';
const titleOf = slug => slug.replace(/-episode-(\d+)-subtitle-indonesia$/, ' Episode $1').replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
let handler = async (m, { text }) => {
  await m.reply(global.wait);
  let url = text ? BASE + '/?s=' + encodeURIComponent(text) : BASE + '/';
  let html = await (await fetch(url, { headers: UA })).text();
  let eps;
  if (text) {
    let words = text.toLowerCase().split(/\s+/);
    eps = [...new Set([...html.matchAll(/href="\/([a-z0-9-]+)\/"/g)].map(x => x[1]))]
      .filter(slug => words.every(w => slug.includes(w)) && !/^(anime|blog|bookmark|genre|studio|schedule|ongoing|completed|movie)$/.test(slug))
      .sort((a, b) => a.length - b.length);
  } else {
    eps = [...new Set([...html.matchAll(/href="\/([a-z0-9-]+-episode-\d+-subtitle-indonesia)\/"/g)].map(x => x[1]))];
  }
  if (!eps.length) throw 'Tidak ada hasil di Anichin.';
  let out = eps.slice(0, 15).map((s, i) => `${i + 1}. ${titleOf(s)}\n${BASE}/${s}/`).join('\n\n');
  await m.reply(`*Anichin${text ? ' — hasil cari: ' + text : ' — episode terbaru'}*\n\n${out}`);
};
handler.command = handler.help = ['anichin'];
handler.tags = ['internet'];
handler.limit = true;
module.exports = handler;
