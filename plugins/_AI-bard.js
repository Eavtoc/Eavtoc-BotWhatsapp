// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {aiText}=require('../lib/free');
let handler=async(m,{text,usedPrefix,command})=>{if(!text)throw `Contoh: ${usedPrefix+command} halo`;await m.reply(await aiText(text).catch(e=>'AI gratis sedang sibuk, coba lagi sebentar lagi.'))};
handler.command = handler.help = ['bard','bardai','gemini'];
handler.tags = ['tools'];
handler.premium = false;
handler.limit = true;
module.exports=handler;
