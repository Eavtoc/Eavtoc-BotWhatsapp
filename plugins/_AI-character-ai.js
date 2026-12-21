// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {aiText}=require('../lib/free');
let handler=async(m,{text,usedPrefix,command})=>{if(!text)throw `Contoh: ${usedPrefix+command} halo`;await m.reply(await aiText(text).catch(e=>'AI gratis sedang sibuk, coba lagi sebentar lagi.'))};
handler.command = handler.help = ['c-ai','character-ai','cai'];
handler.tags = ['tools'];
handler.owner = false;
handler.limit = true;
handler.group = false;
handler.private = false;
module.exports=handler;
