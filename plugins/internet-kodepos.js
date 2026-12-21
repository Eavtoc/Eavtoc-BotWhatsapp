// Versi gratis tanpa API key: dataset kode pos Indonesia (github pentagonal/Indonesia-Postal-Code), di-cache di memori
const fetch = require('node-fetch');
let cache = null;
async function load() {
  if (cache) return cache;
  let csv = await (await fetch('https://raw.githubusercontent.com/pentagonal/Indonesia-Postal-Code/master/Csv/Comma/first_row_header_db_postal_code_data.csv')).text();
  cache = csv.split('\n').slice(1).map(l => l.split(',')).filter(r => r.length >= 6);
  return cache;
}
let handler = async (m, { text, usedPrefix, command }) => {
  if (!text) throw `Contoh: ${usedPrefix + command} mlangsen blora\natau: ${usedPrefix + command} 58219`;
  await m.reply(global.wait);
  let rows = await load();
  let q = text.trim().toLowerCase();
  let hits;
  if (/^\d{5}$/.test(q)) hits = rows.filter(r => r[5].trim() === q);
  else {
    let words = q.split(/\s+/);
    hits = rows.filter(r => { let s = (r[1] + ' ' + r[2] + ' ' + r[3]).toLowerCase(); return words.every(w => s.includes(w)); });
  }
  if (!hits.length) throw 'Kode pos tidak ditemukan. Coba nama kelurahan/kecamatan/kota.';
  let out = hits.slice(0, 10).map(r => `• ${r[5].trim()} — ${r[1]}, ${r[2]}, ${r[3]}`).join('\n');
  await m.reply(`Hasil kode pos *${text}* (${hits.length} ditemukan):\n${out}${hits.length > 10 ? '\n...dan lainnya, persempit kata kunci.' : ''}`);
};
handler.help = ['kodepos <daerah/kode>'];
handler.tags = ['internet'];
handler.command = /^(kodepos)$/i;
module.exports = handler;
