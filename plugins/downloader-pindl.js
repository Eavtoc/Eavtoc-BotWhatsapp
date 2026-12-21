// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const fetch=require('node-fetch');
let handler=async(m,{conn,text,usedPrefix,command})=>{if(!text)throw `Masukkan URL Pinterest!\n${usedPrefix+command} https://www.pinterest.com/pin/...`;await m.reply(global.wait);let html=await(await fetch(text.trim(),{headers:{'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36'}})).text();let vid=(html.match(/https:\/\/v1\.pinimg\.com[^"\\]*\.mp4/)||[])[0];if(vid)return conn.sendFile(m.chat,vid,null,'',m);let pick=size=>{let mm=html.match(new RegExp('i\\.pinimg\\.com/'+size+'/[^"\\\\]+\\.(?:jpg|png)'));return mm&&('https://'+mm[0])};let img=pick('1200x')||pick('736x')||pick('originals');if(!img)throw 'Media tidak ketemu di pin itu.';await conn.sendFile(m.chat,img.replace('/1200x/','/originals/').replace('/736x/','/originals/'),null,'',m)};
handler.help=['pindl'];
handler.command=/^(pindl|pin)$/i;
handler.tags=['downloader'];handler.limit=true;handler.premium=false;
module.exports=handler;
