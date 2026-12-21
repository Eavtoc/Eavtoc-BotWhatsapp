// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const fetch=require('node-fetch');
let handler=async(m,{conn,text,usedPrefix,command})=>{if(!text)throw `Masukkan kata kunci!\n${usedPrefix+command} kucing lucu`;await m.reply(global.wait);let q=encodeURIComponent('site:pinterest.com '+text);let html=await(await fetch('https://www.bing.com/images/search?q='+q+'&form=HDRSC2',{headers:{'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36'}})).text();let urls=[...html.matchAll(/murl&quot;:&quot;(https:\/\/i\.pinimg\.com[^&"]+)/g)].map(x=>x[1]);urls=[...new Set(urls)].slice(0,5);if(!urls.length)throw 'Gambar tidak ketemu.';for(let u of urls)await conn.sendFile(m.chat,u,null,'',m)};
handler.help=['pinterest <keyword>'];
handler.tags=['internet','downloader'];
handler.command=/^(pinterest)$/i;
module.exports=handler;
