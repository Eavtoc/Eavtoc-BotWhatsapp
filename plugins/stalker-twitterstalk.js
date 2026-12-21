// Versi gratis tanpa API key: api.fxtwitter.com (profil publik X/Twitter)
const fetch = require('node-fetch');
const num = n => n == null ? '-' : Number(n).toLocaleString('id-ID');
let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh: ${usedPrefix + command} elonmusk`;
  let user = text.trim().replace(/^@/, '').replace(/^.*(?:twitter|x)\.com\//, '').replace(/\/$/, '');
  await m.reply(global.wait);
  let data = await (await fetch('https://api.fxtwitter.com/' + encodeURIComponent(user))).json().catch(() => null);
  let u = data && data.user;
  if (!u) throw 'Akun tidak ditemukan.';
  let caption = `*${u.name}* (@${u.screen_name})` +
    `\nFollowers: ${num(u.followers)}\nFollowing: ${num(u.following)}` +
    `\nTweets: ${num(u.tweets)}\nLikes: ${num(u.likes)}` +
    (u.description ? `\nBio: ${u.description}` : '') +
    (u.location ? `\nLokasi: ${u.location}` : '') +
    `\nhttps://x.com/${u.screen_name}`;
  let avatar = u.avatar_url ? u.avatar_url.replace('_normal', '_400x400') : null;
  if (avatar) await conn.sendFile(m.chat, avatar, 'x.jpg', caption, m);
  else await m.reply(caption);
};
handler.help = ['twitterstalk <username>'];
handler.tags = ['stalk'];
handler.command = /^(twstalk|twitterstalk)$/i;
handler.limit = true;
module.exports = handler;
