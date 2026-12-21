// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {jget}=require('../lib/free');
async function geo(q){let g=await jget('https://geocoding-api.open-meteo.com/v1/search?count=1&name='+encodeURIComponent(q)).catch(()=>null);return g&&g.results&&g.results[0]}
let handler=async(m,{text,usedPrefix,command})=>{let [a,b]=(text||'').split('|').map(s=>s&&s.trim());if(!a||!b)throw `Contoh: ${usedPrefix+command} Jakarta|Surabaya`;let p=await geo(a),q=await geo(b);if(!p||!q)throw 'Kota tidak ditemukan';let R=6371,dLa=(q.latitude-p.latitude)*Math.PI/180,dLo=(q.longitude-p.longitude)*Math.PI/180;let h=Math.sin(dLa/2)**2+Math.cos(p.latitude*Math.PI/180)*Math.cos(q.latitude*Math.PI/180)*Math.sin(dLo/2)**2;await m.reply(`Jarak ${p.name} ke ${q.name}: sekitar *${Math.round(2*R*Math.asin(Math.sqrt(h)))} km*`)};
handler.command = handler.help = ['jarak'];
handler.tags = ['internet'];
handler.limit = true;
module.exports=handler;
