// Versi gratis tanpa API key: scraping halaman channel publik YouTube (info saja, bukan download)
const fetch = require('node-fetch');
const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36', 'Accept-Language': 'en-US' };
let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh: ${usedPrefix + command} @MrBeast`;
  let handle = text.trim().replace(/^.*youtube\.com\//, '').replace(/\/$/, '');
  if (!handle.startsWith('@') && !handle.startsWith('channel/')) handle = '@' + handle;
  await m.reply(global.wait);
  let html = await (await fetch('https://www.youtube.com/' + handle, { headers: UA })).text();
  let meta = html.match(/"channelMetadataRenderer":\{"title":"([^"]+)","description":"([^"]*)"/);
  if (!meta) throw 'Channel tidak ditemukan.';
  let headerSeg = html.slice(html.lastIndexOf('pageHeaderViewModel'), html.lastIndexOf('pageHeaderViewModel') + 60000);
  let acc = (headerSeg.match(/"accessibilityLabel":"([^"]*subscribers[^"]*)"/) || [])[1] || '';
  let subs = (acc.match(/^[^,]+/) || ['-'])[0];
  let videos = (acc.match(/,\s*(.+videos?)$/) || [])[1];
  let avatar = (html.match(/"avatar":\{"thumbnails":\[\{"url":"([^"]+)"/) || [])[1];
  let desc = meta[2].replace(/\\n/g, ' ').slice(0, 300);
  let caption = `*${meta[1]}*\nSubscriber: ${subs}` + (videos ? `\nVideo: ${videos}` : '') +
    (desc ? `\n${desc}` : '') + `\nhttps://www.youtube.com/${handle}`;
  if (avatar) await conn.sendFile(m.chat, avatar, 'yt.jpg', caption, m);
  else await m.reply(caption);
};
handler.help = ['ytstalk <@channel>'];
handler.tags = ['stalk'];
handler.command = /^(youtubestalk|ytstalk)$/i;
handler.limit = true;
module.exports = handler;
