// Versi gratis tanpa API key: ambil og:video dari halaman template CapCut publik
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36';
const unesc = s => String(s || '').replace(/&amp;/g, '&').replace(/\\u002F/gi, '/').replace(/\\\//g, '/');

async function capcut(url) {
  let r = await fetch(url, { headers: { 'User-Agent': UA, Referer: 'https://www.capcut.com/' }, redirect: 'follow' });
  let finalUrl = r.url || url;
  let html = await r.text();
  let id = (finalUrl.match(/template-detail\/(\d+)/) || html.match(/template-detail\/(\d+)/) || [])[1];
  if (id && !/template-detail\//.test(finalUrl)) {
    r = await fetch(`https://www.capcut.com/template-detail/${id}`, { headers: { 'User-Agent': UA, Referer: 'https://www.capcut.com/' } });
    html = await r.text();
  }
  let video = unesc((html.match(/property="og:video(?::url|:secure_url)?"[^>]*content="([^"]+)"/i) || html.match(/content="([^"]+)"[^>]*property="og:video/i) || [])[1]);
  if (!video) video = unesc((html.match(/"(?:video_url|download_url|play_url)":"([^"]+)"/) || [])[1]);
  let title = unesc((html.match(/property="og:title"[^>]*content="([^"]+)"/i) || [])[1] || 'CapCut').replace(/^CapCut template:\s*/i, '');
  if (!video) throw 'Video template tidak ketemu. Link mungkin bukan template publik atau sudah dihapus.';
  return { video, title };
}

let handler = async (m, { conn, text, usedPrefix, command }) => {
  let url = (text || '').match(/https?:\/\/\S+/)?.[0];
  if (!url) throw `Masukkan link CapCut!\n${usedPrefix + command} https://www.capcut.com/template-detail/...`;
  if (!/capcut\.com/i.test(url)) throw 'Itu bukan link CapCut.';
  await m.reply(global.wait);
  let { video, title } = await capcut(url);
  await conn.sendFile(m.chat, video, 'capcut.mp4', title, m);
};
handler.help = handler.command = ['capcut', 'cc', 'capcutdl', 'ccdl'];
handler.tags = ['downloader'];
handler.limit = true;
handler.group = false;
module.exports = handler;
module.exports.capcut = capcut;
