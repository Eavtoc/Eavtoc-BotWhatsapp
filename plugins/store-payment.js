const fs = require('fs');
const sharp = require('sharp');
let handler = async (m, { conn }) => {
  let img = fs.readFileSync('./qris-eavtoc.png');
  await conn.sendMessage(m.chat, { image: img, caption: 'Silahkan scan QRIS ini untuk pembayaran sewa bot.', jpegThumbnail: await sharp(img).resize(200, 200).jpeg({ quality: 60 }).toBuffer() }, { quoted: m });
};
handler.help = ['paymentbot/qrisbot'];
handler.tags = ['store'];
handler.command = /^(paybot|paymentbot|qrisbot)$/i;
module.exports = handler;
