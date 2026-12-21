const sharp = require('sharp');

let handler = async (m, { conn }) => {
  let q = m.quoted ? m.quoted : m;
  let mime = (q.msg || q).mimetype || '';
  if (!/image/.test(mime)) throw 'Kirim atau balas foto dengan perintah .hd';
  await m.reply(global.wait);
  let img = await q.download();
  let meta = await sharp(img).metadata();
  let out = await sharp(img)
    .resize({ width: Math.min((meta.width || 512) * 2, 2048), kernel: 'lanczos3' })
    .sharpen({ sigma: 1.2 })
    .jpeg({ quality: 92 })
    .toBuffer();
  await conn.sendMessage(m.chat, { image: out, caption: 'Sudah di-HD-kan 2x.', jpegThumbnail: await sharp(out).resize(200, 200).jpeg({ quality: 60 }).toBuffer() }, { quoted: m });
};
handler.help = ['hd'];
handler.tags = ['tools'];
handler.command = /^(hd|remini|hd2|remini2)$/i;
handler.limit = true;
module.exports = handler;
