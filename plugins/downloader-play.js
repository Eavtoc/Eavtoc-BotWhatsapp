// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {disabled}=require('../lib/free');
let handler=disabled('Downloader YouTube tidak tersedia di versi gratis bot ini.');
handler.command = handler.help = ['play', 'song', 'ds'];
handler.tags = ['downloader'];
handler.limit = true;
handler.premium = false;
module.exports=handler;
