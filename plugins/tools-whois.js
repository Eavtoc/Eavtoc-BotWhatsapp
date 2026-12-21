// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {jget}=require('../lib/free');
let handler=async(m,{text,usedPrefix,command})=>{if(!text)throw `Contoh: ${usedPrefix+command} example.com`;let host=text.trim().replace(/^https?:\/\//,'').split('/')[0];let j=await jget('https://rdap.org/domain/'+encodeURIComponent(host)).catch(()=>null);if(!j)throw 'Domain tidak ditemukan';let ev=(j.events||[]).map(e=>e.eventAction+': '+e.eventDate).join('\n');await m.reply(`*${j.ldhName||host}*\nStatus: ${(j.status||[]).join(', ')}\n${ev}`)};
handler.command = ['whois', 'whoislookup'];
handler.help = ['whois', 'whoislookup'];
handler.tags = ['tools'];
handler.premium = false;
handler.limit = true;
module.exports=handler;
