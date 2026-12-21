// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const fetch=require('node-fetch');
let handler=async(m,{text,usedPrefix,command})=>{if(!text)throw `Masukkan url!\n${usedPrefix+command} https://google.com`;let r=await fetch('https://is.gd/create.php?format=simple&url='+encodeURIComponent(text));let t=await r.text();await m.reply(t.startsWith('http')?t:'Link invalid!')};
handler.help = ['tinyurl'].map(v => v + ' <link>');
handler.tags = ['shortlink'];
handler.command = /^tinyurl$/i;
module.exports=handler;
