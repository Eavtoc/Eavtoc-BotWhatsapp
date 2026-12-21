// Versi gratis tanpa API key: scraping halaman detail anichin.moe
const fetch = require('node-fetch');
const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36' };
const BASE = 'https://anichin.moe';
const strip = h => h.replace(/<[^>]+>/g, ' ').replace(/&#8220;|&#8221;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh: ${usedPrefix + command} perfect world`;
  await m.reply(global.wait);
  let slug = text.trim().toLowerCase().replace(/^.*anichin\.moe\//, '').replace(/\/$/, '');
  slug = slug.replace(/\s+/g, '-');
  let pageUrl = /^[a-z0-9-]+$/.test(slug) ? `${BASE}/${slug}/` : null;
  let html = pageUrl ? await (await fetch(pageUrl, { headers: UA })).text() : '';
  if (!html || !/Sinopsis/.test(html)) {
    let search = await (await fetch(BASE + '/?s=' + encodeURIComponent(text), { headers: UA })).text();
    let eps = [...new Set([...search.matchAll(/href="\/([a-z0-9-]+)-episode-\d+-subtitle-indonesia\/"/g)].map(x => x[1]))];
    if (!eps.length) throw 'Donghua tidak ditemukan di Anichin.';
    pageUrl = `${BASE}/${eps[0]}/`;
    html = await (await fetch(pageUrl, { headers: UA })).text();
  }
  let title = strip((html.match(/<title>([^<]+)<\/title>/) || [])[1] || text).replace(/\s*-\s*Anichin.*$/, '');
  let img = (html.match(/property="og:image" content="([^"]+)"/) || [])[1];
  if (img && img.startsWith('/')) img = BASE + img;
  let field = name => { let mm = html.match(new RegExp(name + ':\\s*(?:<[^>]+>\\s*)*([^<]{1,80})')); return mm ? strip(mm[1]) : ''; };
  let syn = '';
  let si = html.indexOf('Sinopsis');
  if (si > 0) syn = strip(html.slice(si, si + 2500)).replace(/^Sinopsis\s*/, '').slice(0, 700);
  let genres = [...new Set([...html.matchAll(/href="\/genre\/([a-z0-9-]+)\/"/g)].map(x => x[1].replace(/-/g, ' ')))].slice(0, 8);
  let caption = `*${title}*` +
    (field('Status') ? `\nStatus: ${field('Status')}` : '') +
    (field('Studio') ? `\nStudio: ${field('Studio')}` : '') +
    (field('Tanggal rilis') ? `\nRilis: ${field('Tanggal rilis')}` : '') +
    (genres.length ? `\nGenre: ${genres.join(', ')}` : '') +
    (syn ? `\n\n${syn}...` : '') + `\n\n${pageUrl}`;
  if (img) await conn.sendFile(m.chat, img, 'anichin.jpg', caption, m);
  else await m.reply(caption);
};
handler.command = handler.help = ['anichindetail'];
handler.tags = ['internet'];
handler.limit = true;
module.exports = handler;
