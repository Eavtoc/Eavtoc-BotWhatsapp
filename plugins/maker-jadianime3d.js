// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {disabled}=require('../lib/free');
let handler=disabled('Ubah gaya foto ini belum ada pengganti gratisnya, jadi dimatikan rapi di versi gratis.');
handler.help = ['jadianime3d'];
handler.command = ['toanime3d', 'jadianime3d'];
handler.tags = ['maker'];
handler.premium = false;
handler.limit = 5;
module.exports=handler;
