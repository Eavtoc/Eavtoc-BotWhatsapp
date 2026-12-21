// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {jget}=require('../lib/free');
let handler=async(m,{text,usedPrefix,command})=>{let kota=text||'Jakarta';let j=await jget('https://api.aladhan.com/v1/timingsByCity?city='+encodeURIComponent(kota)+'&country=Indonesia&method=20').catch(()=>null);if(!j||j.code!==200)throw 'Kota tidak ditemukan. Contoh: '+usedPrefix+command+' Surabaya';let t=j.data.timings;await m.reply(`Jadwal salat *${kota}* (${j.data.date.readable})\nSubuh ${t.Fajr}\nTerbit ${t.Sunrise}\nDzuhur ${t.Dhuhr}\nAshar ${t.Asr}\nMaghrib ${t.Maghrib}\nIsya ${t.Isha}`)};
handler.help = ['salat <daerah>'];
handler.tags = ['islam'];
handler.command = /^(jadwal)?s(a|o|ha|ho)lat$/i;
handler.limit = true;
module.exports=handler;
