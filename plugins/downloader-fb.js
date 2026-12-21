// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const scrape=require('../lib/scrape-facebook');
let handler=async(m,{conn,text,usedPrefix,command})=>{if(!text)throw `Masukkan URL Facebook!\n${usedPrefix+command} https://www.facebook.com/.../videos/...`;await m.reply(global.wait);let r=await scrape(text.trim()).catch(()=>null);let d=r&&r.data;let url=d&&d.download&&(d.download.hd||d.download.sd);if(!url)throw 'Gagal mengambil video, pastikan linknya publik.';await conn.sendFile(m.chat,url,null,d.title||'',m)};
handler.help=['facebook'].map(v=>v+' <url>');
handler.command=/^(fb|facebook|facebookdl|fbdl|fbdown|dlfb)$/i;
handler.tags=['downloader'];handler.limit=true;
module.exports=handler;
