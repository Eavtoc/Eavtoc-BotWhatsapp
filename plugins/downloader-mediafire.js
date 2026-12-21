// Versi gratis tanpa API key: ambil link unduhan langsung dari halaman MediaFire
const fetch = require('node-fetch');

let handler = async (m, { conn, text }) => {
  if (!text) throw 'Masukkan link MediaFire-nya.\nContoh: .mediafire https://www.mediafire.com/file/xxxx/namafile.zip/file';
  let url = text.trim();
  if (!/mediafire\.com\//i.test(url)) throw 'Itu bukan link MediaFire.';
  await m.reply(global.wait);
  let res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36' } });
  let html = await res.text();
  let dl = (html.match(/id="downloadButton"[^>]*href="([^"]+)"/i) || html.match(/href="(https:\/\/download[^"]+)"/i) || [])[1];
  if (!dl) throw 'Link unduhan tidak ketemu. File mungkin sudah dihapus atau butuh kata sandi.';
  dl = dl.replace(/&amp;/g, '&');
  let name = decodeURIComponent((dl.split('/').pop().replace(/\+/g,' ') || 'file').split('?')[0]);
  let size = (html.match(/Download\s*\(([^)]+)\)/i) || [])[1] || '';
  await conn.sendMessage(m.chat, {
    document: { url: dl },
    fileName: name,
    mimetype: 'application/octet-stream',
    caption: `Nama: ${name}${size ? `\nUkuran: ${size}` : ''}`
  }, { quoted: m });
};
handler.help = ['mediafire'].map(v => v + ' <url>');
handler.tags = ['downloader'];
handler.command = /^(mediafire|mf)$/i;
handler.limit = true;
module.exports = handler;
