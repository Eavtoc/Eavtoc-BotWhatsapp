// Versi gratis tanpa API key: gambar gaya dibuat Pollinations dari deskripsi teks.
// Image-to-image Pollinations (kontext) butuh API key, jadi foto tidak diubah langsung.
const fetch = require('node-fetch');
let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Tulis deskripsi orangnya, contoh: ${usedPrefix + command} cowok rambut hitam pakai jaket\nCatatan: versi gratis membuat gambar dari deskripsi, bukan mengubah foto langsung.`;
  await m.reply(global.wait);
  const prompt = 'anime style portrait, vibrant colors, clean line art, studio anime illustration, ' + text.slice(0, 300);
  const url = 'https://image.pollinations.ai/prompt/' + encodeURIComponent(prompt) + '?width=1024&height=1024&nologo=true&seed=' + Math.floor(Math.random() * 99999);
  for (let attempt = 0; attempt < 2; attempt++) {
    const r = await fetch(url);
    if (r.ok && /image/.test(r.headers.get('content-type') || '')) {
      const buf = await r.buffer();
      return conn.sendFile(m.chat, buf, 'hasil.jpg', 'Jadi Anime: ' + text, m);
    }
    if (attempt === 0) await new Promise(res => setTimeout(res, 50000)); // limit gratis 1 gambar/45 detik
  }
  throw 'Server gambar gratis lagi penuh/limit. Coba lagi sebentar lagi.';
};
handler.help = ['jadianime'];
handler.command = ['toanime', 'jadianime'];
handler.tags = ['maker'];
handler.premium = false;
handler.limit = true;
module.exports = handler;
