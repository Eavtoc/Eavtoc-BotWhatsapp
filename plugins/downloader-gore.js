// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {disabled}=require('../lib/free');
let handler=disabled('Fitur dewasa dimatikan di versi gratis bot ini.');
handler.command = handler.help = ['randomgore','gore'];
handler.tags = ['downloader'];
handler.limit = true;
module.exports=handler;
