// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {disabled}=require('../lib/free');
let handler=disabled('Fitur dewasa dimatikan di versi gratis bot ini.');
handler.help = ['asupan'];
handler.tags = ['downloader'];
handler.command = /^asupan$/i;
handler.owner = false;
handler.premium = false;
handler.group = false;
handler.private = false;
module.exports=handler;
