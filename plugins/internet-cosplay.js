// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {disabled}=require('../lib/free');
let handler=disabled('Fitur dewasa dimatikan di versi gratis bot ini.');
handler.help = handler.command = ['cosplay'];
handler.tags = ['internet'];
handler.limit = true;
module.exports=handler;
