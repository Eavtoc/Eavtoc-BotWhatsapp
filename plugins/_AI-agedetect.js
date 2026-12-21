// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {disabled}=require('../lib/free');
let handler=disabled('Deteksi umur dari foto tidak tersedia di versi gratis.');
handler.help = handler.command = ['age', 'agedetect', 'agedetector'];
handler.tags = ['tools'];
handler.premium = false;
handler.limit = true;
module.exports=handler;
