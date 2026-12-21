// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {aiImageUrl}=require('../lib/free');
let handler=async(m,{conn,text,usedPrefix,command})=>{if(!text)throw `Contoh: ${usedPrefix+command} kucing lucu`;await conn.sendFile(m.chat,aiImageUrl(text),'ai.jpg',text,m)};
handler.command = handler.help = ['diffusion', 'stablediffusion', 'diff'];
handler.tags = ['tools'];
handler.limit = true;
handler.private = false;
handler.group = false;
module.exports=handler;
