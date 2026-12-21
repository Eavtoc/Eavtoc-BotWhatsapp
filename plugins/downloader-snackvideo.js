// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const fetch=require('node-fetch');
let handler=async(m,{conn,text,usedPrefix,command})=>{if(!text)throw `Masukkan URL SnackVideo!\n${usedPrefix+command} https://sck.io/p/...`;await m.reply(global.wait);let html=await(await fetch(text.trim(),{headers:{'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36'}})).text();let url=(html.match(/https:\/\/[^"\\]*\.mp4[^"\\]*/)||[])[0];if(!url)throw 'Video tidak ketemu, pastikan linknya publik.';await conn.sendFile(m.chat,url.replace(/&amp;/g,'&'),null,'',m)};
handler.command=handler.help=['snackvideo'];
handler.tags=['downloader'];handler.limit=true;
module.exports=handler;
