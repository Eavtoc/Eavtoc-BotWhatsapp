// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {aiImageUrl}=require('../lib/free');
let handler=async(m,{conn,text,usedPrefix,command})=>{if(!text)throw `Contoh: ${usedPrefix+command} kucing lucu`;await conn.sendFile(m.chat,aiImageUrl(text),'ai.jpg',text,m)};
handler.command = handler.help = ['aiimg','aiimage','ai-image','dalle'];
handler.tags = ['tools'];
module.exports=handler;
