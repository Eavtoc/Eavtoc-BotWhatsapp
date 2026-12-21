// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {disabled}=require('../lib/free');
let handler=disabled('Ubah gaya foto ini belum ada pengganti gratisnya, jadi dimatikan rapi di versi gratis.');
handler.help = ['jadianime'];
handler.command = ['toanime', 'jadianime'];
handler.tags = ['maker'];
handler.premium = false;
handler.limit = true;
module.exports=handler;
