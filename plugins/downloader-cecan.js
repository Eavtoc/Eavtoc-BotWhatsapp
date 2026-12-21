// Versi gratis tanpa API key: gambar anime SFW dari nekos.best.
// Foto orang asli per negara/idol tidak ada sumber gratis yang aman, jadi diganti gambar anime non-dewasa.
const { jget, pick } = require('../lib/free');
let handler = async (m, { conn, command }) => {
  const cat = pick(['waifu', 'neko', 'kitsune']);
  const data = await jget('https://nekos.best/api/v2/' + cat);
  const img = data.results && data.results[0];
  if (!img) throw 'Gambar tidak ketemu, coba lagi.';
  await conn.sendFile(m.chat, img.url, 'cecan.png', 'Gambar anime SFW (' + command + ')\nVersi gratis: bukan foto orang asli.\nSumber: nekos.best' + (img.artist_name ? '\nArtis: ' + img.artist_name : ''), m);
};
handler.command = ['china','vietnam','thailand','indonesia','korea','japan','malaysia','justinaxie','jeni','jiso','ryujin','rose','hijaber'];
handler.help = handler.command;
handler.tags = ['downloader'];
handler.limit = true;
module.exports = handler;
