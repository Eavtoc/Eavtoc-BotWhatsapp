// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const fetch=require('node-fetch');
let handler=async(m,{conn,text,usedPrefix,command})=>{if(!text)throw `Masukkan URL Videy!\n${usedPrefix+command} https://videy.co/v/?id=...`;let id=(text.match(/[?&]id=([A-Za-z0-9]+)/)||text.match(/videy\.co\/v\/?([A-Za-z0-9]+)/)||[])[1];if(!id)throw 'Link Videy tidak valid.';await m.reply(global.wait);let url='https://cdn.videy.co/'+id+'.mp4';let r=await fetch(url,{method:'HEAD'}).catch(()=>null);if(!r||!r.ok)throw 'Video tidak ketemu atau sudah dihapus.';await conn.sendFile(m.chat,url,null,'',m)};
handler.help=['videy'];
handler.command=/^(videy|videydl)$/i;
handler.tags=['downloader'];handler.limit=true;handler.premium=true;
module.exports=handler;
