// Versi gratis tanpa API key: screenshot thum.io ukuran HP/tablet
let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh: ${usedPrefix + command} https://eavtoc.my.id`;
  let url = text.trim(); if (!/^https?:\/\//.test(url)) url = 'https://' + url;
  await m.reply(global.wait);
  let size = command === 'sstablet' ? 'width/768/crop/1024' : 'width/390/crop/844';
  await conn.sendFile(m.chat, `https://image.thum.io/get/${size}/wait/5/` + url, 'sshp.png', url, m);
};
handler.help = ['sshp', 'sshandphone', 'sstablet'];
handler.tags = ['tools'];
handler.command = ['sshp', 'sshandphone', 'sstablet'];
handler.limit = true;
module.exports = handler;
