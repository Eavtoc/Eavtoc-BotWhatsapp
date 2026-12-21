// Versi gratis tanpa API key: ambil media dari halaman note RedNote/Xiaohongshu publik
const UA = 'Mozilla/5.0 (Linux; Android 15) AppleWebKit/537.36 Chrome/131 Mobile Safari/537.36';
const unesc = s => String(s || '').replace(/&amp;/g, '&').replace(/\\u002F/gi, '/').replace(/\\\//g, '/');

async function rednote(url) {
  let r = await fetch(url, { headers: { 'User-Agent': UA, Referer: 'https://www.xiaohongshu.com/', 'Accept-Language': 'en-US,en;q=0.9' }, redirect: 'follow' });
  let html = await r.text();
  let title = unesc((html.match(/property="og:title"[^>]*content="([^"]+)"/i) || [])[1] || 'RedNote').replace(/\s*-\s*rednote$/i, '');
  let video = unesc((html.match(/property="og:video(?::url|:secure_url)?"[^>]*content="([^"]+)"/i) || [])[1])
    || unesc((html.match(/"masterUrl":"([^"]+)"/) || [])[1]);
  if (video) return { video, title };
  let images = [...new Set([...html.matchAll(/"urlDefault":"([^"]+)"/g)].map(x => unesc(x[1])))];
  if (!images.length) {
    let og = unesc((html.match(/property="og:image"[^>]*content="([^"]+)"/i) || [])[1]);
    if (og) images = [og];
  }
  if (!images.length) throw 'Media tidak ketemu. Note mungkin privat, butuh login, atau link share sudah kedaluwarsa. Kirim link share baru dari aplikasi.';
  return { images: images.slice(0, 10), title };
}

let handler = async (m, { conn, text, usedPrefix, command }) => {
  let url = (text || '').match(/https?:\/\/\S+/)?.[0];
  if (!url) throw `Masukkan link RedNote/Xiaohongshu!\n${usedPrefix + command} https://xhslink.com/...`;
  if (!/(xiaohongshu\.com|xhslink\.(com|cn)|rednote\.com)/i.test(url)) throw 'Itu bukan link RedNote/Xiaohongshu.';
  await m.reply(global.wait);
  let d = await rednote(url);
  if (d.video) await conn.sendFile(m.chat, d.video, 'rednote.mp4', d.title, m);
  else for (let img of d.images) await conn.sendFile(m.chat, img, null, d.title, m);
};
handler.help = ['xiaohongshu', 'rednote'];
handler.command = /^(xiaohongshu|xhs|xhsdl|rednote)$/i;
handler.tags = ['downloader'];
handler.limit = true;
handler.premium = false;
module.exports = handler;
module.exports.rednote = rednote;
