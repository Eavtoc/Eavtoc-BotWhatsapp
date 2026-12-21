// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {aiImageUrl}=require('../lib/free');
let handler=async(m,{conn,text,usedPrefix,command})=>{if(!text)throw `Contoh: ${usedPrefix+command} kucing`;await conn.sendFile(m.chat,aiImageUrl(text),'image.jpg',text,m)};
handler.help = ['gimage <query>', 'image <query>'];
handler.tags = ['internet'];
handler.command = /^(gimage|image)$/i;
module.exports=handler;
