// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {disabled}=require('../lib/free');
let handler=disabled('Fitur dewasa dimatikan di versi gratis bot ini.');
handler.help = handler.command = ['xvideossearch','xsearch'];
handler.tags = ['internet'];
handler.limit = true;
handler.premium = true;
module.exports=handler;
