// Versi gratis tanpa API key: Emoji Kitchen Google (gstatic), coba semua tanggal rilis & urutan
const fetch = require('node-fetch');
const { sticker5 } = require('../lib/sticker');
const DATES = ['20201001','20210218','20210521','20210831','20211115','20220110','20220506','20220815','20221101','20230126','20230418','20230803','20231113','20240129','20240530','20241021','20250107'];
const cp = e => 'u' + [...e][0].codePointAt(0).toString(16);
let handler = async (m, { conn, text, usedPrefix, command }) => {
  let emojis = (text || '').match(/\p{Extended_Pictographic}/gu) || [];
  if (emojis.length < 2) throw `Contoh: ${usedPrefix + command} 😀+🔥`;
  let [a, b] = [cp(emojis[0]), cp(emojis[1])];
  for (let d of DATES) {
    for (let [x, y] of [[a, b], [b, a]]) {
      let url = `https://www.gstatic.com/android/keyboard/emojikitchen/${d}/${x}/${x}_${y}.png`;
      let res = await fetch(url).catch(() => null);
      if (res && res.ok) {
        let buf = await res.buffer();
        let st = await sticker5(buf, false, global.packname, global.author).catch(() => null);
        if (st) return conn.sendFile(m.chat, st, 'sticker.webp', '', m);
      }
    }
  }
  throw 'Kombinasi emoji itu tidak ada di Emoji Kitchen. Coba pasangan lain.';
};
handler.help = ['emojimix <emoji>+<emoji>'];
handler.tags = ['sticker'];
handler.command = /^(emojimix)$/i;
handler.limit = true;
module.exports = handler;
