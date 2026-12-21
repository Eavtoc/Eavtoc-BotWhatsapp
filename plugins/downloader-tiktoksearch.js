// Versi gratis tanpa API key: cari hashtag lewat tikwm lalu ambil videonya
// (endpoint feed/search tikwm kena Cloudflare, challenge/search + challenge/posts jalan)
async function jget(url) {
  for (let i = 0; i < 5; i++) {
    let r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    let t = await r.text();
    try {
      let j = JSON.parse(t);
      if (j.code === 0) return j;
      if (!/limit/i.test(j.msg || '')) throw new Error(j.msg || 'gagal');
    } catch (e) { if (i === 4) throw e; }
    await new Promise(s => setTimeout(s, 8000));
  }
  throw new Error('limit');
}

async function ttsearch(keyword) {
  let kw = keyword.replace(/^#/, '').trim();
  let list = [];
  for (let i = 0; i < 3 && !list.length; i++) {
    let s = await jget('https://www.tikwm.com/api/challenge/search?keywords=' + encodeURIComponent(kw));
    list = s.data?.challenge_list || [];
    if (!list.length) await new Promise(r => setTimeout(r, 3000));
  }
  if (!list.length) throw 'Tidak ketemu hasil untuk kata itu.';
  let cha = list.find(c => c.cha_name.toLowerCase() === kw.toLowerCase().replace(/\s+/g, '')) || list[0];
  await new Promise(r => setTimeout(r, 1200));
  let p = await jget(`https://www.tikwm.com/api/challenge/posts?challenge_id=${cha.id}&count=5&cursor=0`);
  let videos = (p.data?.videos || []).filter(v => v.play).slice(0, 3);
  if (!videos.length) throw 'Hashtag ketemu tapi videonya kosong.';
  return { hashtag: cha.cha_name, videos };
}

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Masukkan kata kunci!\n${usedPrefix + command} kucing`;
  await m.reply(global.wait);
  let { hashtag, videos } = await ttsearch(text);
  for (let v of videos) {
    let author = v.author?.unique_id || v.author?.nickname || '';
    await conn.sendFile(m.chat, v.play, 'tiktok.mp4', `#${hashtag}${author ? ' @' + author : ''}\n${v.title || ''}`.slice(0, 900), m);
  }
};
handler.help = ['ttsearch'].map(v => v + ' <kata kunci>');
handler.tags = ['downloader'];
handler.command = /^(tiktoksearch|ttsearch)$/i;
handler.limit = true;
module.exports = handler;
module.exports.ttsearch = ttsearch;
