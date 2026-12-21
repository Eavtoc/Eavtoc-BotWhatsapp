// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const scrape=require('../lib/scrape-likee');
let handler=async(m,{conn,text,usedPrefix,command})=>{if(!text)throw `Masukkan URL Likee!\n${usedPrefix+command} https://l.likee.video/v/...`;await m.reply(global.wait);let r=await scrape(text.trim()).catch(()=>null);let d=r&&r.data;let url=d&&d.download&&d.download.video;if(!url)throw 'Gagal mengambil video, pastikan linknya publik.';await conn.sendFile(m.chat,url,null,d.title||'',m)};
handler.command=handler.help=['likee'];
handler.tags=['downloader'];handler.limit=true;
module.exports=handler;
