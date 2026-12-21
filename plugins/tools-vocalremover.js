// Versi gratis tanpa API key: ffmpeg lokal, kurangi kanal tengah (vokal biasanya di tengah stereo)
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFile } = require('child_process');
let handler = async (m, { conn, usedPrefix, command }) => {
  let q = m.quoted ? m.quoted : m;
  let mime = (q.msg || q).mimetype || '';
  if (!/audio|video/.test(mime)) throw `Balas audio/lagu dengan perintah ${usedPrefix + command}`;
  await m.reply(global.wait);
  let buf = await q.download();
  let inp = path.join(os.tmpdir(), 'vr-in-' + Date.now());
  let out = path.join(os.tmpdir(), 'vr-out-' + Date.now() + '.mp3');
  fs.writeFileSync(inp, buf);
  try {
    await new Promise((res, rej) => execFile('ffmpeg', ['-y', '-v', 'error', '-i', inp, '-af', 'pan=stereo|c0=c0-c1|c1=c1-c0,loudnorm', '-codec:a', 'libmp3lame', '-b:a', '160k', out], { timeout: 300000 }, e => e ? rej(e) : res()));
    await conn.sendFile(m.chat, out, 'tanpa-vokal.mp3', 'Hasil vocal remover (metode kanal tengah, paling bagus kalau vokal di tengah stereo)', m);
  } finally { fs.unlink(inp, () => {}); fs.unlink(out, () => {}); }
};
handler.command = handler.help = ['vocalremover', 'instrumenremover'];
handler.tags = ['tools'];
handler.limit = true;
module.exports = handler;
