// Img2prompt gratis: OVHcloud AI Endpoints Qwen2.5-VL tanpa API key
const { aiVision } = require('../lib/vision');
let handler = async (m) => {
  let q = m.quoted ? m.quoted : m;
  let mime = (q.msg || q).mimetype || '';
  if (!/image/.test(mime)) throw 'Kirim atau balas foto dengan perintah .img2prompt';
  await m.reply(global.wait);
  let img = await q.download();
  let out = await aiVision(img, 'Write a detailed English prompt to recreate this image with an AI image generator. Describe subject, style, colors, lighting, composition. Output only the prompt.');
  await m.reply(out);
};
handler.help = ['img2prompt'];
handler.command = ['img2prompt'];
handler.tags = ['tools'];
handler.limit = true;
module.exports = handler;
