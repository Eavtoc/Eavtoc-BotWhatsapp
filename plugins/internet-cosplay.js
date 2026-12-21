// Versi gratis tanpa API key: gambar anime SFW dari nekos.best (bukan konten dewasa).
const { jget, pick } = require('../lib/free');
let handler = async (m, { conn }) => {
  const cat = pick(['waifu', 'neko', 'kitsune']);
  const data = await jget('https://nekos.best/api/v2/' + cat);
  const img = data.results && data.results[0];
  if (!img) throw 'Gambar tidak ketemu, coba lagi.';
  await conn.sendFile(m.chat, img.url, 'cosplay.png', 'Cosplay anime (SFW)\nSumber: nekos.best' + (img.artist_name ? '\nArtis: ' + img.artist_name : ''), m);
};
handler.help = handler.command = ['cosplay'];
handler.tags = ['internet'];
handler.limit = true;
module.exports = handler;
