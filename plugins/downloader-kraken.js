// Versi gratis tanpa API key: alur token halaman KrakenFiles, cadangan resolver gratis Nexora
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36';

async function krakenDirect(url) {
  let r = await fetch(url, { headers: { 'User-Agent': UA } });
  let html = await r.text();
  if (r.status === 404 || /File not found/i.test(html)) throw 'File KrakenFiles tidak ketemu, mungkin sudah dihapus.';
  let cookies = (r.headers.getSetCookie ? r.headers.getSetCookie() : []).map(c => c.split(';')[0]).join('; ');
  let name = (html.match(/<title>([^<]+)/i) || [])[1]?.replace(/\s*[-|].*$/, '').trim() || 'file';
  let direct = (html.match(/href="([^"]*(?:\/download\/|download_url)[^"]*)"/i) || [])[1];
  if (direct) return { name, url: new URL(direct.replace(/&amp;/g, '&'), url).href };
  let token = (html.match(/name="dl-token"[^>]*value="([^"]+)"/i) || html.match(/value="([^"]+)"[^>]*name="dl-token"/i) || [])[1];
  let hash = (html.match(/data-file-hash="([^"]+)"/i) || url.match(/\/view\/([A-Za-z0-9]+)/) || [])[1];
  if (!token || !hash) throw 'Token unduhan KrakenFiles tidak ketemu.';
  let body = new URLSearchParams({ 'dl-token': token });
  let pr = await fetch(`https://krakenfiles.com/download/${hash}`, {
    method: 'POST',
    headers: { 'User-Agent': UA, Referer: url, Cookie: cookies, 'Content-Type': 'application/x-www-form-urlencoded', 'X-Requested-With': 'XMLHttpRequest' },
    body
  });
  let t = await pr.text();
  let dl = null;
  try { let j = JSON.parse(t); dl = j.url || j.download_url || j.data?.url; } catch {}
  if (!dl) dl = (t.match(/https?:\\?\/\\?\/[^\s"'<>]+/) || [])[0]?.replace(/\\\//g, '/');
  if (!dl || /captcha/i.test(t)) throw 'KrakenFiles minta captcha, jadi link langsungnya tidak bisa diambil otomatis.';
  return { name, url: dl };
}

async function nexora(url) {
  let r = await fetch('https://nexora.vixzz.biz.id/api/download', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url })
  });
  let j = await r.json().catch(() => null);
  let f = j?.data?.file;
  if (!j?.success || !f?.url) throw new Error(j?.error || 'resolver gagal');
  return { name: f.name || 'file', url: f.url, size: f.sizeText || '' };
}

async function kraken(url) {
  try { return await krakenDirect(url); }
  catch (e) {
    if (/tidak ketemu|sudah dihapus/.test(e.message || e)) throw e;
    return await nexora(url).catch(() => { throw e; });
  }
}

let handler = async (m, { conn, text, usedPrefix, command }) => {
  let url = (text || '').match(/https?:\/\/\S+/)?.[0];
  if (!url) throw `Masukkan link KrakenFiles!\n${usedPrefix + command} https://krakenfiles.com/view/.../file.html`;
  if (!/krakenfiles\.com/i.test(url)) throw 'Itu bukan link KrakenFiles.';
  await m.reply(global.wait);
  let d = await kraken(url);
  await conn.sendMessage(m.chat, {
    document: { url: d.url }, fileName: d.name, mimetype: 'application/octet-stream',
    caption: `Nama: ${d.name}${d.size ? `\nUkuran: ${d.size}` : ''}`
  }, { quoted: m });
};
handler.help = ['krakendownload'].map(v => v + ' <url>');
handler.tags = ['downloader'];
handler.command = /^(krakendl|krakendownload)$/i;
handler.limit = true;
handler.register = false;
handler.premium = false;
module.exports = handler;
module.exports.kraken = kraken;
