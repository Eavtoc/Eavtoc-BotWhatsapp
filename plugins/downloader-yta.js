// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {disabled}=require('../lib/free');
let handler=disabled('Downloader YouTube tidak tersedia di versi gratis bot ini.');
handler.help = handler.command = ['ytmp3', 'yta'];
handler.tags = ['downloader'];
handler.limit = true;
handler.premium = false;
module.exports=handler;
