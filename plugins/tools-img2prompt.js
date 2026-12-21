// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {disabled}=require('../lib/free');
let handler=disabled('Img2prompt tidak tersedia di versi gratis.');
handler.help = ['img2prompt'];
handler.command = ['img2prompt'];
handler.tags = ['tools'];
handler.premium = false;
handler.limit = true;
module.exports=handler;
