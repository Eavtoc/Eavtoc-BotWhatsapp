// Agedetect gratis: OVHcloud AI Endpoints Qwen2.5-VL tanpa API key (perkiraan saja)
const { aiVision } = require('../lib/vision');
let handler = async (m) => {
  let q = m.quoted ? m.quoted : m;
  let mime = (q.msg || q).mimetype || '';
  if (!/image/.test(mime)) throw 'Kirim atau balas foto wajah dengan perintah .agedetect';
  await m.reply(global.wait);
  let img = await q.download();
  let out = await aiVision(img, 'Perkirakan umur orang di foto ini dalam bahasa Indonesia. Jawab singkat: perkiraan umur atau rentang umur, dan jenis kelamin bila jelas. Bila tidak ada wajah manusia, bilang tidak ada wajah. Ini hanya perkiraan kasar.');
  await m.reply(out + '\n\nCatatan: ini perkiraan AI, bukan umur pasti.');
};
handler.help = handler.command = ['age', 'agedetect', 'agedetector'];
handler.tags = ['tools'];
handler.premium = false;
handler.limit = true;
module.exports = handler;
