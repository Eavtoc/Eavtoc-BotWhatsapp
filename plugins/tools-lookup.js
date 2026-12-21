// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const dns=require('dns').promises;const {jget}=require('../lib/free');
let handler=async(m,{text,usedPrefix,command})=>{if(!text)throw `Contoh: ${usedPrefix+command} example.com`;let host=text.trim().replace(/^https?:\/\//,'').split('/')[0];let out=[];try{out.push('A: '+(await dns.resolve4(host)).join(', '))}catch(e){}try{out.push('MX: '+(await dns.resolveMx(host)).map(x=>x.exchange).join(', '))}catch(e){}try{out.push('NS: '+(await dns.resolveNs(host)).join(', '))}catch(e){}await m.reply(`DNS *${host}*\n`+(out.join('\n')||'Tidak ditemukan'))};
handler.command = ['dnslookup', 'hackertarget', 'lookup','dns'];
handler.help = ['dnslookup', 'hackertarget', 'lookup','dns'];
handler.tags = ['tools'];
handler.premium = false;
module.exports=handler;
