// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {jget}=require('../lib/free');
let handler=async(m,{text,usedPrefix,command})=>{if(!text)throw `Contoh: ${usedPrefix+command} example.com`;let host=text.trim().replace(/^https?:\/\//,'').split('/')[0];let r=await fetch('https://api.hackertarget.com/hostsearch/?q='+encodeURIComponent(host)).then(x=>x.text()).catch(()=> '');await m.reply(r&&!r.includes('error')?r.slice(0,3000):'Tidak ditemukan / limit gratis habis')};
handler.command = ['subdomainfinder', 'subfinder'];
handler.help = ['subdomainfinder', 'subfinder'];
handler.tags = ['tools'];
handler.premium = false;
handler.limit = true;
module.exports=handler;
