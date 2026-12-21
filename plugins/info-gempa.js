// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {jget}=require('../lib/free');
let handler=async(m,{conn})=>{let j=await jget('https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json');let g=j.Infogempa.gempa;let cap=`*Info Gempa BMKG*\nWaktu: ${g.Tanggal} ${g.Jam}\nLintang: ${g.Lintang}\nBujur: ${g.Bujur}\nMagnitude: ${g.Magnitude}\nKedalaman: ${g.Kedalaman}\nWilayah: ${g.Wilayah}\nPotensi: ${g.Potensi}`;if(g.Shakemap)await conn.sendFile(m.chat,'https://data.bmkg.go.id/DataMKG/TEWS/'+g.Shakemap,'gempa.jpg',cap,m);else await m.reply(cap)};
handler.command = handler.help = ['infogempa', 'gempa'];
handler.tags = ['info'];
handler.premium = false;
handler.limit = true;
module.exports=handler;
