// Versi gratis tanpa API key: stickerapi.sbs (token bot di sisi server mereka)
const fetch = require('node-fetch');
const { sticker5 } = require('../lib/sticker');
let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh: ${usedPrefix + command} https://t.me/addstickers/UtyaDuck`;
  let name = text.trim().replace(/^.*addstickers\//, '').replace(/[^A-Za-z0-9_]/g, '');
  if (!name) throw 'Nama pack tidak valid.';
  await m.reply(global.wait);
  let res = await fetch('https://stickerapi.sbs/api/telegram/stickers/' + name);
  if (!res.ok) throw 'Pack tidak ditemukan.';
  let data = await res.json();
  if (!data.stickers || !data.stickers.length) throw 'Pack kosong/tidak ditemukan.';
  await m.reply(`Pack *${data.title}* (${data.count} stiker). Mengirim ${Math.min(12, data.count)} stiker pertama...`);
  for (let s of data.stickers.slice(0, 12)) {
    let buf = await (await fetch('https://stickerapi.sbs' + s.preview)).buffer().catch(() => null);
    let st = buf && await sticker5(buf, false, global.packname, global.author).catch(() => null);
    if (st) await conn.sendFile(m.chat, st, 'sticker.webp', '', m).catch(() => {});
  }
};
handler.help = ['telesticker <link pack>'];
handler.tags = ['sticker'];
handler.command = /^(telesticker|stele)$/i;
handler.limit = true;
module.exports = handler;
