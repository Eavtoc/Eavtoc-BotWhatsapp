// Versi gratis tanpa API key: screenshot thum.io
let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh: ${usedPrefix + command} https://eavtoc.my.id`;
  let url = text.trim(); if (!/^https?:\/\//.test(url)) url = 'https://' + url;
  await m.reply(global.wait);
  await conn.sendFile(m.chat, 'https://image.thum.io/get/width/1280/crop/720/wait/5/' + url, 'ssweb.png', url, m);
};
handler.help = ['ssweb', 'sspc'];
handler.tags = ['tools'];
handler.command = ['ssweb', 'sspc', 'ss'];
handler.limit = true;
module.exports = handler;
