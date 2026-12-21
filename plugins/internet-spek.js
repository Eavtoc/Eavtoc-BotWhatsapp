// Versi gratis tanpa API key: cari halaman GSMArena lewat DuckDuckGo, lalu scraping tabel spek
const fetch = require('node-fetch');
const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36' };
const strip = h => h.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh: ${usedPrefix + command} iphone 15`;
  await m.reply(global.wait);
  let words = text.toLowerCase().split(/\s+/);
  const alias = { iphone: 'apple', ipad: 'apple', galaxy: 'samsung', redmi: 'xiaomi', poco: 'xiaomi', pixel: 'google', xperia: 'sony', rog: 'asus', zenfone: 'asus', narzo: 'realme', nord: 'oneplus' };
  let brandWord = alias[words[0]] || words[0];
  let urls = [];
  let makers = await (await fetch('https://www.gsmarena.com/makers.php3', { headers: UA })).text().catch(() => '');
  let brand = (makers.match(new RegExp('href="(' + brandWord + '-phones-\\d+\\.php)"')) || [])[1];
  if (brand) {
    let id = brand.match(/-(\d+)\.php/)[1];
    let pages = [brand, `${brandWord}-phones-f-${id}-0-p2.php`, `${brandWord}-phones-f-${id}-0-p3.php`, `${brandWord}-phones-f-${id}-0-p4.php`];
    for (let p of pages) {
      let html = await (await fetch('https://www.gsmarena.com/' + p, { headers: UA })).text().catch(() => '');
      urls.push(...[...html.matchAll(/href="([a-z0-9_]+-\d+\.php)"/g)].map(x => 'https://www.gsmarena.com/' + x[1]));
      if (urls.some(u => words.every(w => u.includes(w)))) break;
    }
    urls = [...new Set(urls)].filter(u => words.some(w => u.includes(w)))
      .sort((a, b) => words.filter(w => b.includes(w)).length - words.filter(w => a.includes(w)).length || a.length - b.length);
  }
  if (!urls.length) {
    let q = encodeURIComponent('site:gsmarena.com ' + text);
    let html = await (await fetch('https://lite.duckduckgo.com/lite/?q=' + q, { headers: UA })).text().catch(() => '');
    urls = [...new Set([...html.matchAll(/gsmarena\.com\/[a-z0-9_]+-\d+\.php/g)].map(x => 'https://www.' + x[0]))]
      .filter(u => words.some(w => u.includes(w)));
  }
  if (!urls.length) throw 'HP tidak ditemukan.';
  let page = await (await fetch(urls[0], { headers: UA })).text();
  let title = strip((page.match(/<h1[^>]*>([^<]+)<\/h1>/) || [])[1] || text);
  let img = (page.match(/property="og:image" content="([^"]+)"/) || page.match(/specs-photo-main[\s\S]{0,300}?<img[^>]+src="?([^"\s>]+)/) || [])[1];
  let want = ['Announced', 'Status', 'Dimensions', 'Weight', 'Type', 'Size', 'Resolution', 'OS', 'Chipset', 'CPU', 'GPU', 'Internal', 'Single', 'Selfie camera', 'Battery', 'Charging', 'SIM', 'Colors', 'Price'];
  let rows = [...page.matchAll(/<td class="ttl"[^>]*>(?:<a[^>]*>)?([^<]+)(?:<\/a>)?<\/td>\s*<td class="nfo"[^>]*>([\s\S]*?)<\/td>/g)]
    .map(x => [strip(x[1]), strip(x[2])]).filter(([k, v]) => v && want.some(w => k.startsWith(w)));
  let seen = new Set(); rows = rows.filter(([k]) => !seen.has(k) && seen.add(k)).slice(0, 18);
  if (!rows.length) throw 'Spek tidak terbaca dari GSMArena.';
  let caption = `*${title}*\n` + rows.map(([k, v]) => `${k}: ${v}`).join('\n') + `\n\n${urls[0]}`;
  if (img) await conn.sendFile(m.chat, img, 'hp.jpg', caption, m);
  else await m.reply(caption);
};
handler.command = handler.help = ['spek', 'gsmarena', 'spesifikasi'];
handler.tags = ['internet'];
handler.limit = true;
module.exports = handler;
