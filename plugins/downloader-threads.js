// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const scrape=require('../lib/scrape-threads');
let handler=async(m,{conn,text,usedPrefix,command})=>{if(!text)throw `Masukkan URL Threads!\n${usedPrefix+command} https://www.threads.com/@user/post/...`;await m.reply(global.wait);let r=await scrape(text.trim()).catch(()=>null);let d=r&&r.data;let url=d&&d.download&&(d.download.video||d.download.image||d.download.url);if(!url)throw 'Gagal mengambil media, pastikan linknya publik.';await conn.sendFile(m.chat,url,null,d.title||'',m)};
handler.command=handler.help=['threads','threadsdl'];
handler.tags=['downloader'];handler.limit=true;
module.exports=handler;
