// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {jget}=require('../lib/free');
let handler=async(m,{text})=>{let kota=text||'Jakarta';let g=await jget('https://geocoding-api.open-meteo.com/v1/search?count=1&name='+encodeURIComponent(kota)).catch(()=>null);if(!g||!g.results)throw 'Kota tidak ditemukan';let p=g.results[0];let w=await jget(`https://api.open-meteo.com/v1/forecast?latitude=${p.latitude}&longitude=${p.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`);let c=w.current;await m.reply(`Cuaca *${p.name}*\nSuhu: ${c.temperature_2m}°C\nKelembapan: ${c.relative_humidity_2m}%\nAngin: ${c.wind_speed_10m} km/jam`)};
handler.help = ['cuaca'];
handler.tags = ['internet'];
handler.command = /^(cuaca|weather)$/i;
module.exports=handler;
