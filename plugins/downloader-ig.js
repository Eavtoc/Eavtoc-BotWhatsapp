// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const scrape=require('../lib/scrape-instagram');
let handler=async(m,{conn,text,usedPrefix,command})=>{if(!text)throw `Masukkan URL Instagram!\n${usedPrefix+command} https://www.instagram.com/reel/...`;await m.reply(global.wait);let r=await scrape(text.trim()).catch(()=>null);let d=r&&r.data;if(!d)throw 'Gagal mengambil media, pastikan linknya publik.';let items=(d.carousel&&d.carousel.length)?d.carousel:[d.download];let sent=0;for(let it of items){let url=typeof it==='string'?it:(it&&(it.url||it.video||it.image));if(url){await conn.sendFile(m.chat,url,null,sent?'':(d.caption||''),m);sent++}}if(!sent)throw 'Media tidak ketemu di link itu.'};
handler.help=['instagram'].map(v=>v+' <url>');
handler.tags=['downloader'];
handler.command=/^(ig|instagram|igdl|instagramdl|igstory)$/i;
handler.limit=true;
module.exports=handler;
