// Versi gratis tanpa API key: info share langsung dari TeraBox, link unduh lewat resolver gratis Nexora
// (dlink langsung dari TeraBox untuk tamu ditolak errno -6, butuh login)
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36';

async function teraboxInfo(url) {
  let surl = (url.match(/\/s\/(1[A-Za-z0-9_-]+)/) || url.match(/[?&]surl=([A-Za-z0-9_-]+)/) || [])[1];
  if (!surl) throw 'Link TeraBox tidak dikenali.';
  if (!surl.startsWith('1')) surl = '1' + surl;
  let bare = surl.slice(1);
  let r = await fetch(`https://www.terabox.com/sharing/link?surl=${bare}`, { headers: { 'User-Agent': UA, Referer: 'https://www.terabox.com/' } });
  let html = await r.text();
  let cookies = (r.headers.getSetCookie ? r.headers.getSetCookie() : []).map(c => c.split(';')[0]).join('; ');
  let tok = (html.match(/fn%28%22([0-9A-Fa-f]{64,})%22%29/) || [])[1] || '';
  let q = new URLSearchParams({ clientfrom: 'h5', psign: '0', clienttype: '0', channel: 'dubox', web: '1', app_id: '250528', jsToken: tok, shorturl: surl, root: '1', scene: '' });
  let ir = await fetch('https://www.terabox.com/api/shorturlinfo?' + q, { headers: { 'User-Agent': UA, Referer: 'https://www.terabox.com/', Cookie: cookies, Accept: 'application/json' } });
  let j = await ir.json().catch(() => null);
  if (!j || j.errno !== 0 || !j.list?.length) throw 'Share TeraBox tidak bisa dibaca. Link mungkin privat, berpassword, atau sudah kedaluwarsa.';
  let f = j.list.find(x => !x.isdir) || j.list[0];
  return { name: f.server_filename, size: Number(f.size || 0), dlink: f.dlink || null };
}

async function nexora(url) {
  let r = await fetch('https://nexora.vixzz.biz.id/api/download', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url })
  });
  let j = await r.json().catch(() => null);
  let f = j?.data?.file;
  if (!j?.success || !f?.url) throw new Error(j?.error || 'resolver gagal');
  return { name: f.name, url: f.url, sizeText: f.sizeText || '' };
}

const fmtSize = n => n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';

async function terabox(url) {
  let info = await teraboxInfo(url).catch(() => null);
  if (info?.dlink) return { name: info.name, url: info.dlink, sizeText: fmtSize(info.size) };
  let d = await nexora(url);
  return { name: d.name || info?.name || 'file', url: d.url, sizeText: d.sizeText || (info ? fmtSize(info.size) : '') };
}

let handler = async (m, { conn, text, usedPrefix, command }) => {
  let url = (text || '').match(/https?:\/\/\S+/)?.[0];
  if (!url) throw `Masukkan link TeraBox!\n${usedPrefix + command} https://1024terabox.com/s/...`;
  if (!/(terabox|1024tera|mirrobox|nephobox|freeterabox|terashare|dumbox|4funbox|momerybox|tibibox)/i.test(url)) throw 'Itu bukan link TeraBox.';
  await m.reply(global.wait);
  let d = await terabox(url);
  await conn.sendMessage(m.chat, {
    document: { url: d.url }, fileName: d.name, mimetype: 'application/octet-stream',
    caption: `Nama: ${d.name}${d.sizeText ? `\nUkuran: ${d.sizeText}` : ''}`
  }, { quoted: m });
};
handler.help = ['teraboxdl'].map(v => v + ' <url>');
handler.tags = ['downloader'];
handler.command = /^(teraboxdl|terabox)$/i;
handler.limit = true;
handler.premium = true;
module.exports = handler;
module.exports.terabox = terabox;
module.exports.teraboxInfo = teraboxInfo;
