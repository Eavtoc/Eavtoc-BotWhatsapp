// Versi gratis tanpa API key: scraping dumpor.io (profil publik)
const fetch = require('node-fetch');
const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36' };
const strip = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Contoh: ${usedPrefix + command} instagram`;
  let user = text.trim().replace(/^@/, '').replace(/^.*instagram\.com\//, '').replace(/\/$/, '');
  await m.reply(global.wait);
  let res = await fetch('https://dumpor.io/v/' + encodeURIComponent(user), { headers: UA });
  let html = await res.text();
  let stat = label => { let mm = html.match(new RegExp('>' + label + '</span>[\\s\\S]{0,500}?<dd[^>]*>\\s*([0-9][0-9.,]*[kKMB]?)')); return mm ? mm[1] : '-'; };
  let posts = stat('Posts'), followers = stat('Followers'), following = stat('Following');
  if (followers === '-' && posts === '-') throw 'Akun tidak ditemukan / privat.';
  let name = strip((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || user);
  let avatar = (html.match(/<img[^>]+src="(https:\/\/media[^"]+)"/) || [])[1];
  let caption = `*@${user}*${name && name !== user ? ' — ' + name : ''}\nPosts: ${posts}\nFollowers: ${followers}\nFollowing: ${following}\nhttps://instagram.com/${user}`;
  if (avatar) await conn.sendFile(m.chat, avatar, 'ig.jpg', caption, m);
  else await m.reply(caption);
};
handler.help = ['igstalk <username>'];
handler.tags = ['stalk'];
handler.command = /^(igstalk)$/i;
handler.limit = true;
module.exports = handler;
