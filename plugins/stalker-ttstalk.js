// Versi gratis tanpa API key: scraping halaman profil publik TikTok
const fetch = require('node-fetch');
const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36' };
const num = n => n == null ? '-' : Number(n).toLocaleString('id-ID');
let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh: ${usedPrefix + command} tiktok`;
  let user = text.trim().replace(/^@/, '').replace(/^.*tiktok\.com\/@/, '').replace(/\/$/, '');
  await m.reply(global.wait);
  let html = await (await fetch('https://www.tiktok.com/@' + encodeURIComponent(user), { headers: UA })).text();
  let get = (re) => { let mm = html.match(re); return mm ? mm[1] : null; };
  let nickname = get(/"nickname":"([^"]+)"/);
  let followers = get(/"followerCount":(\d+)/);
  if (!nickname && !followers) throw 'Akun tidak ditemukan.';
  let caption = `*${nickname || user}* (@${user})${/"verified":true/.test(html) ? ' ✓' : ''}` +
    `\nFollowers: ${num(followers)}\nFollowing: ${num(get(/"followingCount":(\d+)/))}` +
    `\nLikes: ${num(get(/"heartCount":(\d+)/))}\nVideo: ${num(get(/"videoCount":(\d+)/))}` +
    (get(/"signature":"([^"]+)"/) ? `\nBio: ${get(/"signature":"([^"]+)"/).replace(/\\n/g, ' ')}` : '') +
    `\nhttps://www.tiktok.com/@${user}`;
  let avatar = get(/"avatarLarger":"([^"]+)"/);
  if (avatar) await conn.sendFile(m.chat, avatar.replace(/\\u002F/g, '/'), 'tt.jpg', caption, m);
  else await m.reply(caption);
};
handler.help = ['ttstalk <username>'];
handler.tags = ['stalk'];
handler.command = /^(ttstalk|tiktokstalk)$/i;
handler.limit = true;
module.exports = handler;
