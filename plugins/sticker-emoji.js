// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {sticker5}=require('../lib/sticker');
let handler=async(m,{conn,text,usedPrefix,command})=>{if(!text)throw `Contoh: ${usedPrefix+command} 😀`;let cp=[...text.trim()][0].codePointAt(0).toString(16);let url='https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/'+cp+'.png';let st=await sticker5(url,false,global.packname,global.author).catch(()=>null);if(!st)throw 'Emoji tidak ditemukan';await conn.sendFile(m.chat,st,'sticker.webp','',m)};
handler.command = handler.help = ['stikapple', 'stikkddi', 'stikgoogle', 'stikdocomo', 'stiksoftbank', 'stikhtc', 'stikmozilla', 'stiklg', 'stikopenmoji', 'stikemojipedia', 'stikjoypixels', 'stikopenmoji', 'stikfacebook', 'stikskype', 'stikwhatsapp', 'stiktwitter', 'stiksamsung', 'stikmicrosoft'];
handler.tags = ['sticker'];
handler.limit = true;
module.exports=handler;
